const express = require('express');
const prisma = require('../db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();
router.use(requireAuth);

function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    points: user.points,
    stamps: user.stamps,
  };
}

// GET /users/me
router.get('/me', (req, res) => {
  res.json({ user: publicUser(req.user) });
});

// PATCH /users/me — update name/phone
router.patch('/me', async (req, res, next) => {
  try {
    const { name, phone } = req.body;
    const updated = await prisma.user.update({
      where: { id: req.user.id },
      data: {
        ...(name ? { name } : {}),
        ...(phone ? { phone } : {}),
      },
    });
    res.json({ user: publicUser(updated) });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
