
import Submission from "../models/Submission.js";
import Assignment from "../models/Assignment.js";
import Enrollment from "../models/Enrollment.js";
import Course from "../models/Course.js";

// Submit assignment
export const submitAssignment = async (assignmentId, studentId, content) => {
  const assignment = await Assignment.findById(assignmentId);

  if (!assignment) {
    const error = new Error("Assignment not found");
    error.statusCode = 404;
    error.code = "ASSIGNMENT_NOT_FOUND";
    throw error;
  }

  // Check active enrollment
  const enrollment = await Enrollment.findOne({
    studentId,
    courseId: assignment.courseId,
    status: "active"
  });

  if (!enrollment) {
    const error = new Error("You are not actively enrolled in this course");
    error.statusCode = 403;
    error.code = "NOT_ENROLLED";
    throw error;
  }

  // Check deadline
  if (new Date() > new Date(assignment.dueDate)) {
    const error = new Error("Assignment deadline has passed");
    error.statusCode = 400;
    error.code = "DEADLINE_PASSED";
    throw error;
  }

  // Check duplicate submission
  const existingSubmission = await Submission.findOne({
    assignmentId,
    studentId
  });

  if (existingSubmission) {
    const error = new Error("You have already submitted this assignment");
    error.statusCode = 409;
    error.code = "ALREADY_SUBMITTED";
    throw error;
  }

  const submission = await Submission.create({
    assignmentId,
    studentId,
    content
  });

  return submission;
};

// Review submission
export const reviewSubmission = async (
  submissionId,
  instructorId,
  marks,
  feedback
) => {
  const submission = await Submission.findById(submissionId);

  if (!submission) {
    const error = new Error("Submission not found");
    error.statusCode = 404;
    error.code = "SUBMISSION_NOT_FOUND";
    throw error;
  }

  const assignment = await Assignment.findById(submission.assignmentId);

  if (!assignment) {
    const error = new Error("Assignment not found");
    error.statusCode = 404;
    error.code = "ASSIGNMENT_NOT_FOUND";
    throw error;
  }

  const course = await Course.findById(assignment.courseId);

  if (!course) {
    const error = new Error("Course not found");
    error.statusCode = 404;
    error.code = "COURSE_NOT_FOUND";
    throw error;
  }

  // Check instructor ownership
  if (course.instructorId.toString() !== instructorId.toString()) {
    const error = new Error("You are not the owner of this course");
    error.statusCode = 403;
    error.code = "FORBIDDEN";
    throw error;
  }

  // Check maximum marks allowed
  if (marks > assignment.maxMarks) {
    const error = new Error(
      `Marks cannot exceed maximum marks (${assignment.maxMarks})`
    );
    error.statusCode = 400;
    error.code = "INVALID_MARKS";
    throw error;
  }

  submission.marks = marks;
  submission.feedback = feedback;
  submission.status = "reviewed";

  await submission.save();

  return submission;
};

// Get all submissions of an assignment
export const getAssignmentSubmissions = async (
  assignmentId,
  instructorId
) => {
  const assignment = await Assignment.findById(assignmentId);

  if (!assignment) {
    const error = new Error("Assignment not found");
    error.statusCode = 404;
    error.code = "ASSIGNMENT_NOT_FOUND";
    throw error;
  }

  const course = await Course.findById(assignment.courseId);

  if (!course) {
    const error = new Error("Course not found");
    error.statusCode = 404;
    error.code = "COURSE_NOT_FOUND";
    throw error;
  }

  // Check instructor ownership
  if (course.instructorId.toString() !== instructorId.toString()) {
    const error = new Error("You are not the owner of this course");
    error.statusCode = 403;
    error.code = "FORBIDDEN";
    throw error;
  }

  return Submission.find({ assignmentId })
    .populate("studentId", "name email")
    .populate("assignmentId", "title dueDate")
    .sort({ createdAt: -1 });
};

// Get logged-in student's results
export const getMyResults = async (studentId) => {
  return Submission.find({ studentId })
    .populate("assignmentId", "title dueDate courseId")
    .sort({ createdAt: -1 });
};
