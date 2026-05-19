const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");

// Protect all routes after this middleware
router.use(protect);

router.patch("/updateMe", userController.updateMe);
router.patch("/updatePassword", userController.updatePassword);
router.get("/team/direct", userController.getDirectTeam);
router.get("/team/full", userController.getFullTeam);
router.get("/team/tree", userController.getTeamTree);
router.post("/kyc/submit", userController.submitKYC);
router.post("/kyc/review", userController.reviewKYC);
router.get("/admin/users", userController.getAllUsersAdmin);

module.exports = router;
