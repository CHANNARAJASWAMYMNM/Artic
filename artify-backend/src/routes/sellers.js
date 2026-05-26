const express = require('express');
const router = express.Router();
const asyncHandler = require('express-async-handler');
const SellerProfile = require('../models/SellerProfile');
const { protect, seller } = require('../middleware/authMiddleware');

// @desc    Create or update seller profile
// @route   POST /api/sellers/profile
// @access  Private/Seller
router.post('/profile', protect, seller, asyncHandler(async (req, res) => {
  const { story, craftDetails, location, bankAccount, upiId } = req.body;

  let profile = await SellerProfile.findOne({ user: req.user._id });

  if (profile) {
    profile.story = story || profile.story;
    profile.craftDetails = craftDetails || profile.craftDetails;
    profile.location = location || profile.location;
    if (bankAccount || upiId) {
      profile.paymentDetails = {
        bankAccount: bankAccount || profile.paymentDetails.bankAccount,
        upiId: upiId || profile.paymentDetails.upiId
      };
    }
    const updatedProfile = await profile.save();
    res.json(updatedProfile);
  } else {
    profile = new SellerProfile({
      user: req.user._id,
      story,
      craftDetails,
      location,
      paymentDetails: { bankAccount, upiId }
    });
    const createdProfile = await profile.save();
    res.status(201).json(createdProfile);
  }
}));

// @desc    Get seller profile
// @route   GET /api/sellers/profile
// @access  Private/Seller
router.get('/profile', protect, seller, asyncHandler(async (req, res) => {
  const profile = await SellerProfile.findOne({ user: req.user._id }).populate('user', 'name email');

  if (profile) {
    res.json(profile);
  } else {
    res.status(404);
    throw new Error('Seller profile not found');
  }
}));

module.exports = router;
