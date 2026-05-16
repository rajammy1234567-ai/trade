const User = require('../models/User');

exports.updateMe = async (req, res, next) => {
    try {
        // 1) Create error if user POSTs password data
        if (req.body.password) {
            return res.status(400).json({ message: 'This route is not for password updates. Please use /updateMyPassword.' });
        }

        // 2) Filtered out unwanted fields names that are not allowed to be updated
        const filteredBody = {};
        const allowedFields = ['name', 'mobileNumber', 'walletAddress'];
        Object.keys(req.body).forEach(el => {
            if (allowedFields.includes(el)) filteredBody[el] = req.body[el];
        });

        // 3) Update user document
        const updatedUser = await User.findByIdAndUpdate(req.user.id, filteredBody, {
            new: true,
            runValidators: true
        });

        res.status(200).json({
            status: 'success',
            data: {
                user: updatedUser
            }
        });
    } catch (err) {
        next(err);
    }
};

exports.updatePassword = async (req, res, next) => {
    try {
        // 1) Get user from collection
        const user = await User.findById(req.user.id).select('+password');

        // 2) Check if posted current password is correct
        if (!(await user.correctPassword(req.body.currentPassword, user.password))) {
            return res.status(401).json({ message: 'Your current password is wrong' });
        }

        // 3) If so, update password
        user.password = req.body.newPassword;
        await user.save();

        res.status(200).json({
            status: 'success',
            message: 'Password updated successfully'
        });
    } catch (err) {
        next(err);
    }
};
