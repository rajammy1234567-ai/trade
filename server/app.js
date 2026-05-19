const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');
const { errorMiddleware, notFound } = require('./middleware/errorMiddleware');

const app = express();

// ================= CORS =================
app.use(cors({
    origin: true, // allow all origins in development
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Handle preflight requests
// app.options(cors());

// ================= SECURITY =================
app.use(helmet({
    crossOriginResourcePolicy: false,
    crossOriginOpenerPolicy: false
}));

// ================= LOGGING =================
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

// ================= RATE LIMIT =================
const limiter = rateLimit({
    max: 100,
    windowMs: 60 * 60 * 1000,
    message: 'Too many requests from this IP, please try again in an hour!'
});

app.use('/api', limiter);

// ================= BODY PARSER =================
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
app.use(cookieParser());

// ================= ROUTES =================
app.use('/api/v1/auth', require('./routes/authRoutes'));
app.use('/api/v1/users', require('./routes/userRoutes'));
app.use('/api/v1/payment', require('./routes/PaymentRoutes'));
app.use('/api/v1/transactions', require('./routes/transactionRoutes'));
app.use('/api/v1/withdrawals', require('./routes/withdrawalRoutes'));

// ================= ROOT =================
app.get('/', (req, res) => {
    res.json({ message: 'API is running...' });
});

// ================= ERROR HANDLING =================
app.use(notFound);

app.use((err, req, res, next) => {
    console.error('GLOBAL ERROR:', err);
    next(err);
});

app.use(errorMiddleware);

module.exports = app;
// Trigger fresh bind to port 5000