import Assignment from "../models/Assignment.js";
import Course from "../models/Course.js";
import Enrollment from "../models/Enrollment.js";
import mongoose from "mongoose";

// Create assignment
export const createAssignment = async (assignmentData, instructorId) => {
  const { courseId, title, dueDate } = assignmentData;

  const course = await Course.findById(courseId);

  if (!course) {
    const error = new Error("Course not found");
    error.statusCode = 404;
    error.code = "COURSE_NOT_FOUND";
    throw error;
  }

  if (course.instructorId.toString() !== instructorId.toString()) {
    const error = new Error("You are not the owner of this course");
    error.statusCode = 403;
    error.code = "FORBIDDEN";
    throw error;
  }

  const assignment = await Assignment.create({
    courseId,
    title,
    dueDate
  });

  return assignment;
};

// Get assignment by ID
export const getAssignmentById = async (assignmentId, user) => {
 
    // Validate Assignment ID
  if (!mongoose.Types.ObjectId.isValid(assignmentId)) {
    const error = new Error("Invalid assignment ID");
    error.statusCode = 400;
    error.code = "INVALID_ID";
    throw error;
  }



  const assignment = await Assignment.findById(assignmentId)
    .populate("courseId");

  if (!assignment) {
    const error = new Error("Assignment not found");
    error.statusCode = 404;
    error.code = "ASSIGNMENT_NOT_FOUND";
    throw error;
  }

  const course = assignment.courseId;

  const isOwner =
    user.role === "instructor" &&
    course.instructorId.toString() === user._id.toString();

  if (!isOwner && user.role !== "student") {
    const error = new Error("You are not authorized to access this assignment");
    error.statusCode = 403;
    error.code = "FORBIDDEN";
    throw error;
  }

  if (user.role === "student") {
    const enrollment = await Enrollment.findOne({
      studentId: user._id,
      courseId: course._id
    });

    if (!enrollment) {
      const error = new Error("You are not enrolled in this course");
      error.statusCode = 403;
      error.code = "NOT_ENROLLED";
      throw error;
    }
  }

  return assignment;
};