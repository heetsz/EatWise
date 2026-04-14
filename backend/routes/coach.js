const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const User = require('../models/User');
const Log = require('../models/Log');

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

router.post('/ask', auth, async (req, res) => {
  try {
    const { message } = req.body;
    const user = await User.findById(req.userId);
    
    // Get today's food logs for context
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const todayLogs = await Log.find({ userId: req.userId, timestamp: { $gte: startOfDay } });
    
    const totalCals = todayLogs.reduce((s, l) => s + l.macros.calories, 0);
    const totalProtein = todayLogs.reduce((s, l) => s + l.macros.protein, 0);
    const totalCarbs = todayLogs.reduce((s, l) => s + l.macros.carbs, 0);
    const totalFats = todayLogs.reduce((s, l) => s + l.macros.fats, 0);
    
    const mealsList = todayLogs.map(l => `${l.foodName} (${l.macros.calories} kcal)`).join(', ');

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const systemContext = `You are EatWise AI Smart Coach - a friendly, knowledgeable nutritionist assistant.
    
User Profile:
- Name: ${user.name}
- Goal: ${user.profile?.goal || 'Maintenance'}
- Allergies: ${user.profile?.allergies?.join(', ') || 'None'}
- Daily Targets: ${user.targets?.calories || 2000} cal, ${user.targets?.protein || 120}g protein, ${user.targets?.carbs || 250}g carbs, ${user.targets?.fats || 65}g fats

Today's Progress:
- Consumed: ${totalCals} cal, ${totalProtein}g protein, ${totalCarbs}g carbs, ${totalFats}g fats
- Meals eaten: ${mealsList || 'No meals logged yet'}
- Remaining calories: ${(user.targets?.calories || 2000) - totalCals} cal

Give short, conversational, actionable advice. Use emojis sparingly. Be encouraging.`;

    const result = await model.generateContent([systemContext, message]);
    const response = await result.response;
    
    res.json({ reply: response.text() });
  } catch (err) {
    console.error('Coach error:', err);
    res.status(500).json({ error: 'Coach is unavailable right now' });
  }
});

module.exports = router;
