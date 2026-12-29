const User = require('../models/User');

const getMyProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Profile retrieved successfully',
            data: user
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve profile'
        });
    }
};


const updateMyProfile = async (req, res) => {
    try {
        const { name, email } = req.body;

        const updates = {};

        if (name !== undefined) {
            updates.name = name;
        }

        if (email !== undefined) {
            updates.email = email;
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Please provide name or email to update'
            });
        }

        const user = await User.findByIdAndUpdate(
            req.user.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        ).select('-password');

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Profile updated successfully',
            data: user
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: 'Email is already registered'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Failed to update profile'
        });
    }
};


module.exports = {
    getMyProfile,
    updateMyProfile
};