const Razorpay = require("razorpay");
const crypto = require("crypto");

const User = require("../models/User");
const Transaction = require("../models/Transaction");

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

const verifyRazorpaySignature = (orderId, paymentId, signature) => {
  const body = `${orderId}|${paymentId}`;
  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest("hex");
  return expectedSignature === signature;
};

const recordTransaction = async ({
  userId,
  orderId,
  paymentId,
  signature,
  amount,
  type,
  description,
  metadata = {},
}) => {
  if (!paymentId) {
    throw new Error("Payment ID is required to record transaction");
  }

  const existing = await Transaction.findOne({ paymentId });
  if (existing) return existing;

  const doc = await Transaction.create({
    user: userId,
    orderId,
    paymentId,
    signature,
    amount: Number(amount),
    type,
    status: "completed",
    description,
    metadata,
  });

  console.log(`Transaction saved: ${type} ₹${amount} for user ${userId}`);
  return doc;
};

const createOrder = async (req, res) => {
  try {
    const { amount } = req.body;
    const minAmount = req.body.purpose === "deposit" ? 1 : 100;

    if (!amount || amount < minAmount) {
      return res.status(400).json({
        success: false,
        message: `Minimum amount is ₹${minAmount}`,
      });
    }

    const order = await razorpay.orders.create({
      amount: Math.round(amount * 100),
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    });

    res.status(200).json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      amount,
      packageType,
    } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ success: false, message: "Payment details missing" });
    }

    if (!amount || Number(amount) < 100) {
      return res.status(400).json({ success: false, message: "Valid activation amount is required" });
    }

    if (!verifyRazorpaySignature(razorpay_order_id, razorpay_payment_id, razorpay_signature)) {
      return res.status(400).json({ success: false, message: "Invalid payment signature" });
    }

    const existingPayment = await Transaction.findOne({ paymentId: razorpay_payment_id });
    if (existingPayment) {
      return res.status(200).json({
        success: true,
        message: "Payment already processed",
        data: { transaction: existingPayment },
      });
    }

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    if (user.isActive) {
      return res.status(400).json({ success: false, message: "Account already activated" });
    }

    const paidAmount = Number(amount);

    const transaction = await recordTransaction({
      userId: user._id,
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      signature: razorpay_signature,
      amount: paidAmount,
      type: "activation",
      description: packageType
        ? `Account activation — ${packageType} package`
        : "Account activation",
      metadata: { packageType: packageType || null, method: "razorpay" },
    });

    user.isActive = true;
    user.activatedAt = new Date();
    user.balance += paidAmount;
    await user.save();

    res.status(200).json({
      success: true,
      message: "Account activated successfully",
      data: {
        user: {
          _id: user._id,
          isActive: user.isActive,
          balance: user.balance,
          activatedAt: user.activatedAt,
        },
        transaction,
      },
    });
  } catch (error) {
    console.error("verifyPayment error:", error);
    res.status(500).json({ success: false, message: error.message || "Activation failed" });
  }
};

const verifyDeposit = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      amount,
      description,
    } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ success: false, message: "Payment details missing" });
    }

    if (!amount || Number(amount) <= 0) {
      return res.status(400).json({ success: false, message: "Valid deposit amount is required" });
    }

    if (!verifyRazorpaySignature(razorpay_order_id, razorpay_payment_id, razorpay_signature)) {
      return res.status(400).json({ success: false, message: "Invalid payment signature" });
    }

    const existingPayment = await Transaction.findOne({ paymentId: razorpay_payment_id });
    if (existingPayment) {
      const user = await User.findById(req.user._id);
      return res.status(200).json({
        success: true,
        message: "Payment already processed",
        data: { balance: user?.balance, transaction: existingPayment },
      });
    }

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const paidAmount = Number(amount);

    const transaction = await recordTransaction({
      userId: user._id,
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      signature: razorpay_signature,
      amount: paidAmount,
      type: "deposit",
      description: description || "Added funds to wallet",
      metadata: { method: "razorpay" },
    });

    user.balance += paidAmount;
    await user.save();

    res.status(200).json({
      success: true,
      message: "Funds added successfully",
      data: {
        balance: user.balance,
        transaction,
      },
    });
  } catch (error) {
    console.error("verifyDeposit error:", error);
    res.status(500).json({ success: false, message: error.message || "Deposit failed" });
  }
};

module.exports = {
  createOrder,
  verifyPayment,
  verifyDeposit,
};
