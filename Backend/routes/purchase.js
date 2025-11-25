// routes/purchase.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const mongoose = require('mongoose');
const User = require('../models/User');

const CREDIT_AMOUNT = 2;

router.post('/buy', auth, async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const userId = req.user._id;
    const user = await User.findById(userId).session(session);

    if (!user) {
      await session.abortTransaction();
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.hasConverted) {
      // Already did first purchase — do not credit again
      await session.commitTransaction();
      session.endSession();
      return res.json({ message: 'Purchase recorded. No referral credits (already converted).' });
    }

    // Mark this user as converted and give credits to user
    user.hasConverted = true;
    user.credits += CREDIT_AMOUNT;
    await user.save({ session });

    // Give credits to referrer (if exists)
    if (user.referredBy) {
      const referrer = await User.findById(user.referredBy).session(session);
      if (referrer) {
        referrer.credits += CREDIT_AMOUNT;
        await referrer.save({ session });
      }
    }

    await session.commitTransaction();
    session.endSession();

    res.json({ message: 'Purchase successful. Credits awarded if referral applied.' });
  } catch (err) {
    await session.abortTransaction();
    session.endSession();
    console.error(err);
    res.status(500).json({ message: 'Server error during purchase' });
  }
});

module.exports = router;
