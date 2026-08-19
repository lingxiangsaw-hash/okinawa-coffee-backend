const express = require('express');
const prisma = require('../db');

const router = express.Router();

// GET /stores
router.get('/', async (req, res, next) => {
  try {
    const stores = await prisma.store.findMany({ orderBy: { name: 'asc' } });
    res.json({ stores });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
