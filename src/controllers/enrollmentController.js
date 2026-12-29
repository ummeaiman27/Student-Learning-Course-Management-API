
const mongoose = require('mongoose');

const {
    enrollInCourseService,
    getMyEnrollmentsService,
    getCourseEnrollmentsService
} = require('../services/enrollmentService');

const enrollInCourse = async (req, res) => {
    try {
        const { courseId } = req.body;

        if (!courseId || !mongoose.Types.ObjectId.isValid(courseId)) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid course ID'
            });
        }

        const result = await enrollInCourseService(
            req.user.id,
            courseId
        );

        if (result.courseNotFound) {
            return res.status(404).json({
                success: false,
                message: 'Course not found'
            });
        }

        if (result.alreadyEnrolled) {
            return res.status(409).json({
                success: false,
                message: 'You are already enrolled in this course'
            });
        }

        res.status(201).json({
            success: true,
            message: 'Enrolled in course successfully',
            data: result.enrollment
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: 'You are already enrolled in this course'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Error enrolling in course'
        });
    }
};

const getMyEnrollments = async (req, res) => {
    try {
        const enrollments = await getMyEnrollmentsService(req.user.id);

        res.status(200).json({
            success: true,
            message: 'Enrolled courses retrieved successfully',
            count: enrollments.length,
            data: enrollments
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error retrieving enrolled courses'
        });
    }
};

const getCourseEnrollments = async (req, res) => {
    try {
        const { courseId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(courseId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid course ID'
            });
        }

        const result = await getCourseEnrollmentsService(courseId);

        if (result.courseNotFound) {
            return res.status(404).json({
                success: false,
                message: 'Course not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Course enrollments retrieved successfully',
            count: result.enrollments.length,
            data: result.enrollments
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error retrieving course enrollments'
        });
    }
};

module.exports = {
    enrollInCourse,
    getMyEnrollments,
    getCourseEnrollments
};
