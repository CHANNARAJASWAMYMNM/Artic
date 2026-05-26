const mongoose = require('mongoose');

const sellerProfileSchema = mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
  story: { type: String, default: '' },
  craftDetails: { type: String, default: '' },
  location: { type: String, default: '' },
  paymentDetails: {
    bankAccount: { type: String, default: '' },
    upiId: { type: String, default: '' }
  },
  isApproved: { type: Boolean, default: false } // Admin approval
}, { timestamps: true });

module.exports = mongoose.model('SellerProfile', sellerProfileSchema);
