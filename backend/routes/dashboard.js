const express = require('express');
const router = express.Router();
const Log = require('../models/Log');
const User = require('../models/User');
const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ message: 'No token' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token invalid' });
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
    }).sort({ timestamp: -1 });
    
    const summary = logs.reduce((acc, log) => {
      acc.calories += log.macros.calories;
      acc.protein += log.macros.protein;
      acc.carbs += log.macros.carbs;
      acc.fats += log.macros.fats;
      return acc;
    }, { calories: 0, protein: 0, carbs: 0, fats: 0 });
    
    const user = await User.findById(req.userId);
    
    // Get weekly data for chart
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const weekLogs = await Log.find({ userId: req.userId, timestamp: { $gte: weekAgo } });
    
    const weeklyData = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      d.setHours(0, 0, 0, 0);
      const nextD = new Date(d);
      nextD.setDate(nextD.getDate() + 1);
      
      const dayLogs = weekLogs.filter(l => l.timestamp >= d && l.timestamp < nextD);
      const dayCals = dayLogs.reduce((s, l) => s + l.macros.calories, 0);
      weeklyData.push({ day: d.toLocaleDateString('en', { weekday: 'short' }), calories: dayCals });
    }
    
    res.json({ summary, targets: user.targets, logs, weeklyData });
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

// Delete a log
router.delete('/log/:id', auth, async (req, res) => {
  try {
    await Log.findByIdAndDelete(req.params.id);
    res.json({ message: 'Log deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all logs
router.get('/logs', auth, async (req, res) => {
  try {
    const logs = await Log.find({ userId: req.userId }).sort({ timestamp: -1 }).limit(50);
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
