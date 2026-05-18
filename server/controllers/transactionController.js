const mongoose = require('mongoose');
const Transaction = require('../models/Transaction');

const normalizeTransaction = (doc) => ({
    _id: doc._id,
    user: doc.user,
    amount: doc.amount,
    orderId: doc.orderId,
    paymentId: doc.paymentId,
    type: doc.type || 'deposit',
    status: doc.status === 'success' ? 'completed' : doc.status,
    description: doc.description || (doc.type === 'activation' ? 'Account activation' : 'Deposit'),
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
});

exports.getTransactionHistory = async (req, res) => {
    try {
        const { type, status, days = 'all' } = req.query;
        const userId = new mongoose.Types.ObjectId(req.user._id);

        const query = {
            $or: [
                { user: userId },
                { userId: userId },
            ],
        };

        if (type) query.type = type;
        if (status) query.status = status;

        if (days !== 'all') {
            const dateLimit = new Date();
            dateLimit.setDate(dateLimit.getDate() - parseInt(days, 10));
            query.createdAt = { $gte: dateLimit };
        }

        const transactions = await Transaction.find(query)
            .sort({ createdAt: -1 })
            .lean();

        const normalized = transactions.map(normalizeTransaction);

        res.status(200).json({
            success: true,
            count: normalized.length,
            transactions: normalized,
        });
    } catch (error) {
        console.error('getTransactionHistory error:', error);
        res.status(500).json({
            success: false,
            message: 'Server Error',
        });
    }
};
