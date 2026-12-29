const express = require('express');

const router = express.Router();

const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const validateMiddleware = require('../middlewares/validateMiddleware');

const {
    completeLesson,
    getMyProgress
} = require('../controllers/progressController');

const {
    progressParamsSchema
} = require('../validators/progressValidator');

router.patch(
    '/courses/:courseId/lessons/:lessonId/complete',
    authMiddleware,
    roleMiddleware('student'),
    validateMiddleware(progressParamsSchema, 'params'),
    completeLesson
);

router.get(
    '/my-progress',
    authMiddleware,
    roleMiddleware('student'),
    getMyProgress
);

module.exports = router;