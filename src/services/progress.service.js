
import Progress from "../models/Progress.js";
import Enrollment from "../models/Enrollment.js";
import Course from "../models/Course.js";
import Lesson from "../models/Lesson.js";

const checkEnrollment = async (studentId, courseId) => {
  const enrollment = await Enrollment.findOne({
    studentId,
    courseId
  });

  if (!enrollment) {
    const error = new Error("You are not enrolled in this course");
    error.statusCode = 403;
    throw error;
  }
};

export const getMyProgress = async (studentId) => {
  return Progress.find({ studentId })
    .populate("courseId", "title description")
    .populate("completedLessons", "title order")
    .populate("lastAccessedLesson", "title order");
};

export const getCourseProgress = async (studentId, courseId) => {
  await checkEnrollment(studentId, courseId);

  const course = await Course.findById(courseId);

  if (!course) {
    const error = new Error("Course not found");
    error.statusCode = 404;
    throw error;
  }

  const progress = await Progress.findOne({
    studentId,
    courseId
  })
    .populate("courseId", "title description")
    .populate("completedLessons", "title order")
    .populate("lastAccessedLesson", "title order");

  if (!progress) {
    return {
      studentId,
      courseId,
      completedLessons: [],
      progressPercentage: 0,
      lastAccessedLesson: null
    };
  }

  return progress;
};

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
    throw error;
  }

  const totalLessons = await Lesson.countDocuments({ courseId });

  let progress = await Progress.findOne({
    studentId,
    courseId
  });

  if (!progress) {
    progress = new Progress({
      studentId,
      courseId,
      completedLessons: []
    });
  }

  const alreadyCompleted = progress.completedLessons.some(
    (id) => id.toString() === lessonId.toString()
  );

  if (!alreadyCompleted) {
    progress.completedLessons.push(lessonId);
  }

  progress.lastAccessedLesson = lessonId;

  progress.progressPercentage =
    totalLessons === 0
      ? 0
      : Math.round(
          (progress.completedLessons.length / totalLessons) * 100
        );

  await progress.save();

  return Progress.findById(progress._id)
    .populate("courseId", "title")
    .populate("completedLessons", "title order")
    .populate("lastAccessedLesson", "title order");
};
