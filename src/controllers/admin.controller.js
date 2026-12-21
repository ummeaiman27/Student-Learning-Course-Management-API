import { getAdminDashboard } from "../services/admin.service.js";

export const getAdminDashboardController = async (req, res, next) => {
  try {
    const dashboard = await getAdminDashboard();

    return res.status(200).json({
      success: true,
      message: "Admin dashboard fetched successfully",
      data: dashboard
    });
  } catch (error) {
    next(error);
  }
};