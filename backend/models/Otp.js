const mongoose = require('mongoose');

const otpSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  otpHash: {
    type: String,
    required: true
  },
  expiresAt: {
    type: Date,
    required: true,
    index: { expires: 0 } // TTL index - auto-delete when expired
  },
  tries: {
    type: Number,
    default: 0
  },
  
});

// Index for faster lookups
otpSchema.index({ email: 1 });

module.exports = mongoose.model('Otp', otpSchema);