# Okinawa Coffee — Web App + Mobile App + Backend

A full ordering app for Okinawa Coffee, built from your real menu (drinks,
sourdough sandwiches, pasta, soups, kids meals). Three parts:

- **`backend/`** — Node.js + Express + PostgreSQL API. Real auth, real database,
  real server-side pricing. Both clients below talk to this.
- **`web/`** — **Start here.** An installable web app (PWA) — no App Store, no
  Xcode, no terminal needed to deploy it. Customers visit a link and can add
  it to their home screen like a native app.
- **`mobile/`** — React Native (Expo) app for a true App Store / Play Store
  listing, if you want that later. More setup involved (see its README).

## Start here

1. Get the backend running first — see **`backend/README.md`**. You'll set up a
   database, seed it with your real menu, and get the API running (locally, then
   deployed to Railway when you're ready).
2. Then deploy the web app — see **`web/README.md`**. You can even open
   `web/index.html` directly in a browser right now with zero setup to click
   through it in demo mode before deploying anything.

## What's real vs. what's a placeholder

**Real:** database, auth, menu (your actual items and prices), order placement
with server-side price validation, order status tracking, loyalty points/stamps,
rewards redemption, both the web app and mobile app as real, working clients.

**Placeholder / next steps:**
- **Payment** — orders currently complete as "pay at counter" / "pay on delivery".
  The exact point to add a real gateway (Billplz, ToyyibPay, TnG, or Stripe) is
  marked clearly in `backend/src/routes/orders.routes.js` (`processPayment()`).
- **Order status progression** — advances automatically on a timer to simulate a
  kitchen, for demo purposes. In production you'd replace this with real updates
  from a POS system or a barista-facing admin screen.
- **App/web icons** — plain placeholder images. Swap in your real logo before
  publishing (see `web/README.md` and `mobile/README.md`).
- **SMS/email verification, password reset, admin dashboard for managing the
  menu/stores** — not built yet; happy to add any of these next.

## Your menu, as seeded

Pulled directly from the PDF you shared — 7 categories, 39 items total, prices
in MYR. See `backend/prisma/seed.js` if you need to edit anything (new items,
price changes, new stores) — it's a plain list, easy to hand-edit and re-run.
