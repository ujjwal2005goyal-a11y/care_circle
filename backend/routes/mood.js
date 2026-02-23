const express = require('express');
const router = express.Router();
const User = require('../models/User');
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
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// Get mood scores
router.get('/', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ moodScores: user.moodScores });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add mood score
router.post('/', verifyToken, async (req, res) => {
  try {
    const { score } = req.body;

    if (!score || score < 1 || score > 10) {
      return res.status(400).json({ message: 'Score must be between 1 and 10' });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.moodScores.push({
      score,
      date: new Date(),
    });

    await user.save();

    res.json({
      message: 'Mood score saved',
      currentScore: score,
      moodScores: user.moodScores,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get latest mood score
router.get('/latest', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const latestMood = user.moodScores.length > 0
      ? user.moodScores[user.moodScores.length - 1]
      : null;

    res.json({ moodScore: latestMood });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;



