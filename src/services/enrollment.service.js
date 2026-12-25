
import Enrollment from "../models/Enrollment.js";
import Course from "../models/Course.js";

// Enroll student in a course
export const enrollStudent = async (studentId, courseId) => {
  const course = await Course.findById(courseId);

  if (!course) {
    const error = new Error("Course not found");
    error.statusCode = 404;
    error.code = "COURSE_NOT_FOUND";
    throw error;
  }

  if (course.status !== "published") {
    const error = new Error("Course is not published");
    error.statusCode = 400;
    error.code = "COURSE_NOT_PUBLISHED";
    throw error;
  }

  const existingEnrollment = await Enrollment.findOne({
    studentId,
    courseId
  });

  if (existingEnrollment) {
    if (existingEnrollment.status === "cancelled") {
      existingEnrollment.status = "active";
      await existingEnrollment.save();
      return existingEnrollment;
    }

    const error = new Error("Already enrolled in this course");
    error.statusCode = 409;
    error.code = "ALREADY_ENROLLED";
    throw error;
  }

  const enrollment = await Enrollment.create({
    studentId,
    courseId
  });

  return enrollment;
};

// Get student's enrolled courses
export const getMyCourses = async (studentId) => {
  const enrollments = await Enrollment.find({
    studentId,
    status: { $in: ["active", "completed"] }
  }).populate({
    path: "courseId",
    populate: {
      path: "instructorId",
      select: "name email"
    }
  });

  return enrollments;
};
