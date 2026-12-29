const express = require('express');

const router = express.Router();

const {
    registerUser,
    loginUser
} = require('../controllers/authController');

const validateMiddleware = require('../middlewares/validateMiddleware');

const {
    registerSchema,
    loginSchema
} = require('../validators/authValidator');


router.post(
    '/register',
    validateMiddleware(registerSchema),
    registerUser
);

router.post(
    '/login',
    validateMiddleware(loginSchema),
    loginUser
);

module.exports = router;