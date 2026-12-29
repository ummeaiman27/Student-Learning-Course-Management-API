
const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');

const enrollInCourseService = async (studentId, courseId) => {
    const course = await Course.findById(courseId);

    if (!course) {
        return {
            courseNotFound: true
        };
    }

    const existingEnrollment = await Enrollment.findOne({
        student: studentId,
        course: courseId
    });

    if (existingEnrollment) {
        return {
            alreadyEnrolled: true
        };
    }

    const enrollment = await Enrollment.create({
        student: studentId,
        course: courseId
    });

    return {
        enrollment
    };
};

const getMyEnrollmentsService = async (studentId) => {
    const enrollments = await Enrollment.find({
        student: studentId
    }).populate('course');

    return enrollments;
};

const getCourseEnrollmentsService = async (courseId) => {
    const course = await Course.findById(courseId);

    if (!course) {
        return {
            courseNotFound: true
        };
    }

    const enrollments = await Enrollment.find({
        course: courseId
    }).populate('student', 'name email');

    return {
        enrollments
    };
};

module.exports = {
    enrollInCourseService,
    getMyEnrollmentsService,
    getCourseEnrollmentsService
};
