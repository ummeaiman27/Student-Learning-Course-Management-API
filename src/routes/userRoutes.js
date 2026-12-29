const express = require('express');
const router = express.Router();

const authMiddleware = require('../middlewares/authMiddleware');
const validateMiddleware = require('../middlewares/validateMiddleware');

const {
    updateProfileSchema
} = require('../validators/userValidator');

const {
    getMyProfile,
    updateMyProfile
} = require('../controllers/userController');


router.get('/profile', authMiddleware, getMyProfile);

router.patch(
    '/profile',
    authMiddleware,
    validateMiddleware(updateProfileSchema),
    updateMyProfile
);

module.exports = router;