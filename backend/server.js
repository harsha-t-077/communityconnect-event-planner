const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Request Logger (Enhanced)
app.use((req, res, next) => {
    console.log(`>>> ${new Date().toISOString()} - ${req.method} ${req.url}`);
    console.log('    Origin:', req.headers.origin || 'No Origin Header');
    if (req.method === 'POST') console.log('    Body:', JSON.stringify(req.body, null, 2));
    next();
});

// Middleware - Permissive CORS for debugging
app.use(cors({
    origin: true, // Reflect the request origin
    credentials: true
}));
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/events', require('./routes/events'));

// Basic Route
app.get('/', (req, res) => {
    res.send('CommunityConnect API is running...');
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error('GLOBAL ERROR:', err.stack);
    res.status(500).json({ message: 'Internal Server Error: ' + err.message });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
