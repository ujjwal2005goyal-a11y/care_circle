const mongoose = require('mongoose');

const communityMessageSchema = new mongoose.Schema({
  user: {
    type: String,
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  text: {
    type: String,
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('CommunityMessage', communityMessageSchema);



