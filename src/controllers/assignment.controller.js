import {
  createAssignment,
  getAssignmentById
} from "../services/assignment.service.js";

// Create assignment
export const createAssignmentController = async (req, res, next) => {
  try {
    const assignment = await createAssignment(
      req.body,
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