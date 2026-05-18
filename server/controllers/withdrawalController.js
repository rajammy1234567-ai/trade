const User = require("../models/User");
const Transaction = require("../models/Transaction");
const {
  MIN_BALANCE,
  MIN_WITHDRAW_AMOUNT,
  getWithdrawalEligibility,
} = require("../utils/withdrawalRules");

exports.getEligibility = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const pendingWithdrawal = await Transaction.findOne({
      user: user._id,
      type: "withdrawal",
      status: "pending",
    });

    const eligibility = await getWithdrawalEligibility(user, pendingWithdrawal);

    res.status(200).json({
      success: true,
      data: eligibility,
    });
  } catch (error) {
    console.error("getEligibility error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

exports.requestWithdrawal = async (req, res) => {
  try {
    const { amount } = req.body;
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const pendingWithdrawal = await Transaction.findOne({
      user: user._id,
      type: "withdrawal",
      status: "pending",
    });

    const eligibility = await getWithdrawalEligibility(user, pendingWithdrawal);

    if (!eligibility.canWithdraw) {
      return res.status(400).json({
        success: false,
        message: eligibility.reason,
      });
    }

    const withdrawAmount = Number(amount);

    if (!withdrawAmount || Number.isNaN(withdrawAmount)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid withdrawal amount.",
      });
    }

    if (withdrawAmount < MIN_WITHDRAW_AMOUNT) {
      return res.status(400).json({
        success: false,
        message: `Minimum withdrawal amount is ₹${MIN_WITHDRAW_AMOUNT}.`,
      });
    }

    if (withdrawAmount > user.balance) {
      return res.status(400).json({
        success: false,
        message: "Insufficient balance for this withdrawal.",
      });
    }

    if (user.balance < MIN_BALANCE) {
      return res.status(400).json({
        success: false,
        message: `Minimum balance of ₹${MIN_BALANCE} is required to withdraw.`,
      });
    }

    user.balance -= withdrawAmount;
    await user.save();

    const transaction = await Transaction.create({
      user: user._id,
      amount: withdrawAmount,
      type: "withdrawal",
      status: "pending",
      description: "Withdrawal request",
      metadata: {
        walletAddress: user.walletAddress,
        method: "wallet",
      },
    });

    res.status(201).json({
      success: true,
      message: "Withdrawal request submitted successfully. It will be processed soon.",
      data: {
        transaction,
        balance: user.balance,
      },
    });
  } catch (error) {
    console.error("requestWithdrawal error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Withdrawal request failed",
    });
  }
};

exports.getWithdrawalHistory = async (req, res) => {
  try {
    const withdrawals = await Transaction.find({
      user: req.user._id,
      type: "withdrawal",
    })
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).json({
      success: true,
      count: withdrawals.length,
      data: withdrawals,
    });
  } catch (error) {
    console.error("getWithdrawalHistory error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
