
import User from "../models/User.model.js";

export const authorizeRoles = (...allowedRoles) => {
  return async (req, res, next) => {
    try {
      if (!req.user?.id) {
        return res.status(401).json({
          success: false,
          message: "Authentication required",
        });
      }

      const user = await User.findById(req.user.id);

      if (!user || !user.isActive) {
        return res.status(401).json({
          success: false,
          message: "User account not found or inactive",
        });
      }

      if (!allowedRoles.includes(user.role)) {
        return res.status(403).json({
          success: false,
          message: "You do not have permission to perform this action",
        });
      }

      req.user.role = user.role;
      next();
    } catch (error) {
      next(error);
    }
  };
};
