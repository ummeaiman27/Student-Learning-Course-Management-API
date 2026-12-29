
const Course = require('../models/Course');

const createCourseService = async (courseData) => {
    const newCourse = await Course.create(courseData);
    return newCourse;
};

const getAllCoursesService = async () => {
    const courses = await Course.find();
    return courses;
};

const getCourseByIdService = async (id) => {
    const course = await Course.findById(id);
    return course;
};

const updateCourseService = async (id, courseData) => {
    const updatedCourse = await Course.findByIdAndUpdate(
        id,
        courseData,
        { new: true, runValidators: true }
    );

    return updatedCourse;
};

const deleteCourseService = async (id) => {
    const deletedCourse = await Course.findByIdAndDelete(id);
    return deletedCourse;
};

module.exports = {
    createCourseService,
    getAllCoursesService,
    getCourseByIdService,
    updateCourseService,
    deleteCourseService
};
