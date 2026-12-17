import {
  enrollStudent,
  getMyCourses
} from "../services/enrollment.service.js";

// Enroll student
export const enrollStudentController = async (req, res, next) => {
  try {
    const enrollment = await enrollStudent(
      req.user._id,
      req.body.courseId
    );

    return res.status(201).json({
      success: true,
      message: "Enrolled successfully",
      data: enrollment
    });
  } catch (error) {
    next(error);
  }
};

// Get my enrolled courses
export const getMyCoursesController = async (req, res, next) => {
  try {
    const courses = await getMyCourses(req.user._id);

    return res.status(200).json({
      success: true,
      message: "Enrolled courses fetched successfully",
      data: courses
    });
  } catch (error) {
    next(error);
  }
};