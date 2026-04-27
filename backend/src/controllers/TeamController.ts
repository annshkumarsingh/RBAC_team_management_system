import { Request, Response, NextFunction } from "express";
import Team from "../models/Team.js";

export const createTeam = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { name, description = "" } = req.body as {
      name?: string;
      description?: string;
    };

    if (!name) {
      res.status(400).json({
        success: false,
        message: "Team name is required",
      });
      return;
    }

    const team = await Team.create({
      name,
      description,
    });

    res.status(201).json({
      success: true,
      data: team,
    });
  } catch (error) {
    next(error);
  }
};

export const getTeams = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const search = String(req.query.search || "");
    const page = Number(req.query.page || 1);
    const limit = Number(req.query.limit || 20);

    const query = search
      ? {
          name: { $regex: search, $options: "i" },
        }
      : {};

    const skip = (page - 1) * limit;

    const [teams, total] = await Promise.all([
      Team.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Team.countDocuments(query),
    ]);

    res.json({
      success: true,
      data: teams,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};