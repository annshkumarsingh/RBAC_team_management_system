import { Router } from "express";
import {
  createRole,
  getRoles,
  assignPermissionsToRole,
} from "../controllers/RoleController.js";

const router = Router();

router.post("/", createRole);
router.get("/", getRoles);
router.patch("/:roleId/permissions", assignPermissionsToRole);

export default router;