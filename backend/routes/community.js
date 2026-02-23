const express = require('express');
const router = express.Router();
const CommunityMessage = require('../models/CommunityMessage');
const jwt = require('jsonwebtoken');

// Middleware to verify token
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    req.userId = decoded.userId;
    req.userName = decoded.name;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// Get all community messages
router.get('/', async (req, res) => {
  try {
    const messages = await CommunityMessage.find()
      .sort({ timestamp: -1 })
      .limit(50)
      .populate('userId', 'name email');

    res.json({ messages });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Send a community message
router.post('/', verifyToken, async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || text.trim().length === 0) {
      return res.status(400).json({ message: 'Message text is required' });
    }

    const message = new CommunityMessage({
      user: req.userName,
      userId: req.userId,
      text: text.trim(),
    });

    await message.save();
    await message.populate('userId', 'name email');

    res.status(201).json({
      message: 'Message sent successfully',
      data: message,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;



