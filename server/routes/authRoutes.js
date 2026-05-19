const express = require('express');
const authController = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const {
  validateRequest,
  signupRules,
  loginRules
} = require('../middleware/validationMiddleware');

const router = express.Router();

router.post('/signup', signupRules, validateRequest, authController.signup);
router.post('/login', loginRules, validateRequest, authController.login);
router.get('/logout', authController.logout);
router.get('/me', protect, authController.getMe);

module.exports = router;
