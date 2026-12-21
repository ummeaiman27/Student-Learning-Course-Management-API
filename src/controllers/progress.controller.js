
import {
  getMyProgress,
  getCourseProgress,
  markLessonCompleted
} from "../services/progress.service.js";

export const getMyProgressController = async (req, res, next) => {
  try {
    const progress = await getMyProgress(req.user._id);

    return res.status(200).json({
      success: true,
      message: "Your progress fetched successfully",
      data: progress
    });
  } catch (error) {
    next(error);
  }
};

export const getCourseProgressController = async (req, res, next) => {
  try {
    const progress = await getCourseProgress(
      req.user._id,
      req.params.courseId
    );

    return res.status(200).json({
      success: true,
      message: "Course progress fetched successfully",
      data: progress
    });
  } catch (error) {
    next(error);
  }
};

export const markLessonCompletedController = async (req, res, next) => {
  try {
    const progress = await markLessonCompleted(
      req.user._id,
      req.params.courseId,
      req.params.lessonId
    );

    return res.status(200).json({
      success: true,
      message: "Lesson marked as completed",
      data: progress
    });
  } catch (error) {
    next(error);
  }
};
