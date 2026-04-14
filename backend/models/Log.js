const mongoose = require('mongoose');

const LogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  foodName: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  macros: {
    calories: { type: Number, required: true },
    protein: { type: Number, default: 0 },
    carbs: { type: Number, default: 0 },
    fats: { type: Number, default: 0 }
  },
  portionSize: String,
  imageUrl: String,
  mealType: { type: String, enum: ['Breakfast', 'Lunch', 'Dinner', 'Snack'] }
});

module.exports = mongoose.model('Log', LogSchema);
