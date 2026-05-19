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

const resolveTargetUser = async (rawCode) => {
  const code = rawCode?.trim();
  if (!code) return null;

  // 1) Find by referralCode (case-insensitive)
  let user = await User.findOne({
    referralCode: code.toUpperCase(),
  });

  // 2) Find by 24-character ObjectId
  if (!user && /^[0-9a-fA-F]{24}$/.test(code)) {
    user = await User.findById(code);
  }

  return user;
};

const distributeCommissions = async (activatedUser, amount) => {
  try {
    const directSponsorId = activatedUser.referredBy;
    if (!directSponsorId) return;

    // 1) Direct Sponsor Referral Income (10%)
    const directSponsor = await User.findById(directSponsorId);
    if (directSponsor) {
      const refComm = Number((amount * 0.1).toFixed(2));
      directSponsor.referralEarnings += refComm;
      directSponsor.totalEarnings += refComm;
      directSponsor.balance += refComm;
      await directSponsor.save();

      await Transaction.create({
        user: directSponsor._id,
        amount: refComm,
        type: 'referral_income',
        status: 'completed',
        description: `Direct Referral Income from activation of ${activatedUser.name} (${activatedUser.referralCode || 'N/A'})`,
      });
      console.log(`MLM Referral Commission distributed: ₹${refComm} credited to Sponsor ${directSponsor._id}`);
    }

    // 2) Level Earnings (Level 2: 3%, Level 3: 2%, Level 4: 1%, Level 5: 0.5%)
    let currentParentId = directSponsor ? directSponsor.referredBy : null;
    const levelPercentages = [0.03, 0.02, 0.01, 0.005];

    for (let i = 0; i < levelPercentages.length && currentParentId; i++) {
      const parent = await User.findById(currentParentId);
      if (!parent) break;

      const levelComm = Number((amount * levelPercentages[i]).toFixed(2));
      parent.levelEarnings += levelComm;
      parent.totalEarnings += levelComm;
      parent.balance += levelComm;
      await parent.save();

      await Transaction.create({
        user: parent._id,
        amount: levelComm,
        type: 'level_income',
        status: 'completed',
        description: `Level ${i + 2} Income from activation of ${activatedUser.name} (${activatedUser.referralCode || 'N/A'})`,
      });
      console.log(`MLM Level ${i + 2} Commission distributed: ₹${levelComm} credited to Parent ${parent._id}`);

      currentParentId = parent.referredBy;
    }
  } catch (err) {
    console.error("Error distributing MLM commissions:", err);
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
      targetUserId,
    } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ success: false, message: "Payment details missing" });
    }

    if (!amount || Number(amount) < 100) {
      return res.status(400).json({ success: false, message: "Valid activation amount is required (min ₹100)" });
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

    // Resolve who we are activating (default to self)
    let targetUser = await User.findById(req.user._id);
    if (!targetUser) {
      return res.status(404).json({ success: false, message: "Self user not found" });
    }

    if (targetUserId && targetUserId.trim() !== "" && targetUserId.trim() !== targetUser.referralCode && targetUserId.trim() !== targetUser._id.toString()) {
      const resolved = await resolveTargetUser(targetUserId);
      if (resolved) {
        targetUser = resolved;
      } else {
        return res.status(404).json({ success: false, message: "Target user not found" });
      }
    }

    if (targetUser.isActive) {
      return res.status(400).json({ success: false, message: `Account for ${targetUser.name} is already active` });
    }

    const paidAmount = Number(amount);

    const transaction = await recordTransaction({
      userId: targetUser._id,
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      signature: razorpay_signature,
      amount: paidAmount,
      type: "activation",
      description: packageType
        ? `Account activation — ${packageType} package (paid via Gateway)`
        : "Account activation (paid via Gateway)",
      metadata: { 
        packageType: packageType || null, 
        method: "razorpay", 
        activatedBy: req.user._id 
      },
    });

    targetUser.isActive = true;
    targetUser.activatedAt = new Date();
    targetUser.balance += paidAmount;
    await targetUser.save();

    // Distribute direct referral and level commission commissions
    await distributeCommissions(targetUser, paidAmount);

    res.status(200).json({
      success: true,
      message: `Account activated successfully for ${targetUser.name}`,
      data: {
        user: {
          _id: targetUser._id,
          isActive: targetUser.isActive,
          balance: targetUser.balance,
          activatedAt: targetUser.activatedAt,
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

const activateWithBalance = async (req, res) => {
  try {
    const { amount, packageType, targetUserId } = req.body;
    
    if (!amount || Number(amount) < 100) {
      return res.status(400).json({ success: false, message: "Valid activation amount is required (min ₹100)" });
    }

    const paidAmount = Number(amount);
    
    // 1) Find paying user
    const payingUser = await User.findById(req.user._id);
    if (!payingUser) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    if (payingUser.balance < paidAmount) {
      return res.status(400).json({ success: false, message: "Insufficient balance in your wallet to activate" });
    }

    // 2) Resolve who we are activating (default to self)
    let targetUser = payingUser;
    if (targetUserId && targetUserId.trim() !== "" && targetUserId.trim() !== payingUser.referralCode && targetUserId.trim() !== payingUser._id.toString()) {
      const resolved = await resolveTargetUser(targetUserId);
      if (resolved) {
        targetUser = resolved;
      } else {
        return res.status(404).json({ success: false, message: "Target user not found" });
      }
    }

    if (targetUser.isActive) {
      return res.status(400).json({ success: false, message: `Account for ${targetUser.name} is already active` });
    }

    // 3) Deduct paying user balance
    payingUser.balance -= paidAmount;
    await payingUser.save();

    // 4) Activate target user
    targetUser.isActive = true;
    targetUser.activatedAt = new Date();
    // In balance activation, target user gets the paid amount as their active investment balance
    targetUser.balance += paidAmount;
    await targetUser.save();

    // 5) Create transaction
    const transaction = await Transaction.create({
      user: targetUser._id,
      amount: paidAmount,
      type: "activation",
      status: "completed",
      description: packageType
        ? `Account activation — ${packageType} package (paid via Wallet Balance)`
        : "Account activation (paid via Wallet Balance)",
      metadata: {
        packageType: packageType || null,
        method: "wallet_balance",
        activatedBy: payingUser._id
      }
    });

    // 6) Distribute direct referral and level commission commissions
    await distributeCommissions(targetUser, paidAmount);

    res.status(200).json({
      success: true,
      message: `Account activated successfully for ${targetUser.name} using wallet balance!`,
      data: {
        user: {
          _id: targetUser._id,
          isActive: targetUser.isActive,
          balance: targetUser.balance,
          activatedAt: targetUser.activatedAt,
        },
        transaction,
      },
    });
  } catch (error) {
    console.error("activateWithBalance error:", error);
    res.status(500).json({ success: false, message: error.message || "Activation failed" });
  }
};

const createCryptoDeposit = async (req, res) => {
  try {
    const { amount, txHash, network } = req.body;

    if (!amount || Number(amount) <= 0) {
      return res.status(400).json({ success: false, message: "Valid deposit amount is required" });
    }
    if (!txHash || txHash.trim().length < 10) {
      return res.status(400).json({ success: false, message: "A valid Transaction Hash (TxID) is required" });
    }

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // Check if txHash has already been submitted
    const existing = await Transaction.findOne({ "metadata.txHash": txHash });
    if (existing) {
      return res.status(400).json({ success: false, message: "This Transaction Hash has already been submitted" });
    }

    const transaction = await Transaction.create({
      user: user._id,
      amount: Number(amount),
      type: "deposit",
      status: "pending",
      description: `Crypto Deposit (${network || 'USDT-TRC20'}) - Pending Verification`,
      metadata: {
        method: "crypto",
        txHash: txHash.trim(),
        network: network || "USDT-TRC20"
      }
    });

    res.status(200).json({
      success: true,
      message: "Crypto deposit submitted for verification! It will reflect in your balance once confirmed.",
      transaction
    });
  } catch (err) {
    console.error("createCryptoDeposit error:", err);
    res.status(500).json({ success: false, message: err.message || "Failed to submit deposit" });
  }
};

module.exports = {
  createOrder,
  verifyPayment,
  verifyDeposit,
  activateWithBalance,
  createCryptoDeposit,
};
