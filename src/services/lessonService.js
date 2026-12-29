
const Lesson = require('../models/Lesson');
const Course = require('../models/Course');

const createLessonService = async (lessonData) => {
    const course = await Course.findById(lessonData.courseId);

    if (!course) {
        return {
            courseNotFound: true
        };
    }

    const lesson = await Lesson.create({
        course: lessonData.courseId,
        title: lessonData.title,
        content: lessonData.content,
        videoUrl: lessonData.videoUrl,
        order: lessonData.order
    });

    return {
        lesson
    };
};

const getCourseLessonsService = async (courseId) => {
    const course = await Course.findById(courseId);

    if (!course) {
        return {
            courseNotFound: true
        };
    }

    const lessons = await Lesson.find({
        course: courseId
    }).sort({ order: 1 });

    return {
        lessons
    };
};

module.exports = {
    createLessonService,
    getCourseLessonsService
};
