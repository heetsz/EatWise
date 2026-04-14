const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  profile: {
    age: Number,
    gender: String,
    weight: Number,
    height: Number,
    goal: { type: String, enum: ['Weight Loss', 'Muscle Gain', 'Maintenance'] },
    allergies: [String],
    dietaryPreferences: [String]
  },
  targets: {
    calories: { type: Number, default: 2000 },
    protein: { type: Number, default: 150 },
    carbs: { type: Number, default: 200 },
    fats: { type: Number, default: 70 }
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);
