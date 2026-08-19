# Okinawa Coffee — Mobile App

React Native (Expo) app for ordering ahead, tracking orders, and tracking rewards.
Talks to the `backend/` API in this same project.

## What's real here

- A real, complete React Native app — every screen is wired to the real backend API,
  not mock/local data (menu, auth, cart pricing preview, orders, loyalty all hit
  real HTTP endpoints).
- Real session handling: JWT stored securely on-device via AsyncStorage, restored
  on app relaunch.
- **Payment isn't wired up** (per your earlier choice) — checkout ends in
  "pay at counter" / "pay on delivery". See the backend README for where to add
  a real gateway later.
- App icon/splash are placeholder images (plain "OK" mark) — swap in your real
  Okinawa Coffee panda logo before publishing; see `assets/` and `app.json`.

## 1. Run it in Expo Go (fastest way to see it on your phone)

You'll need [Node.js 18+](https://nodejs.org) and the free **Expo Go** app
([iOS](https://apps.apple.com/app/expo-go/id982107779) / [Android](https://play.google.com/store/apps/details?id=host.exp.exponent)).

```bash
cd mobile
npm install

cp .env.example .env
# edit .env — set EXPO_PUBLIC_API_URL to your computer's LAN IP (see comments
# in that file), pointing at your locally-running backend from Part 1 of the
# backend README

npm start
```

This opens the Expo dev tools in your terminal/browser with a QR code. Scan it
with the Expo Go app (Camera app on iOS, Expo Go's scanner on Android) and the
app opens on your phone, live-reloading as you edit code. Your phone and
computer need to be on the **same Wi-Fi network**.

This is genuinely the real app running on your real phone — Expo Go is just a
shell that loads it. It's the fastest way to test, but it's not the same
`.apk`/`.ipa` file you'd submit to app stores — for that, see step 2.

## 2. Build a real installable app (App Store / Play Store binary)

This uses **EAS Build**, Expo's free-tier cloud build service — it compiles a real
`.ipa` (iOS) or `.apk`/`.aab` (Android) you can install directly on a device or
submit to the app stores, without needing a Mac or Android Studio.

```bash
npm install -g eas-cli
eas login          # free Expo account
eas build:configure

# Android — produces an installable .apk you can send to any Android phone
eas build --platform android --profile preview

# iOS — requires a paid Apple Developer account ($99/year) to install on a
# physical device or submit to the App Store
eas build --platform ios --profile preview
```

EAS builds in the cloud and gives you a download link (and a QR code) when done —
usually 10-20 minutes. The `preview` profile makes a build you can install directly;
switch to the `production` profile plus `eas submit` when you're ready to publish
to the App Store / Play Store.

Before your first real build:
1. Replace the placeholder files in `assets/` (icon, splash, adaptive-icon,
   favicon) with your real Okinawa Coffee branding.
2. Set `EXPO_PUBLIC_API_URL` in `.env` to your **deployed** backend URL (not
   your laptop's local IP) — a build installed on someone else's phone can't
   reach `localhost` or your home Wi-Fi.
3. Update `app.json`'s `ios.bundleIdentifier` / `android.package` to something
   you own (currently `com.okinawacoffee.app` as a placeholder).

## Project structure

```
mobile/
  App.js                     — entry point, providers, navigation root
  src/
    api/                     — one file per backend resource (auth, menu, orders, ...)
    context/                 — AuthContext (session), CartContext (in-progress order)
    navigation/               — RootNavigator (auth vs app), MainTabs (bottom tabs)
    screens/                  — one folder per feature
    components/                — shared UI (buttons, cards, stamp card, etc.)
    theme/                     — brand colors + fonts
    utils/pricing.js           — mirrors the backend's pricing rules for live preview
```

## Common issues

- **"Could not reach the Okinawa Coffee server"** — usually `EXPO_PUBLIC_API_URL`
  is wrong. If testing on a physical phone via Expo Go, it must be your
  computer's LAN IP (e.g. `http://192.168.1.23:4000`), not `localhost`.
- **Fonts look like the system default** — first launch downloads the Google
  Fonts; give it a few seconds, or check your network connection.
- **Blank screen after signup** — check the backend terminal for errors; the
  most common cause is `DATABASE_URL` not pointing at a running Postgres.
