const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const User = require('../models/User');
const MealPlan = require('../models/MealPlan');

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

// Generate a 7-day meal plan
router.post('/generate', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `Create a 7-day meal plan as JSON for a person with:
- Goal: ${user.profile?.goal || 'Maintenance'}
- Daily calories target: ${user.targets?.calories || 2000}
- Allergies: ${user.profile?.allergies?.join(', ') || 'None'}
- Preferences: ${user.profile?.dietaryPreferences?.join(', ') || 'No specific preferences'}

Return ONLY valid JSON in this format:
{
  "planData": [
    {
      "day": "Monday",
      "meals": [
        { "type": "Breakfast", "name": "Oatmeal with Berries", "calories": 350, "protein": 12, "carbs": 55, "fats": 8 },
        { "type": "Lunch", "name": "...", "calories": ..., "protein": ..., "carbs": ..., "fats": ... },
        { "type": "Dinner", "name": "...", "calories": ..., "protein": ..., "carbs": ..., "fats": ... },
        { "type": "Snack", "name": "...", "calories": ..., "protein": ..., "carbs": ..., "fats": ... }
      ]
    }
  ],
  "groceryList": [
    { "item": "Oats", "category": "Grains" },
    { "item": "Chicken Breast", "category": "Meat & Fish" }
  ]
}

Make meals realistic, balanced, and delicious. Include all 7 days.`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('Invalid AI response');
    
    const parsed = JSON.parse(jsonMatch[0]);
    
    const mealPlan = new MealPlan({
      userId: req.userId,
      planData: parsed.planData,
      groceryList: parsed.groceryList?.map(g => ({ ...g, checked: false })) || [],
      status: 'Active'
    });
    
    await mealPlan.save();
    res.status(201).json(mealPlan);
  } catch (err) {
    console.error('Diet gen error:', err);
    res.status(500).json({ error: 'Failed to generate meal plan' });
  }
});

// Get active meal plan
router.get('/active', auth, async (req, res) => {
  try {
    const plan = await MealPlan.findOne({ userId: req.userId, status: 'Active' }).sort({ createdAt: -1 });
    res.json(plan || null);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update grocery list item (toggle checked)
router.patch('/grocery/:planId/:itemIndex', auth, async (req, res) => {
  try {
    const plan = await MealPlan.findById(req.params.planId);
    if (!plan) return res.status(404).json({ message: 'Plan not found' });
    
    const idx = parseInt(req.params.itemIndex);
    plan.groceryList[idx].checked = !plan.groceryList[idx].checked;
    await plan.save();
    res.json(plan);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
