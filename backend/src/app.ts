import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import userRoutes from "./routes/UserRoutes.js";
import permissionRoutes from "./routes/PermissionRoutes.js";
import membershipRoutes from "./routes/MembershipRoutes.js";
import roleRoutes from "./routes/RoleRoutes.js";
import teamRoutes from "./routes/TeamRoutes.js"


const app = express();

app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_URL || "*",
  })
);

app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));

app.get("/health", (_req: Request, res: Response) => {
  res.json({
    success: true,
    message: "Server running",
  });
});

app.use("/api/users", userRoutes);
app.use("/api/teams", teamRoutes);
app.use("/api/permissions", permissionRoutes);
app.use("/api/roles", roleRoutes);
app.use("/api/memberships", membershipRoutes);

app.use(
  (
    err: Error & { statusCode?: number },
    _req: Request,
    res: Response,
    _next: NextFunction
  ) => {
    console.error(err);

    res.status(err.statusCode || 500).json({
      success: false,
      message: err.message || "Internal Server Error",
    });
  }
);

export default app;