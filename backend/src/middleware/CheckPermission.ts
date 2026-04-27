import { Request, Response, NextFunction } from "express";
import TeamMembership from "../models/TeamMembership.js";

const checkPermission = (requiredPermission: string) => {
  return async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const userId =
        (req as any).user?._id || req.body.userId || req.query.userId;

      const teamId = req.body.teamId || req.query.teamId || req.params.teamId;

      if (!userId || !teamId) {
        res.status(400).json({
          success: false,
          message: "userId and teamId are required for permission check",
        });
        return;
      }

      const membership = await TeamMembership.findOne({
        user: userId,
        team: teamId,
      }).populate({
        path: "roles",
        populate: {
          path: "permissions",
        },
      });

      if (!membership) {
        res.status(403).json({
          success: false,
          message: "No role assigned in this team",
        });
        return;
      }

      const roleDocs = membership.roles as any[];

      const permissions = new Set<string>();

      for (const role of roleDocs) {
        for (const permission of role.permissions || []) {
          permissions.add(permission.key);
        }
      }

      if (!permissions.has(requiredPermission)) {
        res.status(403).json({
          success: false,
          message: `Missing permission: ${requiredPermission}`,
        });
        return;
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};

export default checkPermission;