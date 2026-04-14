const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('✅ MongoDB Connected to EatWise Local DB'))
.catch(err => console.error('❌ MongoDB Connection Error:', err));

// Routes Configuration
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'EatWise Backend is running' });
});

// Future endpoint placeholders
app.use('/api/auth', (req, res) => res.json({ message: 'Auth endpoint hit' }));
app.use('/api/dashboard', (req, res) => res.json({ summary: { calories: 1800, max: 2200 } }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
