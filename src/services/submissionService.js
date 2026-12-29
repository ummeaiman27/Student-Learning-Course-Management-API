
const Submission = require('../models/Submission');
const Assignment = require('../models/Assignment');
const Enrollment = require('../models/Enrollment');


const createSubmissionService = async (assignmentId, studentId, content) => {
    const assignment = await Assignment.findById(assignmentId);

    if (!assignment) {
        return {
            assignmentNotFound: true
        };
    }

    const enrollment = await Enrollment.findOne({
        student: studentId,
        course: assignment.course
    });

    if (!enrollment) {
        return {
            notEnrolled: true
        };
    }

    if (new Date() > assignment.dueDate) {
        return {
            deadlinePassed: true
        };
    }

    const submission = await Submission.create({
        assignment: assignmentId,
        student: studentId,
        content
    });

    return {
        submission
    };
};

const getAssignmentSubmissionsService = async (assignmentId) => {
    const assignment = await Assignment.findById(assignmentId);

    if (!assignment) {
        return {
            assignmentNotFound: true
        };
    }

    const submissions = await Submission.find({
        assignment: assignmentId
    }).populate('student', 'name email');

    return {
        submissions
    };
};

const reviewSubmissionService = async (submissionId, marks, feedback) => {
    const submission = await Submission.findById(submissionId)
        .populate('assignment');

    if (!submission) {
        return {
            submissionNotFound: true
        };
    }

    if (!submission.assignment) {
        return {
            assignmentNotFound: true
        };
    }

    if (
        !Number.isFinite(marks) ||
        marks < 0 ||
        marks > submission.assignment.totalMarks
    ) {
        return {
            invalidMarks: true,
            totalMarks: submission.assignment.totalMarks
        };
    }

    submission.marks = marks;
    submission.feedback = feedback || null;
    submission.status = 'graded';

    await submission.save();

    return {
        submission
    };
};

const getMyResultsService = async (studentId) => {
    const submissions = await Submission.find({
        student: studentId
    })
        .populate('assignment', 'title description totalMarks')
        .sort({ submittedAt: -1 });

    return submissions;
};

module.exports = {
    createSubmissionService,
    getAssignmentSubmissionsService,
    reviewSubmissionService,
    getMyResultsService
};
