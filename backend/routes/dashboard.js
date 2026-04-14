const express = require('express');
const router = express.Router();
const Log = require('../models/Log');
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Middleware to protect routes
const auth = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ message: 'No token, authorization denied' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

// Get today's summary
router.get('/summary', auth, async (req, res) => {
  try {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    
    const logs = await Log.find({
      userId: req.userId,
      timestamp: { $gte: startOfDay }
    });
    
    const summary = logs.reduce((acc, log) => {
      acc.calories += log.macros.calories;
      acc.protein += log.macros.protein;
      acc.carbs += log.macros.carbs;
      acc.fats += log.macros.fats;
      return acc;
    }, { calories: 0, protein: 0, carbs: 0, fats: 0 });
    
    const user = await User.findById(req.userId);
    
    res.json({ summary, targets: user.targets, logs });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add new log
router.post('/log', auth, async (req, res) => {
  try {
    const log = new Log({
      ...req.body,
      userId: req.userId
    });
    await log.save();
    res.status(201).json(log);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
