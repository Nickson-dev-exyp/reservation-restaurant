const loginScreen = document.querySelector("#login-screen");
const appScreen = document.querySelector("#app-screen");
const loginForm = document.querySelector("#login-form");
const loginMessage = document.querySelector("#login-message");
const loginSubmit = document.querySelector("#login-submit");
const loginTitle = document.querySelector("#login-title");
const accountIntro = document.querySelector("#account-intro");
const accountNameField = document.querySelector("#account-name-field");
const accountNameInput = document.querySelector("#account-name");
const accountModeToggle = document.querySelector("#account-mode-toggle");
const continueAsGuestButton = document.querySelector("#continue-as-guest");
const passwordInput = document.querySelector("#login-password");
const togglePasswordButton = document.querySelector("#toggle-password");
const bookingForm = document.querySelector("#booking-form");
const bookingMessage = document.querySelector("#booking-message");
const bookingSubmit = document.querySelector("#booking-submit");
const guestCountInput = document.querySelector("#guest-count");
const bookingDateInput = document.querySelector("#booking-date");
const reservationList = document.querySelector("#reservation-list");
const connectionStatus = document.querySelector("#connection-status");
const logoutButton = document.querySelector("#logout-button");
const accountButton = document.querySelector("#account-button");
const refreshButton = document.querySelector("#refresh-reservations");
const lookupForm = document.querySelector("#lookup-form");
const lookupMessage = document.querySelector("#lookup-message");
const lookupResult = document.querySelector("#lookup-result");
const reservationTypeInputs = document.querySelectorAll('input[name="type"]');
const serviceInputs = document.querySelectorAll('input[name="service"]');
const fulfillmentInput = document.querySelector("#fulfillment");
const occasionInput = document.querySelector("#occasion");
const deliveryAddressInput = document.querySelector("#delivery-address");
const menuContainer = document.querySelector("#menu-items");
const menuTotal = document.querySelector("#menu-total");
let menuCurrency = "XAF";
let currentUser = null;
let accountMode = "login";
let currentLanguage = localStorage.getItem("restaurant-language") || "fr";
let selectedRestaurant = localStorage.getItem("restaurant-slug") || "";
let currentRestaurant = null;
let restaurantSettings = {
    tableMaxGuests: 4,
    vipMinGuests: 5,
    vipMaxGuests: 12,
};

const translations = {
    en: {
        language: "Language",
        welcomeBack: "Welcome back",
        signInPrompt: "Sign in to manage your requests, or book as a guest.",
        createAccount: "Create an account",
        switchToSignIn: "Already have an account? Sign in",
        createAccountTitle: "Create your account",
        createAccountPrompt: "Create an account if you’d like to manage your requests later.",
        signIn: "Sign in",
        continueGuest: "Continue as a guest",
        optionalAccount: "OPTIONAL CUSTOMER ACCOUNT",
        optionalAccountNote: "An account is optional. Guest requests can be found later using their reference and contact details.",
        signInCreate: "Account (optional)",
        signOut: "Sign out",
        bookingAsGuest: "Booking as a guest",
        planVisit: "PLAN YOUR VISIT",
        bookingTitle: "Book a table or order food",
        menuPriceNote: "Choose your experience · indicative prices",
        chooseExperience: "Choose your experience",
        dineIn: "Dine in",
        dineInHelp: "Enjoy your meal at the restaurant",
        orderFood: "Order food",
        orderFoodHelp: "Choose pickup or delivery",
        chooseSpace: "Choose your space",
        diningTable: "Dining table",
        vipRoom: "Private VIP room",
        yourName: "Your name",
        phone: "Phone",
        email: "Email",
        optional: "(optional)",
        contactHint: "Add a phone number or email so the restaurant can contact you.",
        date: "Date",
        time: "Time",
        guests: "Guests",
        fulfillment: "Pickup or delivery",
        pickup: "I’ll pick it up",
        delivery: "Deliver it to me",
        address: "Delivery address",
        occasion: "Occasion",
        justBecause: "Just because",
        birthday: "Birthday",
        anniversary: "Anniversary",
        businessDinner: "Business dinner",
        party: "Party",
        menu: "Choose something delicious",
        menuDineIn: "Food is optional for dine-in. Tick a dish and choose how many.",
        menuOrder: "Choose at least one item for pickup or delivery.",
        add: "Add",
        quantity: "Qty",
        estimatedTotal: "Estimated food total",
        noPayment: "(no online payment)",
        birthdaySpecial: "Make the birthday special",
        birthdayHelp: "Tick anything you would like us to prepare. Add details in your message below.",
        cake: "Birthday cake",
        song: "Play a chosen song",
        decorations: "Table decorations",
        flowers: "Flowers",
        messageLabel: "Message for the restaurant",
        requestTable: "Request a table",
        requestOrder: "Request this food order",
        saving: "Saving your request…",
        bookingNotice: "The restaurant will confirm your request. No online payment is taken.",
        noteHouse: "A NOTE FROM THE HOUSE",
        roomMoments: "Room for the little moments.",
        dinnerHours: "Hours",
        celebrating: "Celebrating something?",
        birthdayOptions: "Choose Birthday to add a cake, music, flowers, or decorations to your request.",
        yourPlans: "YOUR PLANS",
        myRequests: "My requests",
        refresh: "Refresh",
        lookupHelp: "Find any request with its reference and the phone number or email used to book.",
        reference: "Request reference",
        phoneOrEmail: "Phone or email",
        findRequest: "Find request",
        restaurantStaff: "RESTAURANT STAFF",
        adminTitle: "Reservation management",
        viewDate: "View date",
        viewTime: "View time",
        loadingReservations: "Loading reservations…",
        noRequests: "Your account is optional. Use a request reference above to find a guest booking.",
        pending: "pending",
        accepted: "accepted",
        rejected: "rejected",
        cancelled: "cancelled",
        accept: "Accept",
        reject: "Reject",
        cancelRequest: "Cancel request",
        tableAvailability: "Tables",
        vipAvailability: "VIP rooms",
        available: "available",
        occupancy: "Availability for",
        reserved: "reserved",
        noReservations: "No reservations for this date.",
        loadingError: "Could not load reservations",
        restaurantSettings: "Restaurant settings",
        staff: "RESTAURANT STAFF",
        restaurantName: "Restaurant name",
        currency: "Currency",
        openingTime: "Opening time",
        closingTime: "Closing time",
        slotMinutes: "Minutes between slots",
        tableCount: "Number of tables",
        tableCapacity: "Guests per table",
        vipCount: "Number of VIP rooms",
        vipMinimum: "Minimum VIP guests",
        vipMaximum: "Maximum VIP guests",
        saveSettings: "Save restaurant settings",
        addRestaurant: "Add another restaurant",
        restaurantSlug: "URL name (lowercase, use hyphens)",
        restaurantEmail: "Restaurant email (optional)",
        restaurant: "Restaurant",
        emailAddress: "Email address",
        password: "Password",
        emailPlaceholder: "you@example.com",
        passwordPlaceholder: "Your private password",
        yourTableWaiting: "YOUR TABLE IS WAITING",
        memorableEvening: "An evening worth looking forward to.",
        welcomeDescription: "Book a table, order a meal, or make an evening a celebration in our private VIP room.",
        makeReservation: "Make a reservation",
        foodStoryEyebrow: "A TASTE OF THE EVENING",
        foodStoryTitle: "Good food is better shared.",
        foodStoryDescription: "A few little glimpses of the kitchen and bar while you plan your visit.",
        kitchen: "FROM THE KITCHEN",
        savory: "A little something savory",
        bar: "FROM THE BAR",
        brightDrink: "Something bright to sip",
        requestSaved: "Request saved",
        referenceLabel: "Reference",
        specialRequests: "Special requests",
        message: "Message",
        foodPreorder: "Food pre-order",
        menuTotal: "menu item",
        deliveryTo: "Delivery to",
        pendingConfirmation: "pending confirmation",
        showPassword: "Show",
        hidePassword: "Hide",
        cancelConfirmReservation: "Cancel this reservation request?",
        cancelConfirmOrder: "Cancel this food order request?",
        guestMode: "Booking as a guest",
        connected: "Reservations available online",
        restaurantTeam: "Restaurant team",
        offline: "Offline",
        serviceUnavailable: "Service unavailable",
        settingsSaved: "Restaurant settings saved.",
        requestFound: "Request found.",
        requestCancelled: "Your pending request was cancelled.",
        noRequestsYet: "No requests yet. Your next good meal can start above.",
        menuLoading: "Loading menu…",
        requestSaving: "Saving your request…",
        loginProgress: "Signing in…",
        bookingFailed: "The menu could not be loaded",
        tableHelp: "A cosy table for",
        vipHelp: "A private room for",
        guestsRange: "guests",
        every: "Every",
        minutes: "minutes",
        pageTitle: "Restaurant bookings",
        footerTagline: "Reservations made simple · moments worth sharing",
        seating: "Tables seat up to",
        vipRoomUnit: "private VIP room",
        vipRoomUnits: "private VIP rooms",
        vipGroupsOf: "for groups of",
        reservationSlots: "Reservation slots",
        contactRequired: "Enter a phone number or email so the restaurant can contact you.",
        signInPromptProgress: "Signing in…",
        confirmationSaved: "Request saved for",
        pendingAndReference: "It is pending confirmation. Save this code to find or cancel the request later.",
        menuNames: {
            "chicken-wrap": "Grilled chicken wrap",
            "sharing-platter": "Maison sharing platter",
            "berry-smoothie": "Fresh fruit smoothie",
            "house-cooler": "House fruit cooler",
        },
        menuDescriptions: {
            "chicken-wrap": "Grilled chicken, garden vegetables, and a warm toasted wrap.",
            "sharing-platter": "A generous board made for passing around the table.",
            "berry-smoothie": "Blended fruit, a little mint, and no added alcohol.",
            "house-cooler": "A bright, refreshing drink from the bar.",
        },
    },
    fr: {
        language: "Langue",
        welcomeBack: "Bon retour",
        signInPrompt: "Connectez-vous pour gérer vos demandes, ou réservez en tant qu’invité.",
        createAccount: "Créer un compte",
        switchToSignIn: "Vous avez déjà un compte ? Se connecter",
        createAccountTitle: "Créer votre compte",
        createAccountPrompt: "Créez un compte pour gérer vos demandes plus tard.",
        signIn: "Se connecter",
        continueGuest: "Continuer en tant qu’invité",
        optionalAccount: "COMPTE CLIENT FACULTATIF",
        optionalAccountNote: "Le compte est facultatif. Retrouvez vos demandes avec leur référence et vos coordonnées.",
        signInCreate: "Compte (facultatif)",
        signOut: "Se déconnecter",
        bookingAsGuest: "Réservation en tant qu’invité",
        planVisit: "PRÉPAREZ VOTRE VISITE",
        bookingTitle: "Réserver une table ou commander",
        menuPriceNote: "Choisissez votre option · prix indicatifs",
        chooseExperience: "Choisissez votre expérience",
        dineIn: "Sur place",
        dineInHelp: "Profitez de votre repas au restaurant",
        orderFood: "Commander",
        orderFoodHelp: "À emporter ou en livraison",
        chooseSpace: "Choisissez votre espace",
        diningTable: "Table de restaurant",
        vipRoom: "Salon privé VIP",
        yourName: "Votre nom",
        phone: "Téléphone",
        email: "E-mail",
        optional: "(facultatif)",
        contactHint: "Ajoutez un téléphone ou un e-mail pour que le restaurant puisse vous contacter.",
        date: "Date",
        time: "Heure",
        guests: "Convives",
        fulfillment: "À emporter ou en livraison",
        pickup: "Je viendrai récupérer",
        delivery: "Me faire livrer",
        address: "Adresse de livraison",
        occasion: "Occasion",
        justBecause: "Simplement pour le plaisir",
        birthday: "Anniversaire",
        anniversary: "Anniversaire de couple",
        businessDinner: "Repas professionnel",
        party: "Fête",
        menu: "Choisissez quelque chose de délicieux",
        menuDineIn: "Le repas est facultatif sur place. Cochez un plat et choisissez la quantité.",
        menuOrder: "Choisissez au moins un article pour le retrait ou la livraison.",
        add: "Ajouter",
        quantity: "Qté",
        estimatedTotal: "Total estimé",
        noPayment: "(aucun paiement en ligne)",
        birthdaySpecial: "Faites de cet anniversaire un moment spécial",
        birthdayHelp: "Cochez les préparatifs souhaités. Ajoutez des détails dans votre message.",
        cake: "Gâteau d’anniversaire",
        song: "Passer une chanson choisie",
        decorations: "Décoration de table",
        flowers: "Fleurs",
        messageLabel: "Message pour le restaurant",
        requestTable: "Demander une réservation",
        requestOrder: "Demander cette commande",
        saving: "Enregistrement de votre demande…",
        bookingNotice: "Le restaurant confirmera votre demande. Aucun paiement en ligne n’est prélevé.",
        noteHouse: "UN MOT DU RESTAURANT",
        roomMoments: "Un lieu pour les beaux moments.",
        dinnerHours: "Horaires",
        celebrating: "Une occasion à célébrer ?",
        birthdayOptions: "Choisissez Anniversaire pour demander un gâteau, de la musique, des fleurs ou des décorations.",
        yourPlans: "VOS DEMANDES",
        myRequests: "Mes demandes",
        refresh: "Actualiser",
        lookupHelp: "Retrouvez une demande avec sa référence et le téléphone ou l’e-mail utilisé.",
        reference: "Référence de la demande",
        phoneOrEmail: "Téléphone ou e-mail",
        findRequest: "Retrouver la demande",
        restaurantStaff: "ÉQUIPE DU RESTAURANT",
        adminTitle: "Gestion des réservations",
        viewDate: "Date à afficher",
        viewTime: "Heure à afficher",
        loadingReservations: "Chargement des réservations…",
        noRequests: "Le compte est facultatif. Retrouvez une réservation invité avec sa référence ci-dessus.",
        pending: "en attente",
        accepted: "acceptée",
        rejected: "refusée",
        cancelled: "annulée",
        accept: "Accepter",
        reject: "Refuser",
        cancelRequest: "Annuler la demande",
        tableAvailability: "Tables",
        vipAvailability: "Salons VIP",
        available: "disponibles",
        occupancy: "Disponibilités pour le",
        reserved: "réservées",
        noReservations: "Aucune réservation pour cette date.",
        loadingError: "Impossible de charger les réservations",
        restaurantSettings: "Paramètres du restaurant",
        staff: "ÉQUIPE DU RESTAURANT",
        restaurantName: "Nom du restaurant",
        currency: "Devise",
        openingTime: "Heure d’ouverture",
        closingTime: "Heure de fermeture",
        slotMinutes: "Minutes entre les créneaux",
        tableCount: "Nombre de tables",
        tableCapacity: "Convives par table",
        vipCount: "Nombre de salons VIP",
        vipMinimum: "Minimum de convives VIP",
        vipMaximum: "Maximum de convives VIP",
        saveSettings: "Enregistrer les paramètres",
        addRestaurant: "Ajouter un autre restaurant",
        restaurantSlug: "Nom URL (minuscules, avec tirets)",
        restaurantEmail: "E-mail du restaurant (facultatif)",
        restaurant: "Restaurant",
        emailAddress: "Adresse e-mail",
        password: "Mot de passe",
        emailPlaceholder: "vous@exemple.fr",
        passwordPlaceholder: "Votre mot de passe privé",
        yourTableWaiting: "VOTRE TABLE VOUS ATTEND",
        memorableEvening: "Une soirée inoubliable vous attend.",
        welcomeDescription: "Réservez une table, commandez un repas ou célébrez un moment spécial dans notre salon VIP.",
        makeReservation: "Faire une réservation",
        foodStoryEyebrow: "UN AVANT-GOÛT DE LA SOIRÉE",
        foodStoryTitle: "Les bons plats se partagent.",
        foodStoryDescription: "Découvrez la cuisine et le bar pendant que vous préparez votre visite.",
        kitchen: "CÔTÉ CUISINE",
        savory: "Une délicieuse bouchée salée",
        bar: "CÔTÉ BAR",
        brightDrink: "Une boisson rafraîchissante",
        requestSaved: "Demande enregistrée",
        referenceLabel: "Référence",
        specialRequests: "Demandes spéciales",
        message: "Message",
        foodPreorder: "Précommande",
        menuTotal: "article",
        deliveryTo: "Livraison à",
        pendingConfirmation: "en attente de confirmation",
        showPassword: "Afficher",
        hidePassword: "Masquer",
        cancelConfirmReservation: "Annuler cette demande de réservation ?",
        cancelConfirmOrder: "Annuler cette commande ?",
        guestMode: "Réservation en tant qu’invité",
        connected: "Réservations en ligne",
        restaurantTeam: "Équipe du restaurant",
        offline: "Hors ligne",
        serviceUnavailable: "Service indisponible",
        settingsSaved: "Paramètres du restaurant enregistrés.",
        requestFound: "Demande retrouvée.",
        requestCancelled: "Votre demande en attente a été annulée.",
        noRequestsYet: "Aucune demande pour le moment. Votre prochain bon repas commence ici.",
        menuLoading: "Chargement du menu…",
        requestSaving: "Enregistrement de votre demande…",
        loginProgress: "Connexion…",
        bookingFailed: "Le menu n’a pas pu être chargé",
        tableHelp: "Une table conviviale pour",
        vipHelp: "Un salon privé pour",
        guestsRange: "convives",
        every: "Toutes les",
        minutes: "minutes",
        pageTitle: "Réservations du restaurant",
        footerTagline: "Réservez simplement · partagez de beaux moments",
        seating: "Les tables accueillent jusqu’à",
        vipRoomUnit: "salon privé VIP",
        vipRoomUnits: "salons privés VIP",
        vipGroupsOf: "pour des groupes de",
        reservationSlots: "Créneaux de réservation",
        contactRequired: "Saisissez un téléphone ou un e-mail pour que le restaurant puisse vous contacter.",
        signInPromptProgress: "Connexion…",
        confirmationSaved: "Demande enregistrée pour le",
        pendingAndReference: "La demande est en attente. Conservez ce code pour la retrouver ou l’annuler.",
        menuNames: {
            "chicken-wrap": "Wrap au poulet grillé",
            "sharing-platter": "Plateau à partager Maison",
            "berry-smoothie": "Smoothie aux fruits frais",
            "house-cooler": "Boisson fraîche aux fruits",
        },
        menuDescriptions: {
            "chicken-wrap": "Poulet grillé, légumes frais et galette chaude.",
            "sharing-platter": "Un généreux assortiment à partager autour de la table.",
            "berry-smoothie": "Fruits mixés, une touche de menthe, sans alcool.",
            "house-cooler": "Une boisson fruitée et rafraîchissante du bar.",
        },
    },
};

function t(key) {
    return translations[currentLanguage][key] || translations.en[key] || key;
}

function localizedError(message) {
    if (currentLanguage !== "fr") return message;
    return {
        "You are offline. Reconnect to manage reservations.": "Vous êtes hors ligne. Reconnectez-vous pour gérer les réservations.",
        "Enter a valid phone number, or leave it blank.": "Saisissez un numéro de téléphone valide ou laissez le champ vide.",
        "Enter a valid email address, or leave it blank.": "Saisissez une adresse e-mail valide ou laissez le champ vide.",
        "Enter a phone number or email so the restaurant can contact you.": "Saisissez un téléphone ou un e-mail pour que le restaurant puisse vous contacter.",
        "Choose a valid restaurant.": "Choisissez un restaurant valide.",
        "Restaurant not found.": "Restaurant introuvable.",
        "Choose a valid reservation date.": "Choisissez une date de réservation valide.",
        "Choose today or a future date.": "Choisissez la date du jour ou une date ultérieure.",
        "Choose one of the available dinner times.": "Choisissez l’un des horaires de dîner proposés.",
        "Choose one of the available order times.": "Choisissez l’un des horaires de commande proposés.",
        "Choose an occasion from the list.": "Choisissez une occasion dans la liste.",
        "Celebration requests are available for birthdays only.": "Les demandes de célébration sont réservées aux anniversaires.",
        "Choose pickup or delivery.": "Choisissez le retrait ou la livraison.",
        "Choose at least one menu item for a food order.": "Choisissez au moins un article pour commander.",
        "Choose food from the menu.": "Choisissez un plat dans le menu.",
        "Choose valid menu items and quantities from 1 to 20.": "Choisissez des plats et des quantités valides de 1 à 20.",
        "Choose each menu item only once.": "Choisissez chaque plat une seule fois.",
        "There are too many menu selections.": "Le nombre de plats sélectionnés est trop élevé.",
        "The VIP room is for parties of 5 to 12 guests.": "Le salon VIP accueille de 5 à 12 convives.",
        "A table reservation is for 1 to 4 guests.": "Une réservation de table accueille de 1 à 4 convives.",
        "Enter a delivery address (up to 300 characters).": "Saisissez une adresse de livraison (300 caractères maximum).",
        "Your message must be 500 characters or fewer.": "Votre message ne doit pas dépasser 500 caractères.",
        "Enter a name (up to 80 characters).": "Saisissez un nom (80 caractères maximum).",
        "Choose valid celebration requests.": "Choisissez des demandes de célébration valides.",
        "Choose a valid restaurant.": "Choisissez un restaurant valide.",
        "Restaurant staff access is required.": "L’accès à l’équipe du restaurant est requis.",
        "Platform administrator access is required.": "L’accès administrateur de la plateforme est requis.",
        "Email or password is incorrect.": "L’adresse e-mail ou le mot de passe est incorrect.",
        "Please sign in to continue.": "Connectez-vous pour continuer.",
        "An account already uses that email.": "Un compte utilise déjà cette adresse e-mail.",
        "Too many booking attempts. Please wait a little and try again.": "Trop de tentatives de réservation. Patientez un peu avant de réessayer.",
        "Too many reference lookups. Please wait a little and try again.": "Trop de recherches de référence. Patientez un peu avant de réessayer.",
        "Too many sign-in attempts. Please wait a little and try again.": "Trop de tentatives de connexion. Patientez un peu avant de réessayer.",
        "Too many account attempts. Please wait a little and try again.": "Trop de tentatives de création de compte. Patientez un peu avant de réessayer.",
        "Resolve active reservations affected by the new hours or capacities before saving.": "Gérez les réservations actives concernées par les nouveaux horaires ou capacités avant d’enregistrer.",
        "That option is fully booked for this time. Please choose another time.": "Cette option est complète à cette heure. Choisissez un autre créneau.",
        "No request matched that reference and contact.": "Aucune demande ne correspond à cette référence et à ces coordonnées.",
        "Request not found or already cancelled.": "Demande introuvable ou déjà annulée.",
        "Something went wrong. Please try again.": "Une erreur est survenue. Veuillez réessayer.",
        "Another pending or accepted request already uses this space and time.": "Une autre demande en attente ou acceptée utilise déjà cet espace à cette heure.",
    }[message] || message;
}

function occasionTranslationKey(occasion) {
    return {
        Other: "justBecause",
        Birthday: "birthday",
        Anniversary: "anniversary",
        "Business dinner": "businessDinner",
        Party: "party",
    }[occasion] || occasion;
}

function celebrationTranslationKey(request) {
    return {
        "Birthday cake": "cake",
        "Play a chosen song": "song",
        "Table decorations": "decorations",
        Flowers: "flowers",
    }[request] || request;
}

function translatedMenuName(item) {
    return translations[currentLanguage].menuNames[item.id] || item.name;
}

function applyLanguage(language) {
    currentLanguage = language === "fr" ? "fr" : "en";
    localStorage.setItem("restaurant-language", currentLanguage);
    document.documentElement.lang = currentLanguage;
    if (currentRestaurant) {
        document.title = `${currentRestaurant.name} | ${t("pageTitle")}`;
        document.querySelector(".site-footer span").textContent =
            `${currentRestaurant.name} · ${t("pageTitle")}`;
        document.querySelector(".site-footer span:last-child").textContent = t("footerTagline");
        document.querySelector("#restaurant-seating").textContent =
            `${t("seating")} ${currentRestaurant.tableMaxGuests}. ${currentRestaurant.vipRoomCount} ${t(currentRestaurant.vipRoomCount === 1 ? "vipRoomUnit" : "vipRoomUnits")} ${t("vipGroupsOf")} ${currentRestaurant.vipMinGuests}–${currentRestaurant.vipMaxGuests}.`;
        document.querySelector("#reservation-frequency").textContent =
            `${t("every")} ${currentRestaurant.reservationIntervalMinutes} ${t("minutes")}`;
        const spaceDescriptions = document.querySelectorAll(".space-options .space-option-help");
        spaceDescriptions[0].textContent =
            `${t("tableHelp")} 1–${currentRestaurant.tableMaxGuests} ${t("guestsRange")}`;
        spaceDescriptions[1].textContent =
            `${t("vipHelp")} ${currentRestaurant.vipMinGuests}–${currentRestaurant.vipMaxGuests} ${t("guestsRange")}`;
    }
    const connectionStatusIsOffline = document.querySelector("#connection-status").classList.contains("is-offline");
    setConnectionStatus(
        connectionStatusIsOffline ? "offline" : "connected",
        t(connectionStatusIsOffline ? "offline" : "connected"),
    );
    document.querySelector("#guest-greeting").textContent = currentUser
        ? currentUser.isAdmin ? t("restaurantTeam") : `${t("greeting")}, ${currentUser.name}`
        : t("guestMode");
    document.querySelectorAll(".language-select").forEach((select) => {
        select.value = currentLanguage;
        select.setAttribute("aria-label", t("language"));
    });
    document.querySelectorAll(".restaurant-control select").forEach((select) => {
        select.setAttribute("aria-label", t("restaurant"));
    });

    const text = (selector, value) => {
        const element = document.querySelector(selector);
        if (element) element.textContent = t(value);
    };
    text("#login-title", accountMode === "register" ? "createAccountTitle" : "welcomeBack");
    text("#account-intro", accountMode === "register" ? "createAccountPrompt" : "signInPrompt");
    text("#account-mode-toggle", accountMode === "register" ? "switchToSignIn" : "createAccount");
    text("#continue-as-guest", "continueGuest");
    text(".optional-account-heading .eyebrow", "optionalAccount");
    text(".optional-account-actions .private-note span:last-child", "optionalAccountNote");
    text("#account-button", "signInCreate");
    text("#logout-button", "signOut");
    const loginEmailLabel = document.querySelector('label[for="login-email"]');
    const loginPasswordLabel = document.querySelector('label[for="login-password"]');
    if (loginEmailLabel) loginEmailLabel.textContent = t("emailAddress");
    if (loginPasswordLabel) loginPasswordLabel.textContent = t("password");
    const accountNameLabel = document.querySelector('label[for="account-name"]');
    if (accountNameLabel) accountNameLabel.textContent = t("yourName");
    document.querySelector("#login-email").placeholder = t("emailPlaceholder");
    document.querySelector("#login-password").placeholder = t("passwordPlaceholder");
    document.querySelector("#special-message").placeholder = currentLanguage === "fr"
        ? "Exemple : C’est l’anniversaire surprise d’Amara. Pourriez-vous apporter le gâteau après le dîner et passer sa chanson préférée ?"
        : "For example: It’s a surprise birthday for Amara. Could you bring the cake after dinner and play her favourite song?";
    document.querySelector("#delivery-address").placeholder = currentLanguage === "fr"
        ? "Rue, quartier et indications utiles"
        : "Street, area, and helpful directions";
    text(".welcome-copy .eyebrow", "yourTableWaiting");
    text("#welcome-title", "memorableEvening");
    text(".welcome-copy > p:not(.eyebrow)", "welcomeDescription");
    text(".welcome-copy .button-light", "makeReservation");
    text(".food-story-heading .eyebrow", "foodStoryEyebrow");
    text("#food-story-title", "foodStoryTitle");
    text(".food-story-heading > p:last-child", "foodStoryDescription");
    text(".food-card:first-child .food-card-copy span", "kitchen");
    text(".food-card:first-child h3", "savory");
    text(".food-card:last-child .food-card-copy span", "bar");
    text(".food-card:last-child h3", "brightDrink");
    text("#booking-title", "chooseExperience");
    text("#booking-intro", isDineIn() ? "dineInHelp" : "orderFoodHelp");
    text(".content-heading .eyebrow", "planVisit");
    text(".content-heading h2", "bookingTitle");
    text(".content-heading .small-note", "menuPriceNote");
    text(".service-options legend", "chooseExperience");
    const serviceTitles = document.querySelectorAll(".service-option .space-option-title");
    if (serviceTitles.length === 2) {
        serviceTitles[0].textContent = t("dineIn");
        serviceTitles[1].textContent = t("orderFood");
    }
    const serviceHelp = document.querySelectorAll(".service-option .space-option-help");
    if (serviceHelp.length === 2) {
        serviceHelp[0].textContent = t("dineInHelp");
        serviceHelp[1].textContent = t("orderFoodHelp");
    }
    const labels = {
        "#guest-name": "yourName",
        "#guest-phone": "phone",
        "#guest-email": "email",
        "#booking-date": "date",
        "#booking-time": "time",
        "#guest-count": "guests",
        "#fulfillment": "fulfillment",
        "#delivery-address": "address",
        "#occasion": "occasion",
        "#special-message": "messageLabel",
        "#lookup-reference": "reference",
        "#lookup-contact": "phoneOrEmail",
    };
    for (const [selector, key] of Object.entries(labels)) {
        const label = document.querySelector(`label[for="${selector.slice(1)}"]`);
        if (label) {
            const optional = label.querySelector(".optional");
            label.textContent = t(key);
            if (optional) {
                optional.textContent = t("optional");
                label.append(" ", optional);
            }
        }
        document.querySelectorAll("#booking-time option, #admin-time option").forEach((option) => {
            option.textContent = formatTime(option.value);
        });
    }
    const occasionLabels = { Other: "justBecause", Birthday: "birthday", Anniversary: "anniversary", "Business dinner": "businessDinner", Party: "party" };
    document.querySelectorAll("#occasion option").forEach((option) => {
        option.textContent = t(occasionLabels[option.value]);
    });
    const fulfillmentLabels = { pickup: "pickup", delivery: "delivery" };
    document.querySelectorAll("#fulfillment option").forEach((option) => {
        option.textContent = t(fulfillmentLabels[option.value]);
    });
    const groupLegends = document.querySelectorAll("#booking-form legend");
    if (groupLegends.length >= 4) {
        groupLegends[0].textContent = currentLanguage === "fr" ? "Comment souhaitez-vous manger ?" : "How would you like to eat?";
        groupLegends[1].textContent = t("chooseSpace");
        groupLegends[2].textContent = t("menu");
        if (!document.querySelector("#celebration-fields").hidden) groupLegends[3].textContent = t("birthdaySpecial");
    }
    const spaceTitles = document.querySelectorAll(".space-options .space-option-title");
    if (spaceTitles.length === 2) {
        spaceTitles[0].textContent = t("diningTable");
        spaceTitles[1].textContent = t("vipRoom");
    }
    const itemLabels = {
        "Birthday cake": "cake",
        "Play a chosen song": "song",
        "Table decorations": "decorations",
        Flowers: "flowers",
    };
    document.querySelectorAll('input[name="celebrationRequests"]').forEach((input) => {
        const span = input.parentElement.querySelector("span");
        if (span) span.textContent = t(itemLabels[input.value]);
    });
    text("#contact-hint", "contactHint");
    text("#menu-instructions", isDineIn() ? "menuDineIn" : "menuOrder");
    text(".menu-fieldset .field-group legend", "menu");
    const totalLabel = document.querySelector(".menu-total > span");
    if (totalLabel) {
        totalLabel.innerHTML = `${t("estimatedTotal")} <span class="optional">${t("noPayment")}</span>`;
    }
    text(".celebration-fieldset legend", "birthdaySpecial");
    text(".celebration-fieldset .card-intro", "birthdayHelp");
    text("#booking-submit", isDineIn() ? "requestTable" : "requestOrder");
    text(".fine-print", "bookingNotice");
    text(".info-card .eyebrow", "noteHouse");
    text(".info-card h3", "roomMoments");
    text(".hours-row:first-of-type span", "dinnerHours");
    text(".hours-row:last-of-type span", "reservationSlots");
    text(".policy-card h3", "celebrating");
    text(".policy-card p", "birthdayOptions");
    text(".reservations-section .eyebrow", "yourPlans");
    text("#reservations-title", "myRequests");
    text("#refresh-reservations", "refresh");
    text(".request-lookup > p:first-child", "lookupHelp");
    text("#lookup-form button[type=submit]", "findRequest");
    text("#admin-title", "adminTitle");
    text("#admin-section .eyebrow", "restaurantStaff");
    text("#admin-section label[for=admin-date]", "viewDate");
    text("#admin-section label[for=admin-time]", "viewTime");
    text("#refresh-admin", "refresh");
    text(".site-footer span:last-child", "footerTagline");
    text("#restaurant-settings-form h3", "restaurantSettings");
    text("#create-restaurant-form h3", "addRestaurant");
    text("#reservation-list .empty-state", currentUser ? "noRequestsYet" : "noRequests");
    const menuLoading = document.querySelector("#menu-items .empty-state");
    if (menuLoading) menuLoading.textContent = t("menuLoading");
    document.querySelectorAll("[data-i18n]").forEach((element) => {
        element.textContent = t(element.dataset.i18n);
    });
    const showPassword = document.querySelector("#toggle-password");
    if (showPassword) {
        showPassword.textContent = passwordInput.type === "password" ? t("showPassword") : t("hidePassword");
    }
    document.querySelectorAll(".menu-item").forEach((article) => {
        const id = article.dataset.menuId;
        const menuTranslation = translations[currentLanguage];
        const name = article.querySelector("h4");
        const description = article.querySelector(".menu-item-details p");
        if (name && menuTranslation.menuNames[id]) name.textContent = menuTranslation.menuNames[id];
        if (description && menuTranslation.menuDescriptions[id]) description.textContent = menuTranslation.menuDescriptions[id];
        const addLabel = article.querySelector(".menu-item-check span");
        const quantityLabel = article.querySelector(".quantity-label");
        if (addLabel) addLabel.textContent = t("add");
        if (quantityLabel) quantityLabel.textContent = t("quantity");
    });
    updateServiceFields();
    updateAccountMode();
}

class ApiError extends Error {
    constructor(message, status) {
        super(message);
        this.status = status;
    }
}

async function apiRequest(url, options) {
    const requestUrl = new URL(url, window.location.href);
    if (requestUrl.pathname.startsWith("/api/") && selectedRestaurant) {
        requestUrl.searchParams.set("restaurant", selectedRestaurant);
    }
    const requestOptions = {
        credentials: "same-origin",
        ...options,
        headers: {
            ...(options && options.body ? { "Content-Type": "application/json" } : {}),
            ...(options && options.headers ? options.headers : {}),
        },
    };
    const response = await fetch(requestUrl.toString(), requestOptions);

    if (response.status === 204) {
        return null;
    }

    const result = await response.json();
    if (!response.ok) {
        throw new ApiError(result.error || "The request could not be completed.", response.status);
    }

    return result;
}

function showMessage(element, message, isSuccess) {
    element.textContent = localizedError(message);
    element.classList.toggle("success", Boolean(isSuccess));
}

function setConnectionStatus(state, label) {
    connectionStatus.dataset.state = state;
    connectionStatus.classList.toggle("is-connected", state === "connected");
    connectionStatus.classList.toggle("is-offline", state === "offline");
    connectionStatus.lastChild.textContent = ` ${label}`;
}

function setBookingDateMinimum() {
    const today = new Date();
    const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 10);
    bookingDateInput.min = localDate;
    if (!bookingDateInput.value) {
        bookingDateInput.value = localDate;
    }
}

function updateGuestLimit() {
    const selectedType = document.querySelector('input[name="type"]:checked').value;
    const isVip = selectedType === "vip-room";

    guestCountInput.min = isVip ? String(restaurantSettings.vipMinGuests) : "1";
    guestCountInput.max = isVip
        ? String(restaurantSettings.vipMaxGuests)
        : String(restaurantSettings.tableMaxGuests);
    guestCountInput.value = isVip
        ? String(restaurantSettings.vipMinGuests)
        : String(Math.min(2, restaurantSettings.tableMaxGuests));
    guestCountInput.setCustomValidity("");
}

function isDineIn() {
    return document.querySelector('input[name="service"]:checked').value === "dine-in";
}

function updateServiceFields() {
    const dineIn = isDineIn();
    const delivery = fulfillmentInput.value === "delivery";

    document.querySelector("#dine-in-fields").hidden = !dineIn;
    const fulfillmentOptions = document.querySelector("#fulfillment-options");
    fulfillmentOptions.hidden = dineIn;
    fulfillmentOptions.classList.toggle("single-field", !delivery);
    document.querySelector("#guest-count-field").hidden = !dineIn;
    document.querySelector("#date-time-row").classList.toggle("field-row-three", dineIn);
    document.querySelector("#delivery-address-field").hidden = dineIn || !delivery;
    guestCountInput.required = dineIn;
    reservationTypeInputs.forEach((input) => {
        input.disabled = !dineIn;
    });
    deliveryAddressInput.required = !dineIn && delivery;
    document.querySelector("#booking-intro").textContent = dineIn
        ? t("dineInHelp")
        : t("orderFoodHelp");
    document.querySelector("#menu-instructions").textContent = dineIn
        ? t("menuDineIn")
        : t("menuOrder");
    bookingSubmit.innerHTML = `${t(dineIn ? "requestTable" : "requestOrder")} <span aria-hidden="true">→</span>`;
}

function updateContactValidity() {
    const phone = document.querySelector("#guest-phone");
    const email = document.querySelector("#guest-email");
    const hasContact = Boolean(phone.value.trim() || email.value.trim());
    const message = hasContact ? "" : t("contactRequired");
    phone.setCustomValidity(message);
    email.setCustomValidity(message);
}

function updateCelebrationFields() {
    const showCelebrationOptions = occasionInput.value === "Birthday";
    const celebrationFields = document.querySelector("#celebration-fields");
    celebrationFields.hidden = !showCelebrationOptions;

    if (!showCelebrationOptions) {
        celebrationFields.querySelectorAll('input[name="celebrationRequests"]')
            .forEach((input) => {
                input.checked = false;
            });
    }
}

function formatTime(time) {
    const [hourText, minute] = time.split(":");
    const hour = Number(hourText);
    const suffix = hour >= 12 ? "PM" : "AM";
    const displayHour = hour % 12 || 12;
    return currentLanguage === "fr"
        ? `${String(hour).padStart(2, "0")}:${minute}`
        : `${displayHour}:${minute} ${suffix}`;
}

function formatMoney(amount, currency = "XAF") {
    return `${new Intl.NumberFormat("fr-FR").format(amount)} ${currency}`;
}

function selectedMenuItems() {
    return Array.from(menuContainer.querySelectorAll(".menu-item-choice:checked")).map((checkbox) => {
        const quantityInput = document.getElementById(`quantity-${checkbox.value}`);
        return {
            id: checkbox.value,
            quantity: Number(quantityInput.value),
        };
    });
}

function updateMenuTotal() {
    let total = 0;
    for (const checkbox of menuContainer.querySelectorAll(".menu-item-choice:checked")) {
        const quantityInput = document.getElementById(`quantity-${checkbox.value}`);
        total += Number(quantityInput.dataset.menuPrice) * Number(quantityInput.value || 0);
    }
    menuTotal.textContent = formatMoney(total, menuCurrency);
}

function renderMenu(items, currency) {
    menuCurrency = currency;
    menuContainer.replaceChildren();
    for (const item of items) {
        const article = document.createElement("article");
        article.className = "menu-item";
        article.dataset.menuId = item.id;

        const image = document.createElement("img");
        image.className = "menu-item-image";
        image.src = item.image;
        image.alt = "";
        image.loading = "lazy";

        const details = document.createElement("div");
        details.className = "menu-item-details";
        const title = document.createElement("h4");
        title.textContent = item.name;
        const description = document.createElement("p");
        description.textContent = item.description;
        const price = document.createElement("strong");
        price.textContent = formatMoney(item.price, currency);
        details.append(title, description, price);

        const controls = document.createElement("div");
        controls.className = "menu-item-controls";
        const choiceLabel = document.createElement("label");
        choiceLabel.className = "menu-item-check";
        const checkbox = document.createElement("input");
        checkbox.className = "menu-item-choice";
        checkbox.type = "checkbox";
        checkbox.value = item.id;
        const chooseText = document.createElement("span");
        chooseText.textContent = "Add";
        choiceLabel.append(checkbox, chooseText);

        const quantityLabel = document.createElement("label");
        quantityLabel.className = "quantity-label";
        quantityLabel.htmlFor = `quantity-${item.id}`;
        quantityLabel.textContent = "Qty";
        const quantity = document.createElement("input");
        quantity.id = `quantity-${item.id}`;
        quantity.className = "menu-quantity";
        quantity.type = "number";
        quantity.min = "1";
        quantity.max = "20";
        quantity.value = "1";
        quantity.inputMode = "numeric";
        quantity.dataset.menuPrice = String(item.price);
        quantity.disabled = true;
        quantity.addEventListener("input", updateMenuTotal);
        checkbox.addEventListener("change", () => {
            quantity.disabled = !checkbox.checked;
            updateMenuTotal();
        });
        controls.append(choiceLabel, quantityLabel, quantity);

        article.append(image, details, controls);
        menuContainer.append(article);
    }
    menuTotal.textContent = formatMoney(0, currency);
}

function resetMenuQuantities() {
    for (const checkbox of menuContainer.querySelectorAll(".menu-item-choice")) {
        checkbox.checked = false;
        const quantity = document.getElementById(`quantity-${checkbox.value}`);
        quantity.value = "1";
        quantity.disabled = true;
    }
}

async function loadMenu() {
    try {
        const result = await apiRequest("/api/menu");
        renderMenu(result.items, result.currency);
    } catch (error) {
        menuContainer.replaceChildren();
        const message = document.createElement("p");
        message.className = "empty-state";
        message.textContent = `${t("bookingFailed")}: ${localizedError(error.message)}`;
        menuContainer.append(message);
        if (error.status === 401) {
            showLogin("Your session ended. Please sign in again.");
        }
    }
}

function showLogin(message) {
    loginScreen.hidden = false;
    accountButton.setAttribute("aria-expanded", "true");
    document.querySelector("#login-email").focus();
    if (message) {
        showMessage(loginMessage, message, false);
    }
}

async function loadRestaurant() {
    const restaurant = await apiRequest("/api/restaurant");
    currentRestaurant = restaurant;
    restaurantSettings = restaurant;
    document.querySelector("#restaurant-select").value = restaurant.slug;
    document.querySelector("#restaurant-select").hidden = false;
    const initial = Array.from(restaurant.name.trim())[0]?.toLocaleUpperCase() || "R";
    document.querySelectorAll(".brand span:last-child").forEach((element) => {
        element.textContent = restaurant.name;
    });
    document.querySelectorAll(".brand-mark").forEach((element) => {
        element.textContent = initial;
    });
    document.querySelectorAll(".brand").forEach((element) => {
        element.setAttribute("aria-label", restaurant.name);
    });
    document.title = `${restaurant.name} | ${t("pageTitle")}`;
    document.querySelector(".site-footer span").textContent = `${restaurant.name} · ${t("pageTitle")}`;
    document.querySelector("#restaurant-seating").textContent =
        `${t("seating")} ${restaurant.tableMaxGuests}. ${restaurant.vipRoomCount} ${t(restaurant.vipRoomCount === 1 ? "vipRoomUnit" : "vipRoomUnits")} ${t("vipGroupsOf")} ${restaurant.vipMinGuests}–${restaurant.vipMaxGuests}.`;
    document.querySelector("#restaurant-hours").textContent =
        `${formatTime(restaurant.openingTime)} – ${formatTime(restaurant.closingTime)}`;
    document.querySelector("#reservation-frequency").textContent =
        `${t("every")} ${restaurant.reservationIntervalMinutes} ${t("minutes")}`;
    const spaceDescriptions = document.querySelectorAll(".space-options .space-option-help");
    spaceDescriptions[0].textContent = `${t("tableHelp")} 1–${restaurant.tableMaxGuests} ${t("guestsRange")}`;
    spaceDescriptions[1].textContent =
        `${t("vipHelp")} ${restaurant.vipMinGuests}–${restaurant.vipMaxGuests} ${t("guestsRange")}`;
    const timeSelect = document.querySelector("#booking-time");
    const selectedTime = timeSelect.value;
    timeSelect.replaceChildren();
    for (const time of restaurant.timeSlots) {
        const option = document.createElement("option");
        option.value = time;
        option.textContent = formatTime(time);
        timeSelect.append(option);
    }
    const adminTimeSelect = document.querySelector("#admin-time");
    const selectedAdminTime = adminTimeSelect.value || selectedTime;
    adminTimeSelect.replaceChildren();
    for (const time of restaurant.timeSlots) {
        const option = document.createElement("option");
        option.value = time;
        option.textContent = formatTime(time);
        adminTimeSelect.append(option);
    }
    adminTimeSelect.value = restaurant.timeSlots.includes(selectedAdminTime)
        ? selectedAdminTime
        : restaurant.timeSlots[0];
    if (restaurant.timeSlots.includes(selectedTime)) {
        timeSelect.value = selectedTime;
    }
    updateGuestLimit();
    fillRestaurantSettings(restaurant);
}

function fillRestaurantSettings(restaurant) {
    const values = {
        "setting-name": restaurant.name,
        "setting-currency": restaurant.currency,
        "setting-open": restaurant.openingTime,
        "setting-close": restaurant.closingTime,
        "setting-interval": restaurant.reservationIntervalMinutes,
        "setting-tables": restaurant.tableCount,
        "setting-table-guests": restaurant.tableMaxGuests,
        "setting-vip-rooms": restaurant.vipRoomCount,
        "setting-vip-min": restaurant.vipMinGuests,
        "setting-vip-max": restaurant.vipMaxGuests,
    };
    for (const [id, value] of Object.entries(values)) {
        document.getElementById(id).value = String(value);
    }
}

async function loadRestaurantDirectory() {
    let result;
    try {
        result = await apiRequest("/api/restaurants");
    } catch (error) {
        if (error.status !== 404 || !selectedRestaurant) throw error;
        selectedRestaurant = "";
        localStorage.removeItem("restaurant-slug");
        result = await apiRequest("/api/restaurants");
    }
    if (!selectedRestaurant || !result.restaurants.some((restaurant) => restaurant.slug === selectedRestaurant)) {
        selectedRestaurant = result.defaultSlug;
        localStorage.setItem("restaurant-slug", selectedRestaurant);
    }

    const select = document.querySelector("#restaurant-select");
    select.replaceChildren();
    for (const restaurant of result.restaurants) {
        const option = document.createElement("option");
        option.value = restaurant.slug;
        option.textContent = restaurant.name;
        select.append(option);
    }
    select.value = selectedRestaurant;
}

async function showApp(user) {
    currentUser = user;
    loginScreen.hidden = true;
    accountButton.setAttribute("aria-expanded", "false");
    appScreen.hidden = false;
    document.querySelector("#guest-greeting").textContent = user
        ? user.isAdmin ? t("restaurantTeam") : `${t("greeting")}, ${user.name}`
        : t("guestMode");
    accountButton.hidden = Boolean(user);
    logoutButton.hidden = !user;
    refreshButton.hidden = !user;
    document.querySelector("#admin-section").hidden = !user || !user.isAdmin;
    document.querySelector("#restaurant-settings-form").hidden = !user || !user.isAdmin;
    document.querySelector("#create-restaurant-form").hidden = !user || !user.isPlatformAdmin;
    lookupForm.hidden = false;
    setConnectionStatus("connected", t("connected"));
    try {
        await loadRestaurant();
    } catch (error) {
        setConnectionStatus("offline", t("serviceUnavailable"));
        showMessage(bookingMessage, `Restaurant settings could not be loaded: ${error.message}`, false);
    }
    await Promise.all([loadMenu(), loadReservations()]);
    applyLanguage(currentLanguage);
    if (user && user.isAdmin) {
        await loadAdminReservations();
    }
}

function updateAccountMode() {
    const registering = accountMode === "register";
    accountNameField.hidden = !registering;
    accountNameInput.required = registering;
    passwordInput.minLength = registering ? 12 : 1;
    passwordInput.autocomplete = registering ? "new-password" : "current-password";
    loginTitle.textContent = t(registering ? "createAccountTitle" : "welcomeBack");
    accountIntro.textContent = t(registering ? "createAccountPrompt" : "signInPrompt");
    loginSubmit.innerHTML = registering
        ? `${t("createAccount")} <span aria-hidden="true">→</span>`
        : `${t("signIn")} <span aria-hidden="true">→</span>`;
    accountModeToggle.textContent = t(registering ? "switchToSignIn" : "createAccount");
}

function createRequestCard(request, kind, guestContact) {
    const isOrder = kind === "order";
    const card = document.createElement("article");
    card.className = "reservation-card";

    const main = document.createElement("div");
    main.className = "reservation-main";
    const dateBadge = document.createElement("div");
    dateBadge.className = "reservation-date";
    const parsedDate = new Date(`${request.date}T12:00:00`);
    const month = document.createElement("span");
    month.textContent = parsedDate.toLocaleDateString(currentLanguage, { month: "short" });
    const day = document.createElement("strong");
    day.textContent = parsedDate.toLocaleDateString(currentLanguage, { day: "2-digit" });
    dateBadge.append(month, day);

    const details = document.createElement("div");
    details.className = "reservation-details";
    const title = document.createElement("h3");
    title.textContent = isOrder
        ? `${t(request.fulfillment === "delivery" ? "delivery" : "pickup")} · ${t("orderFood")}`
        : request.type === "vip-room" ? t("vipRoom") : t("diningTable");
    const summary = document.createElement("p");
    summary.textContent = isOrder
        ? `${formatTime(request.time)} · ${request.items.length} ${t("menuTotal")}${request.items.length === 1 ? "" : currentLanguage === "fr" ? "s" : "s"} · ${formatMoney(request.total, request.currency)}`
        : `${formatTime(request.time)} · ${request.guests} ${t("guests").toLowerCase()} · ${t(occasionTranslationKey(request.occasion))}`;
    const guest = document.createElement("p");
    guest.textContent = request.guestName;
    details.append(title, summary, guest);
    if (request.reference) {
        const reference = document.createElement("p");
        reference.textContent = `${t("referenceLabel")}: ${request.reference}`;
        details.append(reference);
    }

    if (isOrder && request.fulfillment === "delivery" && request.deliveryAddress) {
        const address = document.createElement("p");
        address.textContent = `${t("deliveryTo")}: ${request.deliveryAddress}`;
        details.append(address);
    }

    if (request.foodOrder && request.foodOrder.items.length > 0) {
        const preorder = document.createElement("p");
        preorder.textContent = `${t("foodPreorder")}: ${request.foodOrder.items.map((item) => `${item.quantity} × ${translatedMenuName(item)}`).join(", ")} · ${formatMoney(request.foodOrder.total, request.foodOrder.currency)}`;
        details.append(preorder);
    }

    if (isOrder && request.items.length > 0) {
        const items = document.createElement("p");
        items.textContent = request.items.map((item) => `${item.quantity} × ${translatedMenuName(item)}`).join(", ");
        details.append(items);
    }

    if (request.celebrationRequests && request.celebrationRequests.length > 0) {
        const celebration = document.createElement("p");
        celebration.textContent = `${t("specialRequests")}: ${request.celebrationRequests.map((item) => t(celebrationTranslationKey(item))).join(", ")}`;
        details.append(celebration);
    }

    if (request.specialMessage) {
        const message = document.createElement("p");
        message.textContent = `${t("message")}: ${request.specialMessage}`;
        details.append(message);
    }
    main.append(dateBadge, details);

    const side = document.createElement("div");
    side.className = "reservation-side";
    const status = document.createElement("span");
    status.className = "reservation-status";
    status.textContent = t(request.status);
    side.append(status);

    if (request.status !== "pending") {
        card.append(main, side);
        return card;
    }

    const cancelButton = document.createElement("button");
    cancelButton.className = "cancel-button";
    cancelButton.type = "button";
    cancelButton.textContent = t("cancelRequest");
    cancelButton.addEventListener("click", async () => {
        if (!window.confirm(t(isOrder ? "cancelConfirmOrder" : "cancelConfirmReservation"))) {
            return;
        }

        cancelButton.disabled = true;
        try {
            if (!guestContact) {
                const endpoint = isOrder ? "orders" : "reservations";
                await apiRequest(`/api/${endpoint}/${encodeURIComponent(request.id)}`, {
                    method: "DELETE",
                });
                await loadReservations();
            } else {
                await apiRequest("/api/requests/cancel", {
                    method: "POST",
                    body: JSON.stringify({ ...guestContact, reference: request.reference }),
                });
                card.remove();
                showMessage(lookupMessage, t("requestCancelled"), true);
            }
        } catch (error) {
            window.alert(localizedError(error.message));
            cancelButton.disabled = false;
        }
    });
    side.append(cancelButton);
    card.append(main, side);
    return card;
}

async function loadReservations() {
    reservationList.replaceChildren();
    if (!currentUser) {
        const guestMessage = document.createElement("p");
        guestMessage.className = "empty-state";
        guestMessage.textContent = t("noRequests");
        reservationList.append(guestMessage);
        return;
    }

    try {
        const [reservationResult, orderResult] = await Promise.all([
            apiRequest("/api/reservations"),
            apiRequest("/api/orders"),
        ]);
        const requests = [
            ...reservationResult.reservations.map((request) => ({ ...request, kind: "reservation" })),
            ...orderResult.orders.map((request) => ({ ...request, kind: "order" })),
        ].sort((first, second) => `${first.date} ${first.time}`.localeCompare(`${second.date} ${second.time}`));

        if (requests.length === 0) {
            const empty = document.createElement("p");
            empty.className = "empty-state";
            empty.textContent = t("noRequestsYet");
            reservationList.append(empty);
            return;
        }

        for (const request of requests) {
            reservationList.append(createRequestCard(request, request.kind));
        }
    } catch (error) {
        const message = document.createElement("p");
        message.className = "empty-state";
        message.textContent = localizedError(error.message);
        reservationList.append(message);
        if (error.status === 401) {
            showLogin("Your session ended. Please sign in again.");
        }
    }
}

function renderAdminReservation(reservation) {
    const card = document.createElement("article");
    card.className = "reservation-card";
    const details = document.createElement("div");
    details.className = "reservation-details";
    const title = document.createElement("h3");
    title.textContent = `${reservation.type === "vip-room" ? t("vipRoom") : t("diningTable")} · ${reservation.date} · ${formatTime(reservation.time)}`;
    const customer = document.createElement("p");
    customer.textContent = `${reservation.guestName} · ${reservation.guests} ${t("guests").toLowerCase()}`;
    const contact = document.createElement("p");
    contact.textContent = [reservation.phone, reservation.email].filter(Boolean).join(" · ") || "—";
    const reference = document.createElement("p");
    reference.textContent = `${t("reference")}: ${reservation.reference || "—"}`;
    const occasion = document.createElement("p");
    occasion.textContent = `${t("occasion")}: ${t(occasionTranslationKey(reservation.occasion))}`;
    details.append(title, customer, contact, reference, occasion);
    if (reservation.specialMessage) {
        const note = document.createElement("p");
        note.textContent = `${t("messageLabel")}: ${reservation.specialMessage}`;
        details.append(note);
    }

    const side = document.createElement("div");
    side.className = "reservation-side";
    const status = document.createElement("span");
    status.className = "reservation-status";
    status.textContent = t(reservation.status);
    side.append(status);

    const actions = document.createElement("div");
    actions.className = "admin-request-actions";
    const addAction = (labelKey, statusValue) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = t(labelKey);
        button.addEventListener("click", async () => {
            button.disabled = true;
            try {
                await apiRequest(`/api/admin/reservations/${encodeURIComponent(reservation.id)}/status`, {
                    method: "PATCH",
                    body: JSON.stringify({ status: statusValue }),
                });
                await loadAdminReservations();
            } catch (error) {
                window.alert(localizedError(error.message));
                button.disabled = false;
            }
        });
        actions.append(button);
    };
    if (reservation.status === "pending") {
        addAction("accept", "accepted");
        addAction("reject", "rejected");
    }
    if (reservation.status === "pending" || reservation.status === "accepted") {
        addAction("cancelRequest", "cancelled");
    }
    side.append(actions);
    card.append(details, side);
    return card;
}

async function loadAdminReservations() {
    const list = document.querySelector("#admin-reservations");
    const dateInput = document.querySelector("#admin-date");
    const timeInput = document.querySelector("#admin-time");
    if (!dateInput.value) {
        dateInput.value = bookingDateInput.value;
    }
    list.replaceChildren();

    try {
        const result = await apiRequest(`/api/admin/reservations?date=${encodeURIComponent(dateInput.value)}&time=${encodeURIComponent(timeInput.value)}`);
        const availability = result.availability;
        const summary = document.querySelector("#availability-summary");
        summary.replaceChildren();
        for (const [label, resource] of [
            [t("tableAvailability"), availability.tables],
            [t("vipAvailability"), availability.vipRooms],
        ]) {
            const card = document.createElement("div");
            card.className = "availability-card";
            card.textContent = `${label} · ${availability.date} · ${formatTime(availability.time)}`;
            const count = document.createElement("strong");
            count.textContent = `${resource.available}/${resource.total} ${t("available")} · ${resource.occupied} ${t("reserved")}`;
            card.append(count);
            summary.append(card);
        }

        const records = result.reservations.filter((reservation) => reservation.date === dateInput.value);
        if (records.length === 0) {
            const empty = document.createElement("p");
            empty.className = "empty-state";
            empty.textContent = t("noReservations");
            list.append(empty);
            return;
        }
        records.forEach((reservation) => list.append(renderAdminReservation(reservation)));
    } catch (error) {
        const message = document.createElement("p");
        message.className = "empty-state";
        message.textContent = `${t("loadingError")}: ${localizedError(error.message)}`;
        list.append(message);
    }
}

lookupForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    lookupResult.replaceChildren();
    showMessage(lookupMessage, "", false);

    const formData = new FormData(lookupForm);
    const contactValue = String(formData.get("contact") || "").trim();
    const contact = contactValue.includes("@")
        ? { email: contactValue }
        : { phone: contactValue };

    try {
        const result = await apiRequest("/api/requests/lookup", {
            method: "POST",
            body: JSON.stringify({
                ...contact,
                reference: formData.get("reference"),
            }),
        });
        const isOrder = result.kind === "order";
        lookupResult.append(createRequestCard(
            isOrder ? result.order : result.reservation,
            result.kind,
            contact,
        ));
        showMessage(lookupMessage, t("requestFound"), true);
    } catch (error) {
        showMessage(lookupMessage, error.message, false);
    }
});

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    showMessage(loginMessage, "", false);
    loginSubmit.disabled = true;
    loginSubmit.textContent = t("signInPromptProgress");

    const formData = new FormData(loginForm);
    const registering = accountMode === "register";
    try {
        const result = await apiRequest(registering ? "/api/register" : "/api/login", {
            method: "POST",
            body: JSON.stringify({
                ...(registering ? { name: formData.get("name") } : {}),
                email: formData.get("email"),
                password: formData.get("password"),
            }),
        });
        loginForm.reset();
        accountMode = "login";
        updateAccountMode();
        await showApp(result.user);
    } catch (error) {
        showMessage(loginMessage, error.message, false);
    } finally {
        loginSubmit.disabled = false;
        updateAccountMode();
    }
});

accountModeToggle.addEventListener("click", () => {
    accountMode = accountMode === "login" ? "register" : "login";
    showMessage(loginMessage, "", false);
    updateAccountMode();
});

continueAsGuestButton.addEventListener("click", () => {
    accountMode = "login";
    updateAccountMode();
    showMessage(loginMessage, "", false);
    loginScreen.hidden = true;
    accountButton.setAttribute("aria-expanded", "false");
    accountButton.focus();
});

accountButton.addEventListener("click", () => {
    accountMode = "login";
    updateAccountMode();
    showLogin();
});

togglePasswordButton.addEventListener("click", () => {
    const showPassword = passwordInput.type === "password";
    passwordInput.type = showPassword ? "text" : "password";
    togglePasswordButton.textContent = t(showPassword ? "hidePassword" : "showPassword");
    togglePasswordButton.setAttribute("aria-pressed", String(showPassword));
});

reservationTypeInputs.forEach((input) => {
    input.addEventListener("change", updateGuestLimit);
});
["#guest-phone", "#guest-email"].forEach((selector) => {
    document.querySelector(selector).addEventListener("input", updateContactValidity);
});
serviceInputs.forEach((input) => {
    input.addEventListener("change", updateServiceFields);
});
fulfillmentInput.addEventListener("change", updateServiceFields);
occasionInput.addEventListener("change", updateCelebrationFields);

bookingForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    showMessage(bookingMessage, "", false);
    bookingSubmit.disabled = true;
    bookingSubmit.textContent = t("requestSaving");

    const formData = new FormData(bookingForm);
    const requestBody = {
        guestName: formData.get("guestName"),
        phone: formData.get("phone"),
        email: formData.get("email"),
        date: formData.get("date"),
        time: formData.get("time"),
        occasion: formData.get("occasion"),
        items: selectedMenuItems(),
        celebrationRequests: formData.getAll("celebrationRequests"),
        specialMessage: formData.get("specialMessage"),
    };
    const dineIn = isDineIn();
    if (dineIn) {
        requestBody.type = formData.get("type");
        requestBody.guests = Number(formData.get("guests"));
    } else {
        requestBody.fulfillment = formData.get("fulfillment");
        requestBody.deliveryAddress = formData.get("deliveryAddress");
    }

    try {
        const endpoint = dineIn ? "/api/reservations" : "/api/orders";
        const result = await apiRequest(endpoint, {
            method: "POST",
            body: JSON.stringify(requestBody),
        });
        const savedRequest = dineIn ? result.reservation : result.order;
        showMessage(
            bookingMessage,
            `${t("confirmationSaved")} ${savedRequest.date} ${currentLanguage === "fr" ? "à" : "at"} ${formatTime(savedRequest.time)}. ${t("referenceLabel")}: ${savedRequest.reference}. ${t("pendingAndReference")}`,
            true,
        );
        bookingForm.reset();
        resetMenuQuantities();
        setBookingDateMinimum();
        updateGuestLimit();
        updateServiceFields();
        updateCelebrationFields();
        updateMenuTotal();
        updateContactValidity();
        await loadReservations();
    } catch (error) {
        showMessage(bookingMessage, error.message, false);
    } finally {
        bookingSubmit.disabled = false;
        updateServiceFields();
    }
});

logoutButton.addEventListener("click", async () => {
    logoutButton.disabled = true;
    try {
        await apiRequest("/api/logout", { method: "POST" });
        await showApp(null);
    } catch (error) {
        setConnectionStatus("offline", t("offline"));
        window.alert(localizedError(error.message));
    } finally {
        logoutButton.disabled = false;
    }
});

refreshButton.addEventListener("click", loadReservations);
document.querySelector("#refresh-admin").addEventListener("click", loadAdminReservations);
document.querySelector("#admin-date").addEventListener("change", loadAdminReservations);
document.querySelector("#admin-time").addEventListener("change", loadAdminReservations);
document.querySelector("#restaurant-select").addEventListener("change", (event) => {
    selectedRestaurant = event.target.value;
    localStorage.setItem("restaurant-slug", selectedRestaurant);
    window.location.reload();
});
document.querySelectorAll(".language-select").forEach((select) => {
select.addEventListener("change", () => {
    applyLanguage(select.value);
    loadReservations();
    if (currentUser && currentUser.isAdmin) loadAdminReservations();
    if (document.querySelector("#lookup-reference").value && document.querySelector("#lookup-contact").value) {
        lookupForm.requestSubmit();
    }
});
});

document.querySelector("#restaurant-settings-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const body = Object.fromEntries(formData.entries());
    for (const key of [
        "reservationIntervalMinutes",
        "tableCount",
        "tableMaxGuests",
        "vipRoomCount",
        "vipMinGuests",
        "vipMaxGuests",
    ]) {
        body[key] = Number(body[key]);
    }

    try {
        const result = await apiRequest("/api/admin/restaurant", {
            method: "PATCH",
            body: JSON.stringify(body),
        });
        await loadRestaurant();
        await loadAdminReservations();
        showMessage(document.querySelector("#settings-message"), t("settingsSaved"), true);
    } catch (error) {
        showMessage(document.querySelector("#settings-message"), error.message, false);
    }
});

document.querySelector("#create-restaurant-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const body = Object.fromEntries(formData.entries());
    try {
        const result = await apiRequest("/api/admin/restaurants", {
            method: "POST",
            body: JSON.stringify(body),
        });
        selectedRestaurant = result.restaurant.slug;
        localStorage.setItem("restaurant-slug", selectedRestaurant);
        window.location.reload();
    } catch (error) {
        showMessage(document.querySelector("#create-restaurant-message"), error.message, false);
    }
});

window.addEventListener("online", () => setConnectionStatus("connected", t("connected")));
window.addEventListener("offline", () => setConnectionStatus("offline", t("offline")));

async function restoreSession() {
    setBookingDateMinimum();
    updateGuestLimit();
    updateServiceFields();
    updateCelebrationFields();
    updateContactValidity();
    applyLanguage(currentLanguage);
    const guestView = showApp(null);

    if (!navigator.onLine) {
        await guestView;
        setConnectionStatus("offline", t("offline"));
        return;
    }

    try {
        await loadRestaurantDirectory();
        const result = await apiRequest("/api/me");
        await guestView;
        if (result.user) {
            await showApp(result.user);
        }
    } catch (error) {
        await guestView;
        setConnectionStatus("offline", t("serviceUnavailable"));
    }
}

restoreSession();

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("/service-worker.js")
            .catch((error) => console.error("Could not register the app for offline use:", error));
    });
}
