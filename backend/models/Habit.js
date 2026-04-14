const mongoose = require('mongoose');

const HabitSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  habitType: { type: String, enum: ['late_night_eating', 'hydration_gap', 'consistency_streak', 'sugar_spike', 'protein_deficit'] },
  message: String,
  severity: { type: String, enum: ['info', 'warning', 'success'], default: 'info' },
  currentStreak: { type: Number, default: 0 },
  lastDetectionDate: { type: Date, default: Date.now },
  active: { type: Boolean, default: true }
});

module.exports = mongoose.model('Habit', HabitSchema);
