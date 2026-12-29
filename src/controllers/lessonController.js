
const mongoose = require('mongoose');
const Enrollment = require('../models/Enrollment');

const {
    createLessonService,
    getCourseLessonsService
} = require('../services/lessonService');

const createLesson = async (req, res) => {
    try {
        const { courseId, title, content, videoUrl, order } = req.body;

        if (!mongoose.Types.ObjectId.isValid(courseId)) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid course ID'
            });
        }

        const result = await createLessonService({
            courseId,
            title,
            content,
            videoUrl,
            order
        });

        if (result.courseNotFound) {
            return res.status(404).json({
                success: false,
                message: 'Course not found'
            });
        }

        res.status(201).json({
            success: true,
            message: 'Lesson created successfully',
            data: result.lesson
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: 'A lesson with this order already exists in this course'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Error creating lesson'
        });
    }
};

const getCourseLessons = async (req, res) => {
    try {
        const { courseId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(courseId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid course ID'
            });
        }

        if (req.user.role === 'student') {
            const enrollment = await Enrollment.findOne({
                student: req.user.id,
                course: courseId
            });

            if (!enrollment) {
                return res.status(403).json({
                    success: false,
                    message: 'You must enroll in this course to access its lessons'
                });
            }
        }

        const result = await getCourseLessonsService(courseId);

        if (result.courseNotFound) {
            return res.status(404).json({
                success: false,
                message: 'Course not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Lessons retrieved successfully',
            count: result.lessons.length,
            data: result.lessons
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error retrieving course lessons'
        });
    }
};

module.exports = {
    createLesson,
    getCourseLessons
};
