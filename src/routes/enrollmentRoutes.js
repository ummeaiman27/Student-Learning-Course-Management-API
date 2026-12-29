const express = require('express');

const router = express.Router();

const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const validateMiddleware = require('../middlewares/validateMiddleware');

const {
    enrollInCourse,
    getMyEnrollments,
    getCourseEnrollments
} = require('../controllers/enrollmentController');

const {
    enrollInCourseSchema,
    courseIdParamSchema
} = require('../validators/enrollmentValidator');

router.post(
    '/',
    authMiddleware,
    roleMiddleware('student'),
    validateMiddleware(enrollInCourseSchema),
    enrollInCourse
);

router.get(
    '/my-courses',
    authMiddleware,
    roleMiddleware('student'),
    getMyEnrollments
);

router.get(
    '/course/:courseId',
    authMiddleware,
    roleMiddleware('instructor', 'admin'),
    validateMiddleware(courseIdParamSchema, 'params'),
    getCourseEnrollments
);

module.exports = router;