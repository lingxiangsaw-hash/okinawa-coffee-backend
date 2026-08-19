const express = require('express');
const prisma = require('../db');

const router = express.Router();

// GET /menu — full menu, grouped by category, for the mobile app's Menu screen.
router.get('/', async (req, res, next) => {
  try {
    const categories = await prisma.menuCategory.findMany({
      orderBy: { sortOrder: 'asc' },
      include: {
        items: {
          where: { available: true },
          orderBy: { name: 'asc' },
        },
      },
    });
    res.json({ categories });
  } catch (err) {
    next(err);
  }
});

// GET /menu/signature — just the signature items, for the Home screen.
router.get('/signature', async (req, res, next) => {
  try {
    const items = await prisma.menuItem.findMany({
      where: { isSignature: true, available: true },
    });
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
