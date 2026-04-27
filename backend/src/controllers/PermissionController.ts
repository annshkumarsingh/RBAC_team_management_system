import { Request, Response, NextFunction } from "express";
import Permission from "../models/Permission.js";

export const createPermission = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { key, label, description = "" } = req.body as {
      key?: string;
      label?: string;
      description?: string;
    };

    if (!key || !label) {
      res.status(400).json({
        success: false,
        message: "Permission key and label are required",
      });
      return;
    }

    const permission = await Permission.create({
      key: key.toUpperCase(),
      label,
      description,
    });

    res.status(201).json({
      success: true,
      data: permission,
    });
  } catch (error) {
    next(error);
  }
};

export const getPermissions = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const permissions = await Permission.find().sort({ key: 1 });

    res.json({
      success: true,
      data: permissions,
    });
  } catch (error) {
    next(error);
  }
};