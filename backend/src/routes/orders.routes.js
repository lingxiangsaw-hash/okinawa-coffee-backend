const express = require('express');
const prisma = require('../db');
const { requireAuth } = require('../middleware/auth');
const { calculateUnitPrice, DELIVERY_FEE, round2 } = require('../utils/pricing');

const router = express.Router();
router.use(requireAuth);

// Menu items that shouldn't earn a loyalty "stamp" (stamps are for drinks only).
const NON_DRINK_CATEGORIES = ['Sourdough Sandwiches', 'Pasta', 'Soup + Sourdough Bread', 'Kids Meal'];

// ---------------------------------------------------------------------------
// PAYMENT INTEGRATION POINT
// Payment was intentionally left out of this build. When you're ready to add
// a real gateway (Billplz, ToyyibPay, TnG, or Stripe), this is the one place
// to wire it in:
//   1. After the order total is calculated below, call the gateway to create
//      a payment/checkout session and get back a redirect URL or client secret.
//   2. Return that URL/secret to the mobile app instead of "order created".
//   3. Add a POST /orders/webhook route that the gateway calls when payment
//      completes, and flip order.paymentStatus to "paid" there — never trust
//      the mobile app to tell you payment succeeded.
// Until then, orders are created with paymentStatus "pending" and mode
// "pay_at_counter" / "pay_on_delivery".
// ---------------------------------------------------------------------------
async function processPayment(order, paymentMethod) {
  return { paymentStatus: 'pending' };
}

// POST /orders — place a new order
router.post('/', async (req, res, next) => {
  try {
    const { mode, storeId, deliveryAddress, paymentMethod, items } = req.body;

    if (!mode || !['PICKUP', 'DELIVERY'].includes(mode)) {
      return res.status(400).json({ error: 'mode must be PICKUP or DELIVERY' });
    }
    if (mode === 'PICKUP' && !storeId) {
      return res.status(400).json({ error: 'storeId is required for pickup orders' });
    }
    if (mode === 'DELIVERY' && !deliveryAddress) {
      return res.status(400).json({ error: 'deliveryAddress is required for delivery orders' });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'items must be a non-empty array' });
    }

    // Look up all referenced menu items in one query, then price everything
    // server-side — never trust prices sent from the client.
    const menuItemIds = items.map((i) => i.menuItemId);
    const menuItems = await prisma.menuItem.findMany({ where: { id: { in: menuItemIds } } });
    const menuItemMap = new Map(menuItems.map((m) => [m.id, m]));

    let subtotal = 0;
    const orderItemsData = [];
    let stampsEarned = 0;

    for (const line of items) {
      const menuItem = menuItemMap.get(line.menuItemId);
      if (!menuItem) {
        return res.status(400).json({ error: `Unknown menuItemId: ${line.menuItemId}` });
      }
      const qty = Math.max(1, parseInt(line.qty, 10) || 1);
      const customization = line.customization || {};
      const unitPrice = calculateUnitPrice(menuItem, customization);
      const lineTotal = round2(unitPrice * qty);
      subtotal = round2(subtotal + lineTotal);

      orderItemsData.push({
        menuItemId: menuItem.id,
        nameSnapshot: menuItem.name,
        qty,
        unitPrice,
        lineTotal,
        customization,
      });

      const category = await prisma.menuCategory.findUnique({ where: { id: menuItem.categoryId } });
      if (category && !NON_DRINK_CATEGORIES.includes(category.name)) {
        stampsEarned += qty;
      }
    }

    const deliveryFee = mode === 'DELIVERY' ? DELIVERY_FEE : 0;
    const total = round2(subtotal + deliveryFee);
    const pointsEarned = Math.floor(total);

    const order = await prisma.order.create({
      data: {
        userId: req.user.id,
        storeId: mode === 'PICKUP' ? storeId : null,
        mode,
        deliveryAddress: mode === 'DELIVERY' ? deliveryAddress : null,
        subtotal,
        deliveryFee,
        total,
        paymentMethod: paymentMethod || 'pay_at_counter',
        items: { create: orderItemsData },
      },
      include: { items: true, store: true },
    });

    await processPayment(order, paymentMethod);

    await prisma.user.update({
      where: { id: req.user.id },
      data: { points: { increment: pointsEarned }, stamps: { increment: stampsEarned } },
    });

    // Demo kitchen simulation: advance the order through PREPARING -> READY ->
    // COMPLETED automatically. Replace with real status updates from your POS
    // or a barista-facing admin app in production.
    scheduleStatusProgression(order.id);

    res.status(201).json({ order });
  } catch (err) {
    next(err);
  }
});

function scheduleStatusProgression(orderId) {
  const stages = ['PREPARING', 'READY', 'COMPLETED'];
  const delaysMs = [8000, 15000, 25000]; // cumulative-ish demo timings
  stages.forEach((status, idx) => {
    setTimeout(async () => {
      try {
        await prisma.order.update({ where: { id: orderId }, data: { status } });
      } catch (e) {
        // Order may have been deleted/cancelled — safe to ignore in this demo.
      }
    }, delaysMs[idx]);
  });
}

// GET /orders — the logged-in user's order history, newest first
router.get('/', async (req, res, next) => {
  try {
    const orders = await prisma.order.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'desc' },
      include: { items: true, store: true },
    });
    res.json({ orders });
  } catch (err) {
    next(err);
  }
});

// GET /orders/:id — single order detail (for the tracking screen)
router.get('/:id', async (req, res, next) => {
  try {
    const order = await prisma.order.findFirst({
      where: { id: req.params.id, userId: req.user.id },
      include: { items: true, store: true },
    });
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json({ order });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
