import { Router } from "express";
import { createPermission, getPermissions } from "../controllers/PermissionController.js";

const router = Router();

router.post("/", createPermission);
router.get("/", getPermissions);

export default router;