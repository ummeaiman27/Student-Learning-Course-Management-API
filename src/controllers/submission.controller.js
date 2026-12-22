import {
  submitAssignment,
  reviewSubmission,
  getAssignmentSubmissions,
  getMyResults
} from "../services/submission.service.js";

// Submit assignment
export const submitAssignmentController = async (req, res, next) => {
  try {
    const assignmentId = req.params.id || req.body.assignmentId;

    const submission = await submitAssignment(
      assignmentId,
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

// Get assignment submissions
export const getAssignmentSubmissionsController = async (req, res, next) => {
  try {
    const assignmentId = req.params.id || req.params.assignmentId;

    const submissions = await getAssignmentSubmissions(
      assignmentId,
      req.user._id
    );

    return res.status(200).json({
      success: true,
      message: "Assignment submissions fetched successfully",
      data: submissions
    });
  } catch (error) {
    next(error);
  }
};

// Get logged-in student's results
export const getMyResultsController = async (req, res, next) => {
  try {
    const results = await getMyResults(req.user._id);

    return res.status(200).json({
      success: true,
      message: "Your results fetched successfully",
      data: results
    });
  } catch (error) {
    next(error);
  }
};