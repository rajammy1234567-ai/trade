const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const withdrawalController = require("../controllers/withdrawalController");

router.use(protect);

router.get("/eligibility", withdrawalController.getEligibility);
router.post("/request", withdrawalController.requestWithdrawal);
router.get("/history", withdrawalController.getWithdrawalHistory);

module.exports = router;
