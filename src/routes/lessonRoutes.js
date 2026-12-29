const express = require('express');

const router = express.Router();

const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const validateMiddleware = require('../middlewares/validateMiddleware');

const {
    createLesson,
    getCourseLessons
} = require('../controllers/lessonController');

const {
    createLessonSchema,
    courseIdParamSchema
} = require('../validators/lessonValidator');


router.post(
    '/',
    authMiddleware,
    roleMiddleware('instructor', 'admin'),
    validateMiddleware(createLessonSchema),
    createLesson
);

router.get(
    '/course/:courseId',
    authMiddleware,
    roleMiddleware('student', 'instructor', 'admin'),
    validateMiddleware(courseIdParamSchema, 'params'),
    getCourseLessons
);

module.exports = router;