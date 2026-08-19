const express = require('express');
const prisma = require('../db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// GET /loyalty/rewards — public catalog, no auth needed to browse
router.get('/rewards', async (req, res, next) => {
  try {
    const rewards = await prisma.reward.findMany({ where: { active: true } });
    res.json({ rewards });
  } catch (err) {
    next(err);
  }
});

router.use(requireAuth);

// GET /loyalty/me — the logged-in user's points/stamps balance
router.get('/me', async (req, res, next) => {
  try {
    res.json({ points: req.user.points, stamps: req.user.stamps % 8, totalStamps: req.user.stamps });
  } catch (err) {
    next(err);
  }
});

// POST /loyalty/rewards/:id/redeem
router.post('/rewards/:id/redeem', async (req, res, next) => {
  try {
    const reward = await prisma.reward.findUnique({ where: { id: req.params.id } });
    if (!reward || !reward.active) return res.status(404).json({ error: 'Reward not found' });

    const user = req.user;
    if (reward.costType === 'STAMP') {
      const currentStamps = user.stamps % 8;
      if (currentStamps < reward.costValue) {
        return res.status(400).json({ error: 'Not enough stamps yet' });
      }
      await prisma.user.update({ where: { id: user.id }, data: { stamps: { decrement: reward.costValue } } });
    } else {
      if (user.points < reward.costValue) {
        return res.status(400).json({ error: 'Not enough points yet' });
      }
      await prisma.user.update({ where: { id: user.id }, data: { points: { decrement: reward.costValue } } });
    }

    const redemption = await prisma.rewardRedemption.create({
      data: { userId: user.id, rewardId: reward.id },
    });

    res.status(201).json({ redemption, reward });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
