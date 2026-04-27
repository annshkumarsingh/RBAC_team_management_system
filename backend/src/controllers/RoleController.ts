import { Request, Response, NextFunction } from "express";
import Role from "../models/Role.js";
import Permission from "../models/Permission.js";

export const createRole = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { name, description = "", permissions = [] } = req.body as {
      name?: string;
      description?: string;
      permissions?: string[];
    };

    if (!name) {
      res.status(400).json({
        success: false,
        message: "Role name is required",
      });
      return;
    }

    const validPermissions = await Permission.find({
      _id: { $in: permissions },
    });

    if (validPermissions.length !== permissions.length) {
      res.status(400).json({
        success: false,
        message: "One or more permissions are invalid",
      });
      return;
    }

    const role = await Role.create({
      name,
      description,
      permissions,
    });

    const populatedRole = await Role.findById(role._id).populate("permissions");

    res.status(201).json({
      success: true,
      data: populatedRole,
    });
  } catch (error) {
    next(error);
  }
};

export const getRoles = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const roles = await Role.find().populate("permissions").sort({ name: 1 });

    res.json({
      success: true,
      data: roles,
    });
  } catch (error) {
    next(error);
  }
};

export const assignPermissionsToRole = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { roleId } = req.params;

    const { permissions = [] } = req.body as {
      permissions?: string[];
    };

    const validPermissions = await Permission.find({
      _id: { $in: permissions },
    });

    if (validPermissions.length !== permissions.length) {
      res.status(400).json({
        success: false,
        message: "One or more permissions are invalid",
      });
      return;
    }

    const role = await Role.findByIdAndUpdate(
      roleId,
      { permissions },
      { new: true, runValidators: true }
    ).populate("permissions");

    if (!role) {
      res.status(404).json({
        success: false,
        message: "Role not found",
      });
      return;
    }

    res.json({
      success: true,
      data: role,
    });
  } catch (error) {
    next(error);
  }
};