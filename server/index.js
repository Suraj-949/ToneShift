const express = require('express');
const cors = require('cors');
require('dotenv').config();

const transformRoutes = require('./routes/transform');

const app = express();

const allowedOrigins = [
    'http://localhost:5173',
    process.env.CORS_ORIGIN
]

// Middleware
app.use(cors({
    origin: allowedOrigins,
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type']
}));

app.use(express.json());

// Routes
app.use('/api/transform', transformRoutes);

// Health check
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'AI Text Transformer API is running'
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
