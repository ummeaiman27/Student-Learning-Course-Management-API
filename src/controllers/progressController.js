
const mongoose = require('mongoose');

const {
    completeLessonService,
    getMyProgressService
} = require('../services/progressService');

const completeLesson = async (req, res) => {
    try {
        const { courseId, lessonId } = req.params;

        if (
            !mongoose.Types.ObjectId.isValid(courseId) ||
            !mongoose.Types.ObjectId.isValid(lessonId)
        ) {
            return res.status(400).json({
                success: false,
                message: 'Invalid course ID or lesson ID'
            });
        }

        const result = await completeLessonService(
            req.user.id,
            courseId,
            lessonId
        );

        if (result.courseNotFound) {
            return res.status(404).json({
                success: false,
                message: 'Course not found'
            });
        }

        if (result.lessonNotFound) {
            return res.status(404).json({
                success: false,
                message: 'Lesson not found in this course'
            });
        }

        if (result.notEnrolled) {
            return res.status(403).json({
                success: false,
                message: 'You must enroll in this course to track progress'
            });
        }

        if (result.noLessons) {
            return res.status(400).json({
                success: false,
                message: 'No lessons available in this course'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Lesson marked as completed',
            data: result.progress
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating student progress'
        });
    }
};

const getMyProgress = async (req, res) => {
    try {
        const progress = await getMyProgressService(req.user.id);

        res.status(200).json({
            success: true,
            message: 'Student progress retrieved successfully',
            count: progress.length,
            data: progress
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error retrieving student progress'
        });
    }
};

module.exports = {
    completeLesson,
    getMyProgress
};
