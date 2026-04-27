import { Router } from "express";
import {
  addUserToTeam,
  removeUserFromTeam,
  assignRoleToUserInTeam,
  getUserPermissionsInTeam,
} from "../controllers/MembershipController.js";

const router = Router();

router.post("/", addUserToTeam);
router.delete("/", removeUserFromTeam);

router.post("/assign-role", assignRoleToUserInTeam);
router.patch("/assign-role", assignRoleToUserInTeam);

router.get("/permissions", getUserPermissionsInTeam);

export default router;