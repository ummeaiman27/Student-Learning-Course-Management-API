import {
  createLesson,
  getLessonsByCourse
} from "../services/course.service.js";

export const createLessonController = async (req, res, next) => {
  try {
    const lesson = await createLesson(
      req.params.courseId,
      req.body,
      req.user._id
    );

    return res.status(201).json({
      success: true,
      message: "Lesson created successfully",
      data: lesson
    });
  } catch (error) {
    next(error);
  }
};

export const getLessonsByCourseController = async (req, res, next) => {
  try {
    const lessons = await getLessonsByCourse(
      req.params.courseId,
      req.user
    );

    return res.status(200).json({
      success: true,
      message: "Lessons fetched successfully",
      data: lessons
    });
  } catch (error) {
    next(error);
  }
};