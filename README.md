# Ridewave

A React ride-booking practice project inspired by bike-taxi apps, with an original interface and sample locations around Visakhapatnam. All rides, fares, and distances are simulated. Trips are saved in this browser using localStorage.

## Run locally

Extract the ZIP, then open the extracted ridewave-react folder in VS Code. In its terminal, make sure you can see package.json with `dir` (PowerShell) or `ls` (macOS/Linux). Use Node.js 22 LTS or newer.

```sh
npm install
npm run dev
```

Open the URL printed by Vite. Use `npm run build` for a production build and `npm test` to test the fare calculation.

## Source files

- `src/main.jsx` mounts React, and `src/App.jsx` switches between the two pages using URL hashes.
- `src/pages/BookingPage.jsx` manages your pickup, drop-off, vehicle selection, and fare estimates.
- `src/pages/RidesPage.jsx` lists your rides and displays actions for the active ride.
- `src/components/` contains the header, booking form, location selector, vehicle options, and route preview.
- `src/hooks/useTrips.js` manages booking, status changes, and persistence across both pages.
- `src/rides.js` contains sample data, fare calculations, and browser storage functions.
- `src/styles.css` handles layout and styling.

Try swapping the locations, comparing Bike, Auto, and Cab fares, booking a ride, and refreshing to check that your ride is still listed. Complete or cancel the demo ride to book another one.

## Demo accounts

Open Register to create a local account, then log in to book and view rides. Use sample credentials. Accounts and rides are stored in the browser. Login stays active in the tab across refreshes until logout or the end of the tab session.

`pages/LoginPage.jsx` and `pages/RegisterPage.jsx` use the shared `components/AuthForm.jsx`. `accounts.js` handles browser-only account storage and password checks. The demo uses Web Crypto on localhost or HTTPS. For deployment with real users, authentication and trip authorization require a backend.

Rides from the previous guest-only version have no account owner and do not appear in account history.
