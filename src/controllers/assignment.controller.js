import {
  createAssignment,
  getAssignmentById,
  getCourseAssignments
} from "../services/assignment.service.js";

// Create assignment
export const createAssignmentController = async (req, res, next) => {
  try {
    const assignmentData = {
      ...req.body,
      courseId: req.params.id || req.body.courseId
    };

    const assignment = await createAssignment(
      assignmentData,
      req.user._id
    );

    return res.status(201).json({
      success: true,
      message: "Assignment created successfully",
      data: assignment
    });
  } catch (error) {
    next(error);
  }
};

// Get assignment by ID
export const getAssignmentByIdController = async (req, res, next) => {
  try {
    const assignment = await getAssignmentById(
      req.params.id,
      req.user
    );

    return res.status(200).json({
      success: true,
      message: "Assignment fetched successfully",
      data: assignment
    });
  } catch (error) {
    next(error);
  }
};

// Get all assignments of a course
export const getCourseAssignmentsController = async (req, res, next) => {
  try {
    const courseId = req.params.id || req.params.courseId;

    const assignments = await getCourseAssignments(
      courseId,
      req.user
    );

    return res.status(200).json({
      success: true,
      message: "Course assignments fetched successfully",
      data: assignments
    });
  } catch (error) {
    next(error);
  }
};