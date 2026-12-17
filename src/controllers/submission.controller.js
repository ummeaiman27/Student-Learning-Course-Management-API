import {
  submitAssignment,
  reviewSubmission
} from "../services/submission.service.js";

// Submit assignment
export const submitAssignmentController = async (req, res, next) => {
  try {
    const submission = await submitAssignment(
      req.body.assignmentId,
      req.user._id,
      req.body.content
    );

    return res.status(201).json({
      success: true,
      message: "Assignment submitted successfully",
      data: submission
    });
  } catch (error) {
    next(error);
  }
};

// Review submission
export const reviewSubmissionController = async (req, res, next) => {
  try {
    const submission = await reviewSubmission(
      req.params.id,
      req.user._id,
      req.body.marks,
      req.body.feedback
    );

    return res.status(200).json({
      success: true,
      message: "Submission reviewed successfully",
      data: submission
    });
  } catch (error) {
    next(error);
  }
};