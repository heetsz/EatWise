const mongoose = require('mongoose');

const MealPlanSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, default: 'Weekly Meal Plan' },
  planData: [{
    day: String,
    meals: [{
      type: { type: String, enum: ['Breakfast', 'Lunch', 'Dinner', 'Snack'] },
      name: String,
      calories: Number,
      protein: Number,
      carbs: Number,
      fats: Number
    }]
  }],
  groceryList: [{
    item: String,
    category: { type: String, enum: ['Produce', 'Meat & Fish', 'Dairy', 'Grains', 'Spices', 'Other'] },
    checked: { type: Boolean, default: false }
  }],
  status: { type: String, enum: ['Active', 'Archived'], default: 'Active' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('MealPlan', MealPlanSchema);
