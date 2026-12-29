
const {
    createCourseService,
    getAllCoursesService,
    getCourseByIdService,
    updateCourseService,
    deleteCourseService
} = require('../services/courseService');

const createCourse = async (req, res) => {
    try {
        const { title, description, instructor } = req.body;

        if (!title || !description || !instructor) {
            return res.status(400).json({
                success: false,
                message: 'Please provide title, description and instructor'
            });
        }

        const newCourse = await createCourseService({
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
            message: 'Error creating course'
        });
    }
};

const getAllCourses = async (req, res) => {
    try {
        const courses = await getAllCoursesService();

        res.status(200).json({
            success: true,
            message: 'Courses retrieved successfully',
            data: courses,
            count: courses.length
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error retrieving courses'
        });
    }
};

const getCourseById = async (req, res) => {
    try {
        const course = await getCourseByIdService(req.params.id);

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
            message: 'Error retrieving course'
        });
    }
};

const updateCourse = async (req, res) => {
    try {
        const { title, description, instructor } = req.body;

        if (!title && !description && !instructor) {
            return res.status(400).json({
                success: false,
                message: 'Please provide data to update'
            });
        }

        const updatedCourse = await updateCourseService(
            req.params.id,
            { title, description, instructor }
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
            message: 'Error updating course'
        });
    }
};

const deleteCourse = async (req, res) => {
    try {
        const deletedCourse = await deleteCourseService(req.params.id);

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
            message: 'Error deleting course'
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
