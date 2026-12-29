const express = require('express');
const router = express.Router();

const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const validateMiddleware = require('../middlewares/validateMiddleware');

const {
    createCourse,
    getAllCourses,
    getCourseById,
    updateCourse,
    deleteCourse
} = require('../controllers/courseController');

const {
    createCourseSchema,
    updateCourseSchema,
    courseIdParamSchema
} = require('../validators/courseValidator');

router.post(
    '/',
    authMiddleware,
    roleMiddleware('instructor', 'admin'),
    validateMiddleware(createCourseSchema),
    createCourse
);


router.get('/', authMiddleware, getAllCourses);

router.get(
    '/:id',
    authMiddleware,
    validateMiddleware(courseIdParamSchema, 'params'),
    getCourseById
);

router.patch(
    '/:id',
    authMiddleware,
    roleMiddleware('instructor', 'admin'),
    validateMiddleware(courseIdParamSchema, 'params'),
    validateMiddleware(updateCourseSchema),
    updateCourse
);

router.delete(
    '/:id',
    authMiddleware,
    roleMiddleware('instructor', 'admin'),
    validateMiddleware(courseIdParamSchema, 'params'),
    deleteCourse
);

module.exports = router;