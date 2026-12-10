# Brew & Co

Brew & Co is an educational coffee maker storefront inspired by Keurig's catalog. It was created to practice MVC, single-page navigation, Firebase Authentication, and a shopping cart. Product information is stored locally in JSON; cart selections are saved in the browser's local storage. This is a demonstration store and does not process orders or payments.

## Run locally

```sh
npm install
npm run dev
```

Open the URL printed by Vite (currently http://127.0.0.1:5173/). Run `npm run build` to generate the static site in `dist`.

## Firebase

The app uses the `class9-21` Firebase project's web app for email/password authentication. Enable Email/Password in Firebase Authentication and add the deployed hostname to Authentication > Settings > Authorized domains before using the deployed site. The Firebase web configuration identifies the project and is intended for use in browser code; it does not grant administrator access.

## Deployment

Live site: https://in-info-web4.luddy.indianapolis.iu.edu/~xkyser/coffeestore-final/
