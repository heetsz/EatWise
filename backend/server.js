const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Database Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('✅ MongoDB Connected'))
.catch(err => console.error('❌ MongoDB Connection Error:', err.message));

// Routes
const authRoutes = require('./routes/auth');
const dashboardRoutes = require('./routes/dashboard');
const visionRoutes = require('./routes/vision');
const coachRoutes = require('./routes/coach');
const dietRoutes = require('./routes/diet');

app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/vision', visionRoutes);
app.use('/api/coach', coachRoutes);
app.use('/api/diet', dietRoutes);

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'EatWise Backend is running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT,"0.0.0.0", () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
