
const mongoose = require('mongoose');
const Enrollment = require('../models/Enrollment');

const {
    createAssignmentService,
    getCourseAssignmentsService
} = require('../services/assignmentService');

const createAssignment = async (req, res) => {
    try {
        const {
            courseId,
            lessonId,
            title,
            description,
            dueDate,
            totalMarks
        } = req.body;

        if (
            !mongoose.Types.ObjectId.isValid(courseId) ||
            !mongoose.Types.ObjectId.isValid(lessonId)
        ) {
            return res.status(400).json({
                success: false,
                message: 'Please provide valid course and lesson IDs'
            });
        }

        const result = await createAssignmentService({
            courseId,
            lessonId,
            title,
            description,
            dueDate,
            totalMarks
        });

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

        res.status(201).json({
            success: true,
            message: 'Assignment created successfully',
            data: result.assignment
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error creating assignment'
        });
    }
};

const getCourseAssignments = async (req, res) => {
    try {
        const { courseId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(courseId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid course ID'
            });
        }

        // Check student enrollment
        if (req.user.role === 'student') {
            const enrollment = await Enrollment.findOne({
                student: req.user.id,
                course: courseId
            });

            if (!enrollment) {
                return res.status(403).json({
                    success: false,
                    message: 'You must enroll in this course to access assignments'
                });
            }
        }

        const result = await getCourseAssignmentsService(courseId);

        if (result.courseNotFound) {
            return res.status(404).json({
                success: false,
                message: 'Course not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Assignments retrieved successfully',
            count: result.assignments.length,
            data: result.assignments
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error retrieving course assignments'
        });
    }
};

module.exports = {
    createAssignment,
    getCourseAssignments
};
