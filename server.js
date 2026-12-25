require("dotenv").config({ override: process.env.NODE_ENV !== "production" });

const bcrypt = require("bcryptjs");
const MongoStore = require("connect-mongo").MongoStore;
const express = require("express");
const { rateLimit } = require("express-rate-limit");
const session = require("express-session");
const helmet = require("helmet");
const { MongoClient, ObjectId } = require("mongodb");
const { randomBytes } = require("node:crypto");
const path = require("node:path");

const app = express();
const port = Number(process.env.PORT || 3000);
const databaseName = process.env.MONGODB_DB_NAME || "restaurant_reservations";
const isProduction = process.env.NODE_ENV === "production";
const restaurantSlug = process.env.RESTAURANT_SLUG || "maison-lune";
const openingTime = process.env.RESTAURANT_OPEN_TIME || "17:00";
const closingTime = process.env.RESTAURANT_CLOSE_TIME || "22:00";
const reservationIntervalMinutes = Number(process.env.RESTAURANT_SLOT_MINUTES || 30);
const tableCount = Number(process.env.RESTAURANT_TABLE_COUNT || 8);
const vipRoomCount = Number(process.env.RESTAURANT_VIP_ROOM_COUNT || 1);
const tableMaxGuests = Number(process.env.RESTAURANT_TABLE_MAX_GUESTS || 4);
const vipMinGuests = Number(process.env.RESTAURANT_VIP_MIN_GUESTS || 5);
const vipMaxGuests = Number(process.env.RESTAURANT_VIP_MAX_GUESTS || 12);

function timeToMinutes(time) {
    if (!/^\d{2}:\d{2}$/.test(time)) {
        return NaN;
    }

    const [hours, minutes] = time.split(":").map(Number);
    if (hours > 23 || minutes > 59) {
        return NaN;
    }
    return hours * 60 + minutes;
}

function createTimeSlots() {
    return makeTimeSlots(openingTime, closingTime, reservationIntervalMinutes);
}

function makeTimeSlots(open, close, interval) {
    const openMinutes = timeToMinutes(open);
    const closeMinutes = timeToMinutes(close);
    if (!Number.isFinite(openMinutes) || !Number.isFinite(closeMinutes)
        || openMinutes >= closeMinutes || !Number.isInteger(interval)
        || interval < 15 || interval > 120) {
        throw new Error("Restaurant opening hours and reservation interval are invalid.");
    }

    const slots = [];
    for (let minutes = openMinutes; minutes <= closeMinutes; minutes += interval) {
        slots.push(`${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`);
    }
    return slots;
}

const timeSlots = createTimeSlots();
const restaurantProfile = {
    slug: restaurantSlug,
    name: process.env.RESTAURANT_NAME || "Maison Lune",
    currency: process.env.RESTAURANT_CURRENCY || "XAF",
    phone: process.env.RESTAURANT_PHONE || "",
    email: process.env.RESTAURANT_EMAIL || "",
    openingTime,
    closingTime,
    timeSlots,
    reservationIntervalMinutes,
    tableCount,
    tableMaxGuests,
    vipRoomCount,
    vipMinGuests,
    vipMaxGuests,
};
const publicDirectory = path.join(__dirname, "public");
function getReservationResources(profile) {
    return {
        table: {
            resourceIds: Array.from({ length: profile.tableCount }, (_, index) => `table-${index + 1}`),
            minGuests: 1,
            maxGuests: profile.tableMaxGuests,
        },
        "vip-room": {
            resourceIds: Array.from({ length: profile.vipRoomCount }, (_, index) => `vip-room-${index + 1}`),
            minGuests: profile.vipMinGuests,
            maxGuests: profile.vipMaxGuests,
        },
    };
}
const allowedOccasions = new Set([
    "Birthday",
    "Anniversary",
    "Business dinner",
    "Party",
    "Other",
]);
const allowedCelebrationRequests = new Set([
    "Birthday cake",
    "Play a chosen song",
    "Table decorations",
    "Flowers",
]);
const menuCurrency = restaurantProfile.currency;
const menuItems = [
    {
        id: "chicken-wrap",
        name: "Grilled chicken wrap",
        description: "Grilled chicken, garden vegetables, and a warm toasted wrap.",
        price: 4500,
        image: "/assets/shared-wrap.jpg",
    },
    {
        id: "sharing-platter",
        name: "Maison sharing platter",
        description: "A generous board made for passing around the table.",
        price: 12000,
        image: "/assets/dinner-spread.jpg",
    },
    {
        id: "berry-smoothie",
        name: "Fresh fruit smoothie",
        description: "Blended fruit, a little mint, and no added alcohol.",
        price: 2500,
        image: "/assets/fresh-drinks.jpg",
    },
    {
        id: "house-cooler",
        name: "House fruit cooler",
        description: "A bright, refreshing drink from the bar.",
        price: 2000,
        image: "/assets/cocktails.jpg",
    },
];
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 8,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { error: "Too many sign-in attempts. Please wait a little and try again." },
});
const registrationLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 5,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { error: "Too many account attempts. Please wait a little and try again." },
});
const guestRequestLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 20,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { error: "Too many booking attempts. Please wait a little and try again." },
});
const requestLookupLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { error: "Too many reference lookups. Please wait a little and try again." },
});

let database;
let users;
let reservations;
let orders;
let restaurants;
let httpServer;
let mongoClient;

function requireLogin(request, response, next) {
    if (!request.session.userId) {
        response.status(401).json({ error: "Please sign in to continue." });
        return;
    }

    next();
}

function requireAdmin(request, response, next) {
    if (!request.session.userId || !request.session.user || !request.session.user.isAdmin) {
        response.status(403).json({ error: "Restaurant staff access is required." });
        return;
    }

    next();
}

function requirePlatformAdmin(request, response, next) {
    if (!request.session.userId || !request.session.user
        || !request.session.user.isPlatformAdmin) {
        response.status(403).json({ error: "Platform administrator access is required." });
        return;
    }

    next();
}

function validCalendarDate(date) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return false;
    }

    const parsedDate = new Date(`${date}T00:00:00.000Z`);
    return !Number.isNaN(parsedDate.getTime()) && parsedDate.toISOString().slice(0, 10) === date;
}

function validEmail(email) {
    return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function createConfirmationCode() {
    return randomBytes(8).toString("hex").toUpperCase();
}

function readContact(body, sessionUser) {
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const submittedEmail = typeof body.email === "string" ? body.email.trim() : "";
    const email = submittedEmail
        ? submittedEmail.toLowerCase()
        : sessionUser && sessionUser.email
            ? sessionUser.email
            : "";

    if (phone.length > 30 || (phone && !/^[+()\d\s.-]+$/.test(phone))) {
        return { error: "Enter a valid phone number, or leave it blank." };
    }
    if (email && !validEmail(email)) {
        return { error: "Enter a valid email address, or leave it blank." };
    }
    if (!phone && !email) {
        return { error: "Enter a phone number or email so the restaurant can contact you." };
    }

    return { phone, email };
}

function sendSessionMethod(request, method) {
    return new Promise((resolve, reject) => {
        request.session[method]((error) => {
            if (error) {
                reject(error);
                return;
            }

            resolve();
        });
    });
}

function publicReservation(reservation) {
    return {
        id: reservation._id.toString(),
        reference: reservation.confirmationCode,
        guestName: reservation.guestName,
        phone: reservation.phone,
        email: reservation.email || "",
        date: reservation.date,
        time: reservation.time,
        guests: reservation.guests,
        type: reservation.type,
        occasion: reservation.occasion,
        foodOrder: reservation.foodOrder || null,
        celebrationRequests: reservation.celebrationRequests || [],
        specialMessage: reservation.specialMessage || reservation.notes || "",
        status: reservation.status,
        createdAt: reservation.createdAt,
    };
}

function publicOrder(order) {
    return {
        id: order._id.toString(),
        reference: order.confirmationCode,
        fulfillment: order.fulfillment,
        guestName: order.guestName,
        phone: order.phone,
        deliveryAddress: order.deliveryAddress || "",
        date: order.date,
        time: order.time,
        items: order.items,
        total: order.total,
        currency: order.currency,
        occasion: order.occasion,
        celebrationRequests: order.celebrationRequests,
        specialMessage: order.specialMessage,
        status: order.status,
        createdAt: order.createdAt,
    };
}

function buildMenuOrder(rawItems, required, availableMenuItems = menuItems, currency = menuCurrency) {
    if (!Array.isArray(rawItems)) {
        return { error: "Choose food from the menu." };
    }

    if (rawItems.length > availableMenuItems.length) {
        return { error: "There are too many menu selections." };
    }

    const seenIds = new Set();
    const orderItems = [];
    for (const rawItem of rawItems) {
        if (!rawItem || typeof rawItem.id !== "string" || seenIds.has(rawItem.id)) {
            return { error: "Choose each menu item only once." };
        }

        const menuItem = availableMenuItems.find((item) => item.id === rawItem.id);
        const quantity = Number(rawItem.quantity);
        if (!menuItem || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
            return { error: "Choose valid menu items and quantities from 1 to 20." };
        }

        seenIds.add(menuItem.id);
        orderItems.push({
            id: menuItem.id,
            name: menuItem.name,
            quantity,
            unitPrice: menuItem.price,
            lineTotal: menuItem.price * quantity,
        });
    }

    if (required && orderItems.length === 0) {
        return { error: "Choose at least one menu item for a food order." };
    }

    return {
        items: orderItems,
        total: orderItems.reduce((sum, item) => sum + item.lineTotal, 0),
        currency,
    };
}

function readCelebrationRequests(rawRequests) {
    if (!Array.isArray(rawRequests) || rawRequests.length > allowedCelebrationRequests.size) {
        return { error: "Choose valid celebration requests." };
    }

    const requests = new Set(rawRequests);
    if (requests.size !== rawRequests.length
        || rawRequests.some((request) => !allowedCelebrationRequests.has(request))) {
        return { error: "Choose valid celebration requests." };
    }

    return { requests: [...requests] };
}

function validDate(date) {
    const today = new Date().toISOString().slice(0, 10);
    return validCalendarDate(date) && date >= today;
}

async function createSeedAccount() {
    const email = process.env.SEED_USER_EMAIL.trim().toLowerCase();
    const existingUser = await users.findOne({ email });

    if (existingUser) {
        if (!existingUser.isAdmin || !existingUser.isPlatformAdmin) {
            await users.updateOne(
                { _id: existingUser._id },
                { $set: { isAdmin: true, isPlatformAdmin: true } },
            );
        }
        console.log(`Restaurant administrator account is ready for ${email}.`);
        return;
    }

    const passwordHash = await bcrypt.hash(process.env.SEED_USER_PASSWORD, 12);
    await users.insertOne({
        name: (process.env.SEED_USER_NAME || "").trim() || "Restaurant Admin",
        email,
        passwordHash,
        isAdmin: true,
        isPlatformAdmin: true,
        createdAt: new Date(),
    });

    console.log(`Created restaurant administrator account for ${email}.`);
}

function configureRoutes(sessionSecret) {
    app.set("trust proxy", isProduction ? 1 : false);
    app.use(helmet({
        contentSecurityPolicy: isProduction ? undefined : false,
    }));
    app.use(express.json({ limit: "20kb" }));
    app.use(express.static(publicDirectory, {
        index: false,
        maxAge: isProduction ? "1h" : 0,
    }));
    app.use("/api", (request, response, next) => {
        response.set("Cache-Control", "no-store");
        next();
    });
    app.get("/assets/restaurant-neon.jpg", (request, response) => {
        response.sendFile(path.join(__dirname, "Restaurant Neon Sign.jpg"));
    });
    app.get("/assets/fresh-produce.jpg", (request, response) => {
        response.sendFile(path.join(__dirname, "theit.jpg"));
    });
    const restaurantPhotoFiles = {
        "/assets/dinner-spread.jpg": "download (6).jpg",
        "/assets/cocktails.jpg": "download (5).jpg",
        "/assets/shared-wrap.jpg": "download (2).jpg",
        "/assets/fresh-drinks.jpg": "download (3).jpg",
    };
    for (const [url, filename] of Object.entries(restaurantPhotoFiles)) {
        app.get(url, (request, response) => {
            response.sendFile(path.join(__dirname, "restau image", filename));
        });
    }
    app.get("/", (request, response) => {
        response.sendFile(path.join(publicDirectory, "index.html"));
    });

    app.use(session({
        name: "restaurant.sid",
        secret: sessionSecret,
        resave: false,
        saveUninitialized: false,
        rolling: true,
        store: MongoStore.create({
            clientPromise: Promise.resolve(mongoClient),
            dbName: databaseName,
            collectionName: "sessions",
            ttl: 8 * 60 * 60,
        }),
        cookie: {
            httpOnly: true,
            secure: isProduction,
            sameSite: "lax",
            maxAge: 8 * 60 * 60 * 1000,
        },
    }));

    app.get("/api/restaurants", async (request, response) => {
        const availableRestaurants = await restaurants
            .find({}, { projection: { slug: 1, name: 1 } })
            .sort({ name: 1 })
            .toArray();
        response.json({
            restaurants: availableRestaurants.map(({ slug, name }) => ({ slug, name })),
            defaultSlug: restaurantSlug,
        });
    });

    app.use("/api", async (request, response, next) => {
        const requestedSlug = typeof request.query.restaurant === "string"
            ? request.query.restaurant
            : restaurantSlug;
        if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(requestedSlug)) {
            response.status(400).json({ error: "Choose a valid restaurant." });
            return;
        }
        const profile = await restaurants.findOne({ slug: requestedSlug });
        if (!profile) {
            response.status(404).json({ error: "Restaurant not found." });
            return;
        }
        request.restaurant = profile;
        next();
    });

    app.get("/api/db-check", async (request, response) => {
        await database.command({ ping: 1 });
        response.json({ status: "ok", database: databaseName, restaurant: request.restaurant.slug });
    });

    app.get("/api/restaurant", (request, response) => {
        response.json(request.restaurant);
    });

    app.get("/api/menu", (request, response) => {
        response.json({
            currency: request.restaurant.currency,
            items: request.restaurant.menuItems || menuItems,
        });
    });

    app.post("/api/login", loginLimiter, async (request, response) => {
        const email = typeof request.body.email === "string"
            ? request.body.email.trim().toLowerCase()
            : "";
        const password = typeof request.body.password === "string"
            ? request.body.password
            : "";

        if (!email || !password || email.length > 254 || password.length > 200) {
            response.status(400).json({ error: "Enter a valid email and password." });
            return;
        }

        const user = await users.findOne({ email });
        if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
            response.status(401).json({ error: "Email or password is incorrect." });
            return;
        }

        await sendSessionMethod(request, "regenerate");
        request.session.userId = user._id.toString();
        request.session.user = {
            name: user.name,
            email: user.email,
            isAdmin: Boolean(user.isAdmin),
            isPlatformAdmin: Boolean(user.isPlatformAdmin),
        };
        await sendSessionMethod(request, "save");

        response.json({ user: request.session.user });
    });

    app.post("/api/register", registrationLimiter, async (request, response) => {
        const name = typeof request.body.name === "string" ? request.body.name.trim() : "";
        const email = typeof request.body.email === "string"
            ? request.body.email.trim().toLowerCase()
            : "";
        const password = typeof request.body.password === "string"
            ? request.body.password
            : "";

        if (!name || name.length > 80 || !validEmail(email)
            || password.length < 12 || password.length > 200) {
            response.status(400).json({
                error: "Enter your name, a valid email, and a password of at least 12 characters.",
            });
            return;
        }

        const passwordHash = await bcrypt.hash(password, 12);
        let result;
        try {
            result = await users.insertOne({
                name,
                email,
                passwordHash,
                createdAt: new Date(),
            });
        } catch (error) {
            if (error.code === 11000) {
                response.status(409).json({ error: "An account already uses that email." });
                return;
            }
            throw error;
        }

        await sendSessionMethod(request, "regenerate");
        request.session.userId = result.insertedId.toString();
        request.session.user = { name, email, isAdmin: false, isPlatformAdmin: false };
        await sendSessionMethod(request, "save");

        response.status(201).json({ user: request.session.user });
    });

    app.get("/api/admin/reservations", requireAdmin, async (request, response) => {
        const date = typeof request.query.date === "string" ? request.query.date : "";
        const time = typeof request.query.time === "string"
            ? request.query.time
            : request.restaurant.timeSlots[0];
        const filter = { restaurantId: request.restaurant.slug };
        if (date) {
            if (!validCalendarDate(date)) {
                response.status(400).json({ error: "Choose a valid reservation date." });
                return;
            }
            filter.date = date;
        }
        if (!request.restaurant.timeSlots.includes(time)) {
            response.status(400).json({ error: "Choose an available reservation time." });
            return;
        }

        const records = await reservations.find(filter).sort({ date: 1, time: 1 }).toArray();
        const selectedSlotReservations = records.filter((record) =>
            record.date === (date || new Date().toISOString().slice(0, 10))
            && record.time === time
            && ["pending", "accepted"].includes(record.status));
        const occupiedTables = selectedSlotReservations.filter((record) =>
            record.type === "table" && record.status === "accepted").length;
        const occupiedVipRooms = selectedSlotReservations.filter((record) =>
            record.type === "vip-room" && record.status === "accepted").length;
        const reservedTables = selectedSlotReservations.filter((record) => record.type === "table").length;
        const reservedVipRooms = selectedSlotReservations.filter((record) => record.type === "vip-room").length;

        response.json({
            reservations: records.map(publicReservation),
            availability: {
                date: date || new Date().toISOString().slice(0, 10),
                time,
                tables: {
                    total: request.restaurant.tableCount,
                    occupied: occupiedTables,
                    reserved: reservedTables,
                    available: request.restaurant.tableCount - reservedTables,
                },
                vipRooms: {
                    total: request.restaurant.vipRoomCount,
                    occupied: occupiedVipRooms,
                    reserved: reservedVipRooms,
                    available: request.restaurant.vipRoomCount - reservedVipRooms,
                },
            },
        });
    });

    app.patch("/api/admin/reservations/:id/status", requireAdmin, async (request, response) => {
        const status = typeof request.body.status === "string" ? request.body.status : "";
        if (!ObjectId.isValid(request.params.id)) {
            response.status(404).json({ error: "Reservation not found." });
            return;
        }
        if (!["accepted", "rejected", "cancelled"].includes(status)) {
            response.status(400).json({ error: "Choose accepted, rejected, or cancelled." });
            return;
        }

        if (status === "accepted") {
            const current = await reservations.findOne({
                _id: new ObjectId(request.params.id),
                restaurantId: request.restaurant.slug,
                status: { $in: ["pending", "accepted"] },
            });
            if (!current) {
                response.status(404).json({ error: "Reservation not found or cannot be changed." });
                return;
            }
            const conflict = await reservations.findOne({
                _id: { $ne: current._id },
                restaurantId: request.restaurant.slug,
                date: current.date,
                time: current.time,
                resourceId: current.resourceId,
                status: { $in: ["pending", "accepted"] },
            });
            if (conflict) {
                response.status(409).json({ error: "Another pending or accepted request already uses this space and time." });
                return;
            }
        }

        if (status === "cancelled") {
            const deleted = await reservations.deleteOne({
                _id: new ObjectId(request.params.id),
                restaurantId: request.restaurant.slug,
                status: { $in: ["pending", "accepted"] },
            });
            if (!deleted.deletedCount) {
                response.status(404).json({ error: "Reservation not found or already cancelled." });
                return;
            }
            response.status(204).end();
            return;
        }

        const result = await reservations.findOneAndUpdate(
            {
                _id: new ObjectId(request.params.id),
                restaurantId: request.restaurant.slug,
                status: { $in: ["pending", "accepted", "rejected"] },
            },
            { $set: { status, active: status === "rejected" ? false : true, updatedAt: new Date() } },
            { returnDocument: "after" },
        );
        if (!result) {
            response.status(404).json({ error: "Reservation not found or cannot be changed." });
            return;
        }

        response.json({ reservation: publicReservation(result) });
    });

    app.get("/api/admin/restaurant", requireAdmin, (request, response) => {
        response.json(request.restaurant);
    });

    app.post("/api/admin/restaurants", requirePlatformAdmin, async (request, response) => {
        const name = typeof request.body.name === "string" ? request.body.name.trim() : "";
        const slug = typeof request.body.slug === "string" ? request.body.slug.trim().toLowerCase() : "";
        const currency = typeof request.body.currency === "string" ? request.body.currency.trim().toUpperCase() : "";
        if (!name || name.length > 100 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)
            || !/^[A-Z]{3}$/.test(currency)) {
            response.status(400).json({ error: "Enter a restaurant name, a lowercase-hyphen slug, and a 3-letter currency code." });
            return;
        }

        const profile = {
            ...restaurantProfile,
            slug,
            name,
            currency,
            phone: typeof request.body.phone === "string" ? request.body.phone.trim().slice(0, 30) : "",
            email: typeof request.body.email === "string" ? request.body.email.trim().toLowerCase() : "",
            createdAt: new Date(),
        };
        if (profile.email && !validEmail(profile.email)) {
            response.status(400).json({ error: "Enter a valid restaurant email address." });
            return;
        }

        try {
            await restaurants.insertOne(profile);
        } catch (error) {
            if (error.code === 11000) {
                response.status(409).json({ error: "That restaurant slug is already in use." });
                return;
            }
            throw error;
        }
        response.status(201).json({ restaurant: profile });
    });

    app.patch("/api/admin/restaurant", requireAdmin, async (request, response) => {
        const current = request.restaurant;
        const name = typeof request.body.name === "string" ? request.body.name.trim() : current.name;
        const currency = typeof request.body.currency === "string"
            ? request.body.currency.trim().toUpperCase()
            : current.currency;
        const opening = typeof request.body.openingTime === "string"
            ? request.body.openingTime
            : current.openingTime;
        const closing = typeof request.body.closingTime === "string"
            ? request.body.closingTime
            : current.closingTime;
        const interval = request.body.reservationIntervalMinutes === undefined
            ? current.reservationIntervalMinutes
            : Number(request.body.reservationIntervalMinutes);
        const nextTableCount = request.body.tableCount === undefined
            ? current.tableCount
            : Number(request.body.tableCount);
        const nextTableCapacity = request.body.tableMaxGuests === undefined
            ? current.tableMaxGuests
            : Number(request.body.tableMaxGuests);
        const nextVipCount = request.body.vipRoomCount === undefined
            ? current.vipRoomCount
            : Number(request.body.vipRoomCount);
        const nextVipMin = request.body.vipMinGuests === undefined
            ? current.vipMinGuests
            : Number(request.body.vipMinGuests);
        const nextVipMax = request.body.vipMaxGuests === undefined
            ? current.vipMaxGuests
            : Number(request.body.vipMaxGuests);
        let nextSlots;

        try {
            nextSlots = makeTimeSlots(opening, closing, interval);
        } catch (error) {
            response.status(400).json({ error: error.message });
            return;
        }
        if (!name || name.length > 100 || !/^[A-Z]{3}$/.test(currency)
            || ![nextTableCount, nextTableCapacity, nextVipCount, nextVipMin, nextVipMax].every(Number.isInteger)
            || nextTableCount < 1 || nextTableCapacity < 1 || nextVipCount < 1
            || nextVipMin < 1 || nextVipMax < nextVipMin) {
            response.status(400).json({ error: "Enter valid restaurant name, currency, hours, and seating capacities." });
            return;
        }

        const activeReservations = await reservations.find({
            restaurantId: current.slug,
            status: { $in: ["pending", "accepted"] },
        }, { projection: { resourceId: 1, time: 1, type: 1, guests: 1 } }).toArray();
        const exceedsCount = activeReservations.some((reservation) => {
            const tableMatch = reservation.resourceId.match(/^table-(\d+)$/);
            const vipMatch = reservation.resourceId.match(/^vip-room-(\d+)$/);
            return (tableMatch && Number(tableMatch[1]) > nextTableCount)
                || (vipMatch && Number(vipMatch[1]) > nextVipCount)
                || !nextSlots.includes(reservation.time)
                || (reservation.type === "table" && reservation.guests > nextTableCapacity)
                || (reservation.type === "vip-room"
                    && (reservation.guests < nextVipMin || reservation.guests > nextVipMax));
        });
        if (exceedsCount) {
            response.status(409).json({ error: "Resolve active reservations affected by the new hours or capacities before saving." });
            return;
        }

        const updates = {
            name,
            currency,
            openingTime: opening,
            closingTime: closing,
            timeSlots: nextSlots,
            reservationIntervalMinutes: interval,
            tableCount: nextTableCount,
            tableMaxGuests: nextTableCapacity,
            vipRoomCount: nextVipCount,
            vipMinGuests: nextVipMin,
            vipMaxGuests: nextVipMax,
            updatedAt: new Date(),
        };
        await restaurants.updateOne({ slug: current.slug }, { $set: updates });
        response.json({ restaurant: { ...current, ...updates } });
    });

    app.get("/api/me", async (request, response) => {
        if (request.session.userId) {
            const user = await users.findOne(
                { _id: new ObjectId(request.session.userId) },
                { projection: { name: 1, email: 1, isAdmin: 1, isPlatformAdmin: 1 } },
            );
            if (user) {
                request.session.user = {
                    name: user.name,
                    email: user.email,
                    isAdmin: Boolean(user.isAdmin),
                    isPlatformAdmin: Boolean(user.isPlatformAdmin),
                };
            } else {
                await sendSessionMethod(request, "destroy");
            }
        }
        response.json({ user: request.session.user || null });
    });

    app.post("/api/logout", requireLogin, async (request, response) => {
        await sendSessionMethod(request, "destroy");
        response.clearCookie("restaurant.sid", {
            httpOnly: true,
            secure: isProduction,
            sameSite: "lax",
        });
        response.status(204).end();
    });

    app.post("/api/requests/lookup", requestLookupLimiter, async (request, response) => {
        const reference = typeof request.body.reference === "string"
            ? request.body.reference.trim().toUpperCase()
            : "";
        const contact = readContact(request.body, null);

        if (contact.error) {
            response.status(400).json({ error: contact.error });
            return;
        }
        if (!/^(RSV|ORD)-[A-F0-9]{16}$/.test(reference)) {
            response.status(404).json({ error: "No request matched that reference and contact." });
            return;
        }

        const collection = reference.startsWith("ORD-") ? orders : reservations;
        const contactMatches = [];
        if (contact.email) {
            contactMatches.push({ email: contact.email });
        }
        if (contact.phone) {
            contactMatches.push({ phone: contact.phone });
        }
        const savedRequest = await collection.findOne({
            restaurantId: request.restaurant.slug,
            confirmationCode: reference,
            $or: contactMatches,
        });

        if (!savedRequest) {
            response.status(404).json({ error: "No request matched that reference and contact." });
            return;
        }

        response.json(reference.startsWith("ORD-")
            ? { kind: "order", order: publicOrder(savedRequest) }
            : { kind: "reservation", reservation: publicReservation(savedRequest) });
    });

    app.post("/api/requests/cancel", requestLookupLimiter, async (request, response) => {
        const reference = typeof request.body.reference === "string"
            ? request.body.reference.trim().toUpperCase()
            : "";
        const contact = readContact(request.body, null);

        if (contact.error) {
            response.status(400).json({ error: contact.error });
            return;
        }
        if (!/^(RSV|ORD)-[A-F0-9]{16}$/.test(reference)) {
            response.status(404).json({ error: "Request not found or already cancelled." });
            return;
        }

        const collection = reference.startsWith("ORD-") ? orders : reservations;
        const contactMatches = [];
        if (contact.email) {
            contactMatches.push({ email: contact.email });
        }
        if (contact.phone) {
            contactMatches.push({ phone: contact.phone });
        }
        const result = await collection.deleteOne({
            restaurantId: request.restaurant.slug,
            confirmationCode: reference,
            status: "pending",
            $or: contactMatches,
        });

        if (result.deletedCount === 0) {
            response.status(404).json({ error: "Request not found or already cancelled." });
            return;
        }

        response.status(204).end();
    });

    app.delete("/api/orders/:id", requireLogin, async (request, response) => {
        if (!ObjectId.isValid(request.params.id)) {
            response.status(404).json({ error: "Food order not found." });
            return;
        }

        const result = await orders.deleteOne({
            _id: new ObjectId(request.params.id),
            restaurantId: request.restaurant.slug,
            userId: request.session.userId,
            status: "pending",
        });

        if (result.deletedCount === 0) {
            response.status(404).json({ error: "Food order not found or already cancelled." });
            return;
        }

        response.status(204).end();
    });

    app.get("/api/reservations", requireLogin, async (request, response) => {
        const ownReservations = await reservations
            .find({ restaurantId: request.restaurant.slug, userId: request.session.userId })
            .sort({ date: 1, time: 1 })
            .toArray();

        response.json({ reservations: ownReservations.map(publicReservation) });
    });

    app.post("/api/reservations", guestRequestLimiter, async (request, response) => {
        const body = request.body;
        const guestName = typeof body.guestName === "string" ? body.guestName.trim() : "";
        const contact = readContact(body, request.session.user);
        const date = typeof body.date === "string" ? body.date : "";
        const time = typeof body.time === "string" ? body.time : "";
        const type = typeof body.type === "string" ? body.type : "";
        const occasion = typeof body.occasion === "string" ? body.occasion : "";
        const specialMessage = typeof body.specialMessage === "string"
            ? body.specialMessage.trim()
            : typeof body.notes === "string"
                ? body.notes.trim()
                : "";
        const guests = Number(body.guests);
        const resource = getReservationResources(request.restaurant)[type];
        const foodOrder = buildMenuOrder(
            body.items === undefined ? [] : body.items,
            false,
            request.restaurant.menuItems || menuItems,
            request.restaurant.currency,
        );
        const celebration = readCelebrationRequests(
            body.celebrationRequests === undefined ? [] : body.celebrationRequests,
        );

        if (!guestName || guestName.length > 80) {
            response.status(400).json({ error: "Enter a name (up to 80 characters)." });
            return;
        }
        if (contact.error) {
            response.status(400).json({ error: contact.error });
            return;
        }
        if (!validDate(date)) {
            response.status(400).json({ error: "Choose today or a future date." });
            return;
        }
        if (!request.restaurant.timeSlots.includes(time)) {
            response.status(400).json({ error: "Choose one of the available dinner times." });
            return;
        }
        if (!resource || !Number.isInteger(guests)
            || guests < resource.minGuests || guests > resource.maxGuests) {
            response.status(400).json({
                error: type === "vip-room"
                    ? "The VIP room is for parties of 5 to 12 guests."
                    : "A table reservation is for 1 to 4 guests.",
            });
            return;
        }
        if (!allowedOccasions.has(occasion)) {
            response.status(400).json({ error: "Choose an occasion from the list." });
            return;
        }
        if (occasion !== "Birthday" && celebration.requests && celebration.requests.length > 0) {
            response.status(400).json({ error: "Celebration requests are available for birthdays only." });
            return;
        }
        if (specialMessage.length > 500) {
            response.status(400).json({ error: "Your message must be 500 characters or fewer." });
            return;
        }
        if (foodOrder.error) {
            response.status(400).json({ error: foodOrder.error });
            return;
        }
        if (celebration.error) {
            response.status(400).json({ error: celebration.error });
            return;
        }

        for (const resourceId of resource.resourceIds) {
            const record = {
                restaurantId: request.restaurant.slug,
                userId: request.session.userId || null,
                email: contact.email,
                guestName,
                phone: contact.phone,
                confirmationCode: `RSV-${createConfirmationCode()}`,
                active: true,
                date,
                time,
                guests,
                type,
                occasion,
                foodOrder: foodOrder.items.length > 0
                    ? {
                        items: foodOrder.items,
                        total: foodOrder.total,
                        currency: foodOrder.currency,
                    }
                    : null,
                celebrationRequests: celebration.requests,
                specialMessage,
                resourceId,
                status: "pending",
                createdAt: new Date(),
            };

            try {
                const result = await reservations.insertOne(record);
                response.status(201).json({
                    reservation: publicReservation({ ...record, _id: result.insertedId }),
                });
                return;
            } catch (error) {
                if (error.code !== 11000) {
                    throw error;
                }
            }
        }

        response.status(409).json({
            error: "That option is fully booked for this time. Please choose another time.",
        });
    });

    app.get("/api/orders", requireLogin, async (request, response) => {
        const ownOrders = await orders
            .find({ restaurantId: request.restaurant.slug, userId: request.session.userId })
            .sort({ date: 1, time: 1 })
            .toArray();

        response.json({ orders: ownOrders.map(publicOrder) });
    });

    app.post("/api/orders", guestRequestLimiter, async (request, response) => {
        const body = request.body;
        const guestName = typeof body.guestName === "string" ? body.guestName.trim() : "";
        const contact = readContact(body, request.session.user);
        const fulfillment = typeof body.fulfillment === "string" ? body.fulfillment : "";
        const date = typeof body.date === "string" ? body.date : "";
        const time = typeof body.time === "string" ? body.time : "";
        const deliveryAddress = typeof body.deliveryAddress === "string"
            ? body.deliveryAddress.trim()
            : "";
        const occasion = typeof body.occasion === "string" ? body.occasion : "";
        const specialMessage = typeof body.specialMessage === "string"
            ? body.specialMessage.trim()
            : "";
        const foodOrder = buildMenuOrder(
            body.items,
            true,
            request.restaurant.menuItems || menuItems,
            request.restaurant.currency,
        );
        const celebration = readCelebrationRequests(
            body.celebrationRequests === undefined ? [] : body.celebrationRequests,
        );

        if (!guestName || guestName.length > 80) {
            response.status(400).json({ error: "Enter a name (up to 80 characters)." });
            return;
        }
        if (contact.error) {
            response.status(400).json({ error: contact.error });
            return;
        }
        if (fulfillment !== "pickup" && fulfillment !== "delivery") {
            response.status(400).json({ error: "Choose pickup or delivery." });
            return;
        }
        if (fulfillment === "delivery" && (!deliveryAddress || deliveryAddress.length > 300)) {
            response.status(400).json({ error: "Enter a delivery address (up to 300 characters)." });
            return;
        }
        if (!validDate(date)) {
            response.status(400).json({ error: "Choose today or a future date." });
            return;
        }
        if (!request.restaurant.timeSlots.includes(time)) {
            response.status(400).json({ error: "Choose one of the available order times." });
            return;
        }
        if (!allowedOccasions.has(occasion)) {
            response.status(400).json({ error: "Choose an occasion from the list." });
            return;
        }
        if (occasion !== "Birthday" && celebration.requests && celebration.requests.length > 0) {
            response.status(400).json({ error: "Celebration requests are available for birthdays only." });
            return;
        }
        if (specialMessage.length > 500) {
            response.status(400).json({ error: "Your message must be 500 characters or fewer." });
            return;
        }
        if (foodOrder.error) {
            response.status(400).json({ error: foodOrder.error });
            return;
        }
        if (celebration.error) {
            response.status(400).json({ error: celebration.error });
            return;
        }

        const order = {
            restaurantId: request.restaurant.slug,
            userId: request.session.userId || null,
            email: contact.email,
            guestName,
            phone: contact.phone,
            confirmationCode: `ORD-${createConfirmationCode()}`,
            fulfillment,
            deliveryAddress: fulfillment === "delivery" ? deliveryAddress : "",
            date,
            time,
            items: foodOrder.items,
            total: foodOrder.total,
            currency: foodOrder.currency,
            occasion,
            celebrationRequests: celebration.requests,
            specialMessage,
            status: "pending",
            createdAt: new Date(),
        };
        const result = await orders.insertOne(order);
        response.status(201).json({
            order: publicOrder({ ...order, _id: result.insertedId }),
        });
    });

    app.delete("/api/reservations/:id", requireLogin, async (request, response) => {
        if (!ObjectId.isValid(request.params.id)) {
            response.status(404).json({ error: "Reservation not found." });
            return;
        }

        const result = await reservations.deleteOne({
            _id: new ObjectId(request.params.id),
            restaurantId: request.restaurant.slug,
            userId: request.session.userId,
            status: "pending",
        });

        if (result.deletedCount === 0) {
            response.status(404).json({ error: "Reservation not found or already cancelled." });
            return;
        }

        response.status(204).end();
    });

    app.use("/api", (request, response) => {
        response.status(404).json({ error: "API route not found." });
    });

    app.use((error, request, response, next) => {
        console.error("Request failed:", error);
        response.status(500).json({ error: "Something went wrong. Please try again." });
    });
}

async function closeServer(signal) {
    console.log(`Received ${signal}; closing the server.`);

    if (httpServer) {
        await new Promise((resolve, reject) => {
            httpServer.close((error) => error ? reject(error) : resolve());
        });
    }

    if (mongoClient) {
        await mongoClient.close();
    }
}

async function startServer() {
    const uri = process.env.MONGODB_URI;
    const sessionSecret = process.env.SESSION_SECRET;
    const seedEmail = process.env.SEED_USER_EMAIL;
    const seedPassword = process.env.SEED_USER_PASSWORD;

    if (!uri) {
        throw new Error("MONGODB_URI is required. Add it to your local .env file or hosting environment variables.");
    }
    if (!sessionSecret || sessionSecret.length < 32) {
        throw new Error("SESSION_SECRET must contain at least 32 characters.");
    }
    if (!seedEmail || !seedPassword) {
        throw new Error("SEED_USER_EMAIL and SEED_USER_PASSWORD are required. Public registration is disabled.");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(seedEmail.trim())) {
        throw new Error("SEED_USER_EMAIL must be a valid email address.");
    }
    if (seedPassword.length < 12) {
        throw new Error("SEED_USER_PASSWORD must contain at least 12 characters.");
    }
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(restaurantSlug)) {
        throw new Error("RESTAURANT_SLUG must use lowercase letters, numbers, and hyphens.");
    }
    if (!/^[A-Z]{3}$/.test(restaurantProfile.currency)) {
        throw new Error("RESTAURANT_CURRENCY must be a three-letter uppercase code.");
    }
    if (![tableCount, vipRoomCount, tableMaxGuests, vipMinGuests, vipMaxGuests]
        .every(Number.isInteger)
        || tableCount < 1 || vipRoomCount < 1 || tableMaxGuests < 1
        || vipMinGuests < 1 || vipMaxGuests < vipMinGuests) {
        throw new Error("Restaurant table and VIP room capacities must be valid positive numbers.");
    }

    mongoClient = new MongoClient(uri);

    try {
        await mongoClient.connect();
        database = mongoClient.db(databaseName);
        await database.command({ ping: 1 });

        users = database.collection("users");
        reservations = database.collection("reservations");
        orders = database.collection("orders");
        restaurants = database.collection("restaurants");
        await restaurants.createIndex({ slug: 1 }, { unique: true });
        await restaurants.updateOne(
            { slug: restaurantSlug },
            { $setOnInsert: { ...restaurantProfile, menuItems, createdAt: new Date() } },
            { upsert: true },
        );
        await reservations.updateMany(
            { restaurantId: { $exists: false } },
            { $set: { restaurantId: restaurantSlug } },
        );
        await orders.updateMany(
            { restaurantId: { $exists: false } },
            { $set: { restaurantId: restaurantSlug } },
        );
        await users.createIndex({ email: 1 }, { unique: true });

        const reservationIndexes = await reservations.listIndexes().toArray();
        for (const index of reservationIndexes) {
            if (index.name !== "_id_" && index.key.restaurantId === 1
                && index.key.date === 1 && index.key.time === 1 && index.key.resourceId === 1
                && !index.partialFilterExpression?.active) {
                await reservations.dropIndex(index.name);
            }
        }
        if (reservationIndexes.some((index) => index.name === "date_1_time_1_resourceId_1")) {
            await reservations.dropIndex("date_1_time_1_resourceId_1");
        }
        await reservations.updateMany(
            { status: { $in: ["pending", "accepted"] }, active: { $ne: true } },
            { $set: { active: true } },
        );
        await reservations.updateMany(
            { status: { $nin: ["pending", "accepted"] }, active: { $ne: false } },
            { $set: { active: false } },
        );
        await reservations.createIndex(
            { restaurantId: 1, date: 1, time: 1, resourceId: 1 },
            {
                name: "active_reservation_slot",
                unique: true,
                partialFilterExpression: { active: true },
            },
        );
        await reservations.createIndex({ restaurantId: 1, confirmationCode: 1 }, { unique: true, sparse: true });
        await reservations.createIndex({ restaurantId: 1, userId: 1, date: 1, time: 1 });
        await orders.createIndex({ restaurantId: 1, confirmationCode: 1 }, { unique: true, sparse: true });
        await orders.createIndex({ restaurantId: 1, userId: 1, date: 1, time: 1 });

        configureRoutes(sessionSecret);
        await createSeedAccount();

        httpServer = app.listen(port, () => {
            console.log(`Restaurant reservation app: http://localhost:${port}`);
            console.log(`MongoDB connection ready for database "${databaseName}".`);
        });

        process.once("SIGINT", () => {
            closeServer("SIGINT").catch((error) => {
                console.error("Could not close the app cleanly:", error);
                process.exitCode = 1;
            });
        });
        process.once("SIGTERM", () => {
            closeServer("SIGTERM").catch((error) => {
                console.error("Could not close the app cleanly:", error);
                process.exitCode = 1;
            });
        });
    } catch (error) {
        await mongoClient.close();
        throw error;
    }
}

startServer().catch((error) => {
    console.error("Could not start the app:", error.message);
    process.exitCode = 1;
});
