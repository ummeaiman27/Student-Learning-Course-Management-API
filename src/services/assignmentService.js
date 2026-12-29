
const Assignment = require('../models/Assignment');
const Course = require('../models/Course');
const Lesson = require('../models/Lesson');

const createAssignmentService = async (assignmentData) => {
    const course = await Course.findById(assignmentData.courseId);

    if (!course) {
        return {
            courseNotFound: true
        };
    }

    const lesson = await Lesson.findOne({
        _id: assignmentData.lessonId,
        course: assignmentData.courseId
    });

    if (!lesson) {
        return {
            lessonNotFound: true
        };
    }

    const assignment = await Assignment.create({
        course: assignmentData.courseId,
        lesson: assignmentData.lessonId,
        title: assignmentData.title,
        description: assignmentData.description,
        dueDate: assignmentData.dueDate,
        totalMarks: assignmentData.totalMarks
    });

    return {
        assignment
    };
};

const getCourseAssignmentsService = async (courseId) => {
    const course = await Course.findById(courseId);

    if (!course) {
        return {
            courseNotFound: true
        };
    }

    const assignments = await Assignment.find({
        course: courseId
    }).populate('lesson', 'title order');

    return {
        assignments
    };
};

module.exports = {
    createAssignmentService,
    getCourseAssignmentsService
};
