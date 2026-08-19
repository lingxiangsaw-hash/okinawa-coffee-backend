# Okinawa Coffee — Backend API

Node.js + Express + PostgreSQL (via Prisma). Provides auth, menu, orders, and loyalty
endpoints for the Okinawa Coffee mobile app.

## What's real here

- Real database schema (Postgres via Prisma) — users, orders, menu, loyalty all persist.
- Real password hashing (bcrypt) and JWT-based auth.
- Real server-side pricing — prices are recalculated from the menu + customization
  on every order, never trusted from the client.
- **Payment is intentionally not wired up yet** (per your earlier choice). Orders are
  created with `paymentStatus: "pending"` and `paymentMethod: "pay_at_counter"`.
  See the `processPayment()` function in `src/routes/orders.routes.js` — that's the
  one place to plug in Billplz, ToyyibPay, TnG, or Stripe when you're ready.
- Order status (`PLACED → PREPARING → READY → COMPLETED`) auto-advances on a timer
  to simulate a kitchen for demo purposes. In production, replace
  `scheduleStatusProgression()` with real updates from a POS or barista-facing app.

## 1. Run it locally

You'll need [Node.js 18+](https://nodejs.org) and either Docker (for the easiest
Postgres setup) or your own local Postgres install.

```bash
cd backend
npm install

# Start a local Postgres in Docker (skip if you already have one)
docker compose up -d

# Copy env template and edit DATABASE_URL / JWT_SECRET if needed
cp .env.example .env

# Create the database tables
npm run migrate

# Load the real Okinawa Coffee menu, stores, and rewards
npm run seed

# Start the API with auto-reload
npm run dev
```

The API will be running at `http://localhost:4000`. Check it's alive:

```bash
curl http://localhost:4000/health
```

If you're running the mobile app in **Expo Go on a physical phone**, `localhost`
won't reach your laptop — use your computer's local network IP instead (e.g.
`http://192.168.1.23:4000`) in the mobile app's `.env`. Find it with `ipconfig`
(Windows) or `ifconfig`/`ipconfig getifaddr en0` (Mac).

## 2. Deploy it for real (Railway — simplest option)

[Railway](https://railway.app) can host both the Postgres database and this API
with almost no configuration, and has a free trial tier.

1. Push this `backend/` folder to a GitHub repo.
2. On Railway: **New Project → Deploy from GitHub repo**, pick the repo.
3. **New → Database → PostgreSQL** in the same project. Railway auto-generates a
   `DATABASE_URL` — copy it.
4. On your API service, go to **Variables** and add:
   - `DATABASE_URL` = (paste the one Railway gave you)
   - `JWT_SECRET` = a long random string (generate with the command in `.env.example`)
   - `PORT` = `4000`
5. Under **Settings → Deploy**, set the **Start Command** to `npm run migrate:deploy && npm start`
   so migrations run automatically on each deploy.
6. Once deployed, open a Railway shell (or run once locally pointed at the Railway
   `DATABASE_URL`) and run `npm run seed` to load the menu.
7. Railway gives you a public URL like `https://okinawa-coffee-api.up.railway.app`
   — that's what goes into the mobile app's `EXPO_PUBLIC_API_URL`.

Render and Supabase (Postgres) + Fly.io (API) work similarly if you'd rather use those.

## API reference

All endpoints return JSON. Authenticated endpoints expect `Authorization: Bearer <token>`.

| Method | Path                          | Auth | Description |
|---|---|---|---|
| POST | `/auth/signup` | – | Create account, returns `{ token, user }` |
| POST | `/auth/login` | – | Returns `{ token, user }` |
| GET | `/menu` | – | Full menu grouped by category |
| GET | `/menu/signature` | – | Signature drinks only |
| GET | `/stores` | – | Cafe locations |
| POST | `/orders` | ✓ | Place an order (see body shape below) |
| GET | `/orders` | ✓ | Your order history |
| GET | `/orders/:id` | ✓ | Single order (for tracking) |
| GET | `/loyalty/rewards` | – | Redeemable rewards catalog |
| GET | `/loyalty/me` | ✓ | Your points/stamp balance |
| POST | `/loyalty/rewards/:id/redeem` | ✓ | Redeem a reward |
| GET | `/users/me` | ✓ | Your profile |
| PATCH | `/users/me` | ✓ | Update name/phone |

**POST /orders body:**
```json
{
  "mode": "PICKUP",
  "storeId": "uuid-of-store",
  "paymentMethod": "pay_at_counter",
  "items": [
    {
      "menuItemId": "uuid-of-menu-item",
      "qty": 2,
      "customization": {
        "size": "Large",
        "milk": "Oat",
        "sugar": "50%",
        "ice": "Normal Ice",
        "addons": ["Extra Espresso Shot"],
        "note": "less foam please"
      }
    }
  ]
}
```

## Inspecting your data

`npm run studio` opens Prisma Studio — a visual browser/editor for every table in
the database. Very useful while building the mobile app.
