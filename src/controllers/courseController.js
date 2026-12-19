
const Course = require('../models/Course');

// Create a new course
const createCourse = async (req, res) => {
    try {
        const { title, description, instructor } = req.body;

        if (!title || !description || !instructor) {
            return res.status(400).json({
                success: false,
                message: 'Please provide title, description and instructor'
            });
        }

        const newCourse = await Course.create({
            title,
            description,
            instructor
        });

        res.status(201).json({
            success: true,
            message: 'Course created successfully',
            data: newCourse
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error creating course',
            error: error.message
        });
    }
};

// Get all courses
const getAllCourses = async (req, res) => {
    try {
        const courses = await Course.find();

        res.status(200).json({
            success: true,
            message: 'Courses retrieved successfully',
            data: courses,
            count: courses.length
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error retrieving courses',
            error: error.message
        });
    }
};

// Get course by ID
const getCourseById = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: 'Course not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Course retrieved successfully',
            data: course
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error retrieving course',
            error: error.message
        });
    }
};

// Update course
const updateCourse = async (req, res) => {
    try {
        const { title, description, instructor } = req.body;

        if (!title && !description && !instructor) {
            return res.status(400).json({
                success: false,
                message: 'Please provide data to update'
            });
        }

        const updatedCourse = await Course.findByIdAndUpdate(
            req.params.id,
            { title, description, instructor },
            { new: true, runValidators: true }
        );

        if (!updatedCourse) {
            return res.status(404).json({
                success: false,
                message: 'Course not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Course updated successfully',
            data: updatedCourse
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating course',
            error: error.message
        });
    }
};

// Delete course
const deleteCourse = async (req, res) => {
    try {
        const deletedCourse = await Course.findByIdAndDelete(req.params.id);

        if (!deletedCourse) {
            return res.status(404).json({
                success: false,
                message: 'Course not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Course deleted successfully',
            data: deletedCourse
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting course',
            error: error.message
        });
    }
};

module.exports = {
    createCourse,
    getAllCourses,
    getCourseById,
    updateCourse,
    deleteCourse
};
