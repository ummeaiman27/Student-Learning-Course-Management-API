const express = require('express');

const app = express();

const courseRoutes = require('./routes/courseRoutes');

// Middleware
app.use(express.json());

// Health check API
app.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'API is running successfully'
    });
});

// Course routes
app.use('/api/courses', courseRoutes);

module.exports = app;