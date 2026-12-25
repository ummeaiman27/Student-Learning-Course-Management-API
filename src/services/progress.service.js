
import Progress from "../models/Progress.js";
import Enrollment from "../models/Enrollment.js";
import Course from "../models/Course.js";
import Lesson from "../models/Lesson.js";

const checkEnrollment = async (studentId, courseId) => {
  const enrollment = await Enrollment.findOne({
    studentId,
    courseId,
    status: "active"
  });

  if (!enrollment) {
    const error = new Error("You are not actively enrolled in this course");
    error.statusCode = 403;
    error.code = "NOT_ENROLLED";
    throw error;
  }
};

// Build course-level summary from per-lesson records
const buildCourseProgress = async (studentId, courseId) => {
  const course = await Course.findById(courseId);

  if (!course) {
    const error = new Error("Course not found");
    error.statusCode = 404;
    error.code = "COURSE_NOT_FOUND";
    throw error;
  }

  const records = await Progress.find({
    studentId,
    courseId,
    status: "completed"
  })
    .populate("lessonId", "title position order")
    .sort({ completedAt: -1 });

  const totalLessons = await Lesson.countDocuments({ courseId });

  const completedLessons = records
    .map((record) => record.lessonId)
    .filter(Boolean);

  const progressPercentage =
    totalLessons === 0
      ? 0
      : Math.round((completedLessons.length / totalLessons) * 100);

  return {
    studentId,
    courseId: {
      _id: course._id,
      title: course.title,
      description: course.description
    },
    completedLessons,
    progressPercentage,
    lastAccessedLesson: completedLessons[0] || null
  };
};

// Get logged-in student's progress
export const getMyProgress = async (studentId) => {
  const courseIds = await Enrollment.find({
    studentId,
    status: "active"
  }).distinct("courseId");

  const progressList = await Promise.all(
    courseIds.map((courseId) =>
      buildCourseProgress(studentId, courseId)
    )
  );

  return progressList;
};

// Get progress of a particular course
export const getCourseProgress = async (studentId, courseId) => {
  await checkEnrollment(studentId, courseId);

  return buildCourseProgress(studentId, courseId);
};

// Mark a lesson as completed
export const markLessonCompleted = async (
  studentId,
  courseId,
  lessonId
) => {
  await checkEnrollment(studentId, courseId);

  const lesson = await Lesson.findOne({
    _id: lessonId,
    courseId
  });

  if (!lesson) {
    const error = new Error("Lesson not found in this course");
    error.statusCode = 404;
    error.code = "LESSON_NOT_FOUND";
    throw error;
  }

  // Create one progress record per student per lesson
  await Progress.findOneAndUpdate(
    {
      studentId,
      lessonId
    },
    {
      $setOnInsert: {
        studentId,
        courseId,
        lessonId,
        status: "completed",
        completedAt: new Date()
      }
    },
    {
      upsert: true,
      returnDocument: "after",
      setDefaultsOnInsert: true
    }
  );

  return buildCourseProgress(studentId, courseId);
};
