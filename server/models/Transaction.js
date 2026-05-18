const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'Transaction must belong to a user'],
        index: true,
    },
    amount: {
        type: Number,
        required: [true, 'Please provide transaction amount'],
    },
    orderId: String,
    paymentId: {
        type: String,
        index: true,
        sparse: true,
    },
    signature: String,
    type: {
        type: String,
        enum: ['deposit', 'activation', 'withdrawal', 'referral_income', 'level_income', 'cashback_income', 'reward', 'incentive'],
        required: [true, 'Please provide transaction type'],
    },
    status: {
        type: String,
        enum: ['pending', 'completed', 'failed', 'rejected', 'success'],
        default: 'completed',
    },
    description: String,
    metadata: {
        type: mongoose.Schema.Types.Mixed,
        default: {},
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const Transaction = mongoose.model('Transaction', transactionSchema);
module.exports = Transaction;
