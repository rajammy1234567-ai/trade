const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');
const { errorMiddleware, notFound } = require('./middleware/errorMiddleware');


const app = express();

// CORS
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true
}));

// Security HTTP headers
app.use(helmet({
    crossOriginResourcePolicy: false,
}));

// Development logging
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

// Limit requests from same API
const limiter = rateLimit({
    max: 100,
    windowMs: 60 * 60 * 1000,
    message: 'Too many requests from this IP, please try again in an hour!'
});
app.use('/api', limiter);

// Body parser, reading data from body into req.body
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
app.use(cookieParser());

// Routes
app.use('/api/v1/auth', require('./routes/authRoutes'));
app.use('/api/v1/users', require('./routes/userRoutes'));
// app.use('/api/v1/transactions', require('./routes/transactionRoutes'));
app.use('/api/v1/payment', require('./routes/PaymentRoutes'));
app.use('/api/v1/transactions', require('./routes/transactionRoutes'));
app.use('/api/v1/withdrawals', require('./routes/withdrawalRoutes'));

// Root route
app.get('/', (req, res) => {
    res.json({ message: 'API is running...' });
});

// Error Handling
app.use(notFound);
// Global error logging
app.use((err, req, res, next) => {
    console.error('GLOBAL ERROR CAPTURED:', err);
    next(err);
});

app.use(errorMiddleware);

module.exports = app;
