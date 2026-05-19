const express = require("express");

const {
  createOrder,
  verifyPayment,
  verifyDeposit,
  activateWithBalance,
  createCryptoDeposit,
} = require("../controllers/paymentController");

const {protect} = require("../middleware/authMiddleware");


const router = express.Router();

router.post("/create-order", protect, createOrder);
router.post("/verify-payment", protect, verifyPayment);
router.post("/verify-deposit", protect, verifyDeposit);
router.post("/activate-with-balance", protect, activateWithBalance);
router.post("/crypto-deposit", protect, createCryptoDeposit);


module.exports = router;

  