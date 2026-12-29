const express = require('express');

const router = express.Router();

const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const validateMiddleware = require('../middlewares/validateMiddleware');

const {
    createAssignment,
    getCourseAssignments
} = require('../controllers/assignmentController');

const {
    createAssignmentSchema,
    courseIdParamSchema
} = require('../validators/assignmentValidator');

router.post(
    '/',
    authMiddleware,
    roleMiddleware('instructor', 'admin'),
    validateMiddleware(createAssignmentSchema),
    createAssignment
);

router.get(
    '/course/:courseId',
    authMiddleware,
    roleMiddleware('student', 'instructor', 'admin'),
    validateMiddleware(courseIdParamSchema, 'params'),
    getCourseAssignments
);

module.exports = router;