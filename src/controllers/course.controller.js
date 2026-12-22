
import {
  createCourse,
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse
} from "../services/course.service.js";

// Create course
export const createCourseController = async (req, res, next) => {
  try {
    const course = await createCourse(req.body, req.user._id);

    return res.status(201).json({
      success: true,
      message: "Course created successfully",
      data: course
    });
  } catch (error) {
    next(error);
  }
};

// Get all courses with pagination
export const getAllCoursesController = async (req, res, next) => {
  try {
    const result = await getAllCourses(
      req.user,
      req.validatedQuery
    );

    return res.status(200).json({
      success: true,
      message: "Courses fetched successfully",
      data: result.courses,
      pagination: result.pagination
    });
  } catch (error) {
    next(error);
  }
};

// Get course by ID
export const getCourseByIdController = async (req, res, next) => {
  try {
    const course = await getCourseById(req.params.id, req.user);

    return res.status(200).json({
      success: true,
      message: "Course fetched successfully",
      data: course
    });
  } catch (error) {
    next(error);
  }
};

// Update course
export const updateCourseController = async (req, res, next) => {
  try {
    const course = await updateCourse(
      req.params.id,
      req.body,
      req.user._id
    );

    return res.status(200).json({
      success: true,
      message: "Course updated successfully",
      data: course
    });
  } catch (error) {
    next(error);
  }
};

// Delete course
export const deleteCourseController = async (req, res, next) => {
  try {
    await deleteCourse(req.params.id, req.user._id);

    return res.status(200).json({
      success: true,
      message: "Course deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};
