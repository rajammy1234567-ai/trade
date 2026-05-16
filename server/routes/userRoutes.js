const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

// Protect all routes after this middleware
router.use(protect);

router.patch('/updateMe', userController.updateMe);
router.patch('/updatePassword', userController.updatePassword);

module.exports = router;
