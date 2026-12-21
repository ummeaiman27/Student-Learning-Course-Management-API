import User from "../models/User.js";
import Course from "../models/Course.js";
import Assignment from "../models/Assignment.js";
import Submission from "../models/Submission.js";
import Enrollment from "../models/Enrollment.js";

export const getAdminDashboard = async () => {
  const [
    totalUsers,
    totalStudents,
    totalInstructors,
    totalAdmins,
    totalCourses,
    totalAssignments,
    totalSubmissions,
    totalEnrollments
  ] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ role: "student" }),
    User.countDocuments({ role: "instructor" }),
    User.countDocuments({ role: "admin" }),
    Course.countDocuments(),
    Assignment.countDocuments(),
    Submission.countDocuments(),
    Enrollment.countDocuments()
  ]);

  return {
    users: {
      total: totalUsers,
      students: totalStudents,
      instructors: totalInstructors,
      admins: totalAdmins
    },
    totalCourses,
    totalAssignments,
    totalSubmissions,
    totalEnrollments
  };
};