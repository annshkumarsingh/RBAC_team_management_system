import { Request, Response, NextFunction } from "express";
import TeamMembership from "../models/TeamMembership.js";
import User from "../models/User.js";
import Team from "../models/Team.js";
import Role from "../models/Role.js";

export const addUserToTeam = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { userId, teamId, roles = [] } = req.body as {
      userId?: string;
      teamId?: string;
      roles?: string[];
    };

    if (!userId || !teamId) {
      res.status(400).json({
        success: false,
        message: "userId and teamId are required",
      });
      return;
    }

    const [user, team] = await Promise.all([
      User.findById(userId),
      Team.findById(teamId),
    ]);

    if (!user || !team) {
      res.status(404).json({
        success: false,
        message: "User or team not found",
      });
      return;
    }

    if (roles.length > 0) {
      const validRoles = await Role.find({
        _id: { $in: roles },
      });

      if (validRoles.length !== roles.length) {
        res.status(400).json({
          success: false,
          message: "One or more roles are invalid",
        });
        return;
      }
    }

    const membership = await TeamMembership.findOneAndUpdate(
      {
        user: userId,
        team: teamId,
      },
      {
        $set: { roles },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
      }
    )
      .populate("user")
      .populate("team")
      .populate({
        path: "roles",
        populate: {
          path: "permissions",
        },
      });

    res.status(201).json({
      success: true,
      data: membership,
    });
  } catch (error) {
    next(error);
  }
};

export const removeUserFromTeam = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { userId, teamId } = req.body as {
      userId?: string;
      teamId?: string;
    };

    if (!userId || !teamId) {
      res.status(400).json({
        success: false,
        message: "userId and teamId are required",
      });
      return;
    }

    const deletedMembership = await TeamMembership.findOneAndDelete({
      user: userId,
      team: teamId,
    });

    if (!deletedMembership) {
      res.status(404).json({
        success: false,
        message: "Membership not found",
      });
      return;
    }

    res.json({
      success: true,
      message: "User removed from team",
    });
  } catch (error) {
    next(error);
  }
};

export const assignRoleToUserInTeam = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { userId, teamId, roleIds = [] } = req.body as {
      userId?: string;
      teamId?: string;
      roleIds?: string[];
    };

    if (!userId || !teamId) {
      res.status(400).json({
        success: false,
        message: "userId and teamId are required",
      });
      return;
    }

    const [user, team] = await Promise.all([
      User.findById(userId),
      Team.findById(teamId),
    ]);

    if (!user || !team) {
      res.status(404).json({
        success: false,
        message: "User or team not found",
      });
      return;
    }

    const roles = await Role.find({
      _id: { $in: roleIds },
    });

    if (roles.length !== roleIds.length) {
      res.status(400).json({
        success: false,
        message: "One or more roles are invalid",
      });
      return;
    }

    const membership = await TeamMembership.findOneAndUpdate(
      {
        user: userId,
        team: teamId,
      },
      {
        roles: roleIds,
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
      }
    )
      .populate("user")
      .populate("team")
      .populate({
        path: "roles",
        populate: {
          path: "permissions",
        },
      });

    res.json({
      success: true,
      data: membership,
    });
  } catch (error) {
    next(error);
  }
};

export const getUserPermissionsInTeam = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = String(req.query.userId || "");
    const teamId = String(req.query.teamId || "");

    if (!userId || !teamId) {
      res.status(400).json({
        success: false,
        message: "userId and teamId are required",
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

    if (!membership || !membership.roles || membership.roles.length === 0) {
      res.json({
        success: true,
        data: {
          userId,
          teamId,
          roles: [],
          permissions: [],
        },
      });
      return;
    }

    const roleDocs = membership.roles as any[];

    const permissionMap = new Map<
      string,
      {
        id: string;
        key: string;
        label: string;
        description: string;
      }
    >();

    for (const role of roleDocs) {
      for (const permission of role.permissions || []) {
        permissionMap.set(permission.key, {
          id: String(permission._id),
          key: permission.key,
          label: permission.label,
          description: permission.description,
        });
      }
    }

    res.json({
      success: true,
      data: {
        userId,
        teamId,
        roles: roleDocs.map((role) => ({
          id: String(role._id),
          name: role.name,
        })),
        permissions: Array.from(permissionMap.values()),
      },
    });
  } catch (error) {
    next(error);
  }
};