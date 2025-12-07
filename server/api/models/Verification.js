const mongoose = require('mongoose');

const verificationSchema = new mongoose.Schema({
  email: String,
  phone: String,
  code: String,
  expiresAt: Date,
  verified: { type: Boolean, default: false }
});

verificationSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.model('Verification', verificationSchema);
