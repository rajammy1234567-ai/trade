const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: [true, 'Transaction must belong to a user']
    },
    amount: {
        type: Number,
        required: [true, 'Please provide transaction amount']
    },
    orderId: String,

    paymentId: String,

    signature: String,
    type: {
        type: String,
        enum: ['deposit', 'withdrawal', 'referral_income', 'level_income', 'cashback_income', 'reward', 'incentive'],
        required: [true, 'Please provide transaction type']
    },
    status: {
        type: String,
        enum: ['pending', 'completed', 'failed', 'rejected'],
        default: 'pending'
    },
    description: String,
    metadata: {
        fromUser: {
            type: mongoose.Schema.ObjectId,
            ref: 'User'
        },
        level: Number,
        txHash: String, // For blockchain transactions
        method: String // USDT, BTC, etc.
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Transaction = mongoose.model('Transaction', transactionSchema);
module.exports = Transaction;
