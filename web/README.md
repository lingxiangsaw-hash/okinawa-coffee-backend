# Okinawa Coffee — Web App (installable PWA)

A real, installable web app — no App Store, no Xcode, no terminal required to
deploy it. Customers visit a link and can add it to their home screen like a
native app.

## What's real here

- Every screen — sign up, menu, cart, checkout, order tracking, rewards,
  profile — is wired to your real backend API (same one built in `../backend`).
- Real installability: has a web app manifest + service worker, so phones
  offer "Add to Home Screen" and it opens full-screen with its own icon.
- **Demo mode fallback:** if `config.js` isn't pointed at a real backend yet,
  the app still runs and shows a sample menu (clearly labeled "Demo mode") so
  you can see and click through it immediately — but signing up, ordering,
  and rewards need a real backend to actually work.
- **Payment isn't wired up** (per your earlier choice) — checkout completes as
  "pay at counter" / "pay on delivery".

## See it working right now (zero setup)

Just open `index.html` directly in a browser (double-click it, or drag it into
a browser tab). You'll see the real Okinawa Coffee menu and can click through
every screen in demo mode. To actually create an account or place a real
order, you'll need the backend running — see the next section.

## Deploy it for real — two steps

### Step 1: Point it at your backend

Open `config.js` in any text editor (even Notepad or TextEdit) and change one line:

```js
const API_BASE_URL = "https://your-backend-url-here";
```

Get this URL by deploying `../backend` first — see `../backend/README.md`
(Railway is the simplest option, and doesn't require much command-line work
either).

### Step 2: Put the files online

The easiest way, with **no terminal, no account required for a quick test**:

1. Go to **[app.netlify.com/drop](https://app.netlify.com/drop)** in your browser.
2. Drag this entire `web/` folder onto the page.
3. Netlify gives you a live URL in seconds (like `https://random-name-123.netlify.app`).
4. That's it — that URL is your real, live, installable app. Share it with anyone.

For a permanent setup (custom domain, easy re-deploys when you make changes),
create a free Netlify account and either keep using drag-and-drop, or connect
it to a GitHub repo for automatic deploys. [Vercel](https://vercel.com) and
[Cloudflare Pages](https://pages.dev) work the same way if you'd rather use those.

## How customers "install" it

Once it's live at a real URL:

- **iPhone (Safari):** open the link → tap the Share icon → "Add to Home Screen"
- **Android (Chrome):** open the link → a banner appears automatically with the
  same offer (the app also shows its own "Install" banner, powered by the same
  browser feature)

Either way, it lands on their home screen with your icon and opens full-screen,
with no browser address bar — indistinguishable from a native app to a
customer, without ever touching an app store.

## Before customers see it

1. Replace the placeholder icons in `icons/` (plain "OK" mark) with your real
   Okinawa Coffee panda logo, at the same file names/sizes.
2. Make sure `config.js` points at your **deployed** backend, not `localhost`
   — a link you send to a customer can't reach your own computer.
3. Consider a real domain (e.g. `order.okinawacoffee.com`) — Netlify/Vercel
   both support connecting one for a small yearly fee from a domain registrar.

## File overview

```
index.html          — page shell, loads styles/scripts, PWA meta tags
config.js            — the one line you edit: your backend's URL
styles.css           — all visual styling (brand colors, layout)
app.js               — the entire app: state, API calls, rendering, events
manifest.json        — tells phones how to install this as an app
service-worker.js    — enables installability + basic offline app shell
icons/               — app icons (replace with your real logo)
```

No build step, no `npm install`, no bundler — these are the exact files that
get served to a browser. Edit any of them directly and re-deploy (drag the
folder onto Netlify Drop again) to update the live app.
