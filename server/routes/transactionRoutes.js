const express = require('express');
const router = express.Router();
const { getTransactionHistory } = require('../controllers/transactionController');
const { protect } = require('../middleware/authMiddleware');

router.get('/history', protect, getTransactionHistory);

module.exports = router;