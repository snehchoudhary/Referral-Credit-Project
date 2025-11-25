// routes/referral.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const User = require('../models/User');

// Get current user's referral dashboard info
router.get('/dashboard', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('referredUsers', 'email hasConverted createdAt');
    const totalReferred = user.referredUsers.length;
    const converted = user.referredUsers.filter(u => u.hasConverted).length;
    res.json({
      referralCode: user.referralCode,
      totalReferred,
      converted,
      credits: user.credits,
      referredUsers: user.referredUsers
    });
  } catch(err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
