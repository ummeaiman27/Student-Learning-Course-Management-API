
const mongoose = require('mongoose');

const {
    createSubmissionService,
    getAssignmentSubmissionsService,
    reviewSubmissionService,
    getMyResultsService
} = require('../services/submissionService');

const createSubmission = async (req, res, next) => {
    try {
        const { content } = req.body;
        const { assignmentId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(assignmentId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid assignment ID'
            });
        }

        if (typeof content !== 'string' || !content.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Submission content is required'
            });
        }

        const result = await createSubmissionService(
            assignmentId,
            req.user.id,
            content
        );

        if (result.assignmentNotFound) {
            return res.status(404).json({
                success: false,
                message: 'Assignment not found'
            });
        }

        if (result.notEnrolled) {
            return res.status(403).json({
                success: false,
                message: 'You must enroll in this course to submit assignments'
            });
        }

        if (result.deadlinePassed) {
            return res.status(400).json({
                success: false,
                message: 'Assignment submission deadline has passed'
            });
        }

        res.status(201).json({
            success: true,
            message: 'Assignment submitted successfully',
            data: result.submission
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: 'You have already submitted this assignment'
            });
        }

        next(error);
    }
};

const getAssignmentSubmissions = async (req, res, next) => {
    try {
        const { assignmentId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(assignmentId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid assignment ID'
            });
        }

        const result = await getAssignmentSubmissionsService(assignmentId);

        if (result.assignmentNotFound) {
            return res.status(404).json({
                success: false,
                message: 'Assignment not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Assignment submissions retrieved successfully',
            count: result.submissions.length,
            data: result.submissions
        });

    } catch (error) {
        next(error);
    }
};

const reviewSubmission = async (req, res, next) => {
    try {
        const { submissionId } = req.params;
        const { marks, feedback } = req.body;

        if (!mongoose.Types.ObjectId.isValid(submissionId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid submission ID'
            });
        }

        const result = await reviewSubmissionService(
            submissionId,
            marks,
            feedback
        );

        if (result.submissionNotFound) {
            return res.status(404).json({
                success: false,
                message: 'Submission not found'
            });
        }

        if (result.assignmentNotFound) {
            return res.status(404).json({
                success: false,
                message: 'Related assignment not found'
            });
        }

        if (result.invalidMarks) {
            return res.status(400).json({
                success: false,
                message: `Marks must be between 0 and ${result.totalMarks}`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Submission reviewed successfully',
            data: result.submission
        });

    } catch (error) {
        next(error);
    }
};

const getMyResults = async (req, res, next) => {
    try {
        const submissions = await getMyResultsService(req.user.id);

        res.status(200).json({
            success: true,
            message: 'Student results retrieved successfully',
            count: submissions.length,
            data: submissions
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    createSubmission,
    getAssignmentSubmissions,
    reviewSubmission,
    getMyResults
};
