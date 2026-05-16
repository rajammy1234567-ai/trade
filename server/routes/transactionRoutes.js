const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');

// Placeholder for transaction routes
router.get('/', protect, (req, res) => res.json({ message: 'Transaction route' }));

module.exports = router;
