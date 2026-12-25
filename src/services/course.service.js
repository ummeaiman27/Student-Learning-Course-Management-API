import Course from "../models/Course.js";
import Lesson from "../models/Lesson.js";
import Enrollment from "../models/Enrollment.js";
import Assignment from "../models/Assignment.js";
import Progress from "../models/Progress.js";
import Submission from "../models/Submission.js";


// Create course
export const createCourse = async (courseData, instructorId) => {
  const { title, description, status } = courseData;

  const course = await Course.create({
    title,
    description,
    instructorId,
    status: status || "draft"
  });

  return course;
};

// Get all courses with pagination, filtering and sorting
export const getAllCourses = async (user, query = {}) => {
  const page = Math.max(1, parseInt(query.page, 10) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(query.limit, 10) || 10));
  const skip = (page - 1) * limit;

  const filter = {};

  // Students can only see published courses
  if (user.role === "student") {
    filter.status = "published";
  } else if (query.status) {
    filter.status = query.status;
  }

  // Search courses by title
  if (query.search) {
    filter.title = {
      $regex: query.search,
      $options: "i"
    };
  }

  // Filter courses by instructor
  if (query.instructorId) {
    filter.instructorId = query.instructorId;
  }

  // Sorting
  const allowedSortFields = ["createdAt", "updatedAt", "title"];
  const sortBy = allowedSortFields.includes(query.sortBy)
    ? query.sortBy
    : "createdAt";

  const sortOrder = query.order === "asc" ? 1 : -1;

  const totalCourses = await Course.countDocuments(filter);

  const courses = await Course.find(filter)
    .populate("instructorId", "name email")
    .sort({ [sortBy]: sortOrder })
    .skip(skip)
    .limit(limit);

  return {
    courses,
    pagination: {
      page,
      limit,
      totalRecords: totalCourses,
      totalPages: Math.ceil(totalCourses / limit)
    }
  };
};

// Get course by ID
// Get course by ID
// Get course by ID
export const getCourseById = async (courseId, user) => {
  const course = await Course.findById(courseId);

  if (!course) {
    const error = new Error("Course not found");
    error.statusCode = 404;
    error.code = "COURSE_NOT_FOUND";
    throw error;
  }

  // Students can only access published courses
  if (user.role === "student" && course.status !== "published") {
    const error = new Error("Course not found");
    error.statusCode = 404;
    error.code = "COURSE_NOT_FOUND";
    throw error;
  }

  // Instructors can only access their own courses
  if (
    user.role === "instructor" &&
    course.instructorId.toString() !== user._id.toString()
  ) {
    const error = new Error("Course not found");
    error.statusCode = 404;
    error.code = "COURSE_NOT_FOUND";
    throw error;
  }

  await course.populate("instructorId", "name email");

  return course;
};

// Update course
export const updateCourse = async (courseId, updateData, instructorId) => {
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

  const allowedFields = ["title", "description", "status"];

  for (const field of allowedFields) {
    if (updateData[field] !== undefined) {
      course[field] = updateData[field];
    }
  }

  await course.save();

  return course;
};

// Delete course
export const deleteCourse = async (courseId, instructorId) => {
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

  const [lessonCount, enrollmentCount, assignments, progressCount] =
  await Promise.all([
    Lesson.countDocuments({ courseId }),
    Enrollment.countDocuments({ courseId }),
    Assignment.find({ courseId }).select("_id"),
    Progress.countDocuments({ courseId })
  ]);

const assignmentIds = assignments.map((assignment) => assignment._id);

const submissionCount = assignmentIds.length
  ? await Submission.countDocuments({
      assignmentId: { $in: assignmentIds }
    })
  : 0;

if (
  lessonCount > 0 ||
  enrollmentCount > 0 ||
  assignments.length > 0 ||
  progressCount > 0 ||
  submissionCount > 0
) {
  const error = new Error(
    "Cannot delete course because related records exist"
  );
  error.statusCode = 409;
  error.code = "COURSE_HAS_DEPENDENCIES";
  throw error;
}

  await course.deleteOne();

  return course;
};

// Create lesson
export const createLesson = async (courseId, lessonData, instructorId) => {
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

  const { title, content, position } = lessonData;

  const lesson = await Lesson.create({
    courseId,
    title,
    content,
    position,
    order: position
  });

  return lesson;
};

// Get lessons by course
export const getLessonsByCourse = async (courseId, user) => {
  const course = await Course.findById(courseId);

  if (!course) {
    const error = new Error("Course not found");
    error.statusCode = 404;
    error.code = "COURSE_NOT_FOUND";
    throw error;
  }

  const isOwner =
    user.role === "instructor" &&
    course.instructorId.toString() === user._id.toString();

  const isStudent = user.role === "student";

  if (!isOwner && !isStudent) {
    const error = new Error("You are not authorized to access these lessons");
    error.statusCode = 403;
    error.code = "FORBIDDEN";
    throw error;
  }

 if (isStudent) {
  // Students can only access published courses
  if (course.status !== "published") {
    const error = new Error("Course not found");
    error.statusCode = 404;
    error.code = "COURSE_NOT_FOUND";
    throw error;
  }

  // Students must have an active enrollment
  const enrollment = await Enrollment.findOne({
    studentId: user._id,
    courseId,
    status: "active"
  });

  if (!enrollment) {
    const error = new Error("You are not actively enrolled in this course");
    error.statusCode = 403;
    error.code = "NOT_ENROLLED";
    throw error;
  }
}

  const lessons = await Lesson.find({ courseId }).sort({
    position: 1,
    order: 1
  });

  return lessons;
};