# Restaurant reservations and food orders

A responsive restaurant reservation and food-order application built with HTML, CSS, browser JavaScript, Node.js, Express, and MongoDB. The interface starts in French and can be switched to English. Customers can book without an account; accounts are optional.

## Run it locally

1. Install Node.js and make sure MongoDB is running locally.
2. Install the project packages:

   ```powershell
   npm install
   ```

3. Copy `.env.example` to `.env`.
4. Set private values for `SESSION_SECRET`, `SEED_USER_EMAIL`, and `SEED_USER_PASSWORD`. Use a seed password of at least 12 characters. Keep `.env` on your computer; `.gitignore` excludes it.
5. Start the server:

   ```powershell
   npm run dev
   ```

6. Open `http://localhost:3000`.

The seed account is the private restaurant administrator. The server creates it at startup using the email and password in `.env`; do not share or commit those values. Customers can book as guests. Creating an account is optional and lets customers see their own requests together.

Customers stay on the guest booking page unless they choose **Account (optional)** in the header. The sign-in and create-account form opens on that page; **Continue as a guest** closes it without leaving guest mode.

To make a random session secret in PowerShell:

```powershell
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

## Customer requests

- Choose **Dine in** or **Order food**. Dine-in customers choose a dining table or private VIP room; orders can be for pickup or delivery.
- Enter a name and at least one contact method (phone or email). Email and SMS confirmations are not configured, so save the reference shown after submitting.
- Food is optional for dine-in. Food orders require at least one menu item. Displayed prices are estimates; the app does not take online payment.
- Selecting **Birthday** reveals optional celebration requests (cake, a chosen song, table decorations, and flowers) and a message field.
- Guests can retrieve a request with its reference plus the same contact detail used to book. A guest can cancel a pending request that way.
- Signed-in customers can view their account-linked requests and cancel pending ones. Accounts are also optional for guest bookings; signing up is for future self-service.

Requests start as `pending`. Restaurant administrators can review requests, accept or reject them, cancel pending/accepted reservations, and view availability for a selected date and time. Rejected reservations remain in the history and release their table or VIP-room time slot.

## Restaurant setup and administration

`RESTAURANT_*` values in `.env` seed the initial restaurant: its name, slug, currency, contact details, hours, slot interval, table count, and guest capacities. The administrator dashboard can update the selected restaurant's name, currency, hours, interval, and capacities. A platform administrator can add another restaurant; each API request and booking is scoped to the selected restaurant slug.

To rename a restaurant after setup, sign in with the administrator account, open **Restaurant settings**, change **Restaurant name**, and save. The page header, browser-tab title, footer, and logo initial update from that name. On a fresh setup, set `RESTAURANT_NAME` in `.env` before the first server start. Changing the display name does not change the restaurant's URL slug. The installed-app label and icon are separate files in `public/manifest.webmanifest` and `public/icons/`.

The current menu is starter content in `server.js`; there is no menu editor or delivery/payment integration. The seeded administrator account has platform-wide administrator access. Public customer registration does not create restaurant staff accounts, so staff onboarding and restaurant-specific roles still need to be designed before offering this as a hosted service.

This project is not ready for commercial production. Before using real customer data, implement restaurant-specific staff permissions, privacy/retention policies, operational monitoring, real email/SMS confirmations, backups, and deployment-specific security settings.

## MongoDB

For local development, `.env.example` uses:

```text
MONGODB_URI=mongodb://127.0.0.1:27017
MONGODB_DB_NAME=restaurant_reservations
```

For Atlas, put its connection string in your local `.env`. Create a database user and allow the network address of the computer running the app. Never place a database URI in `public/app.js` or commit it to source control.

The server checks MongoDB at startup. `/api/db-check` returns a status response when the database and selected restaurant are available.

## Main code files

- `public/index.html`: page structure and the reservation, order, account, lookup, and admin forms.
- `public/styles.css`: responsive layout and visual design.
- `public/app.js`: browser interactions, API calls, French/English strings, and dynamically rendered requests.
- `server.js`: Express routes, validation, account sessions, MongoDB reads/writes, restaurant configuration, and permissions.
- `public/service-worker.js`: caches the static app shell for installation; API operations still require a network connection.
- `.env.example`: names and examples for local configuration values.

## Verify the JavaScript

```powershell
node --check server.js
node --check public\app.js
```

## PWA and deployment notes

The app shell and selected restaurant photos are cached for installation. Booking, account, menu, lookup, and cancellation APIs are not cached; they need the server and MongoDB online. PWA installation works on `localhost` during development and on HTTPS after deployment.

For a cloud deployment, GitHub can store the source, Render can run Node.js, and Atlas can store MongoDB data. Never upload `.env` or `node_modules`. Configure secrets in the hosting provider's environment settings and restrict database network access. The production cookie is HTTP-only and secure.

## PDF learning guide

See [Restaurant Website Rebuild Guide.pdf](./Restaurant%20Website%20Rebuild%20Guide.pdf) for a beginner-friendly explanation of the architecture, main code, guest booking flow, admin features, configuration, and French/English language switching.
