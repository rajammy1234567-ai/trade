const express = require("express");

const {
  createOrder,
  verifyPayment,
  verifyDeposit,
} = require("../controllers/paymentController");

const {protect} = require("../middleware/authMiddleware");


const router = express.Router();

router.post("/create-order", protect, createOrder);
router.post("/verify-payment", protect, verifyPayment);
router.post("/verify-deposit", protect, verifyDeposit);


module.exports = router;

  