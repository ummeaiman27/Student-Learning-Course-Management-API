
const Progress = require('../models/Progress');
const Course = require('../models/Course');
const Lesson = require('../models/Lesson');
const Enrollment = require('../models/Enrollment');

const completeLessonService = async (studentId, courseId, lessonId) => {
    const course = await Course.findById(courseId);

    if (!course) {
        return { courseNotFound: true };
    }

    const lesson = await Lesson.findOne({
        _id: lessonId,
        course: courseId
    });

    if (!lesson) {
        return { lessonNotFound: true };
    }

    const enrollment = await Enrollment.findOne({
        student: studentId,
        course: courseId
    });

    if (!enrollment) {
        return { notEnrolled: true };
    }

    const totalLessons = await Lesson.countDocuments({
        course: courseId
    });

    if (totalLessons === 0) {
        return { noLessons: true };
    }

    let progress = await Progress.findOne({
        student: studentId,
        course: courseId
    });

    if (!progress) {
        progress = new Progress({
            student: studentId,
            course: courseId,
            completedLessons: []
        });
    }

    const alreadyCompleted = progress.completedLessons.some(
        id => id.toString() === lessonId
    );

    if (!alreadyCompleted) {
        progress.completedLessons.push(lessonId);
    }

    progress.totalLessons = totalLessons;

    progress.progressPercentage = Math.min(
        100,
        Math.round(
            (progress.completedLessons.length / totalLessons) * 100
        )
    );

    await progress.save();

    return { progress };
};

const getMyProgressService = async (studentId) => {
    const progress = await Progress.find({
        student: studentId
    })
        .populate('course', 'title description')
        .populate('completedLessons', 'title order')
        .sort({ updatedAt: -1 });

    return progress;
};

module.exports = {
    completeLessonService,
    getMyProgressService
};
