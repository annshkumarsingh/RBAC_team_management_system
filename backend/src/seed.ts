import dotenv from "dotenv";
dotenv.config();

import connectDB from "./config/db.js";
import Permission from "./models/Permission.js";
import Role from "./models/Role.js";

const seed = async (): Promise<void> => {
  try {
    await connectDB();

    const permissionData = [
      {
        key: "CREATE_TASK",
        label: "Create Task",
        description: "Can create tasks",
      },
      {
        key: "EDIT_TASK",
        label: "Edit Task",
        description: "Can edit tasks",
      },
      {
        key: "DELETE_TASK",
        label: "Delete Task",
        description: "Can delete tasks",
      },
      {
        key: "VIEW_ONLY",
        label: "View Only",
        description: "Can only view data",
      },
    ];

    const permissions: Record<string, string> = {};

    for (const item of permissionData) {
      const permission = await Permission.findOneAndUpdate(
        { key: item.key },
        item,
        {
          upsert: true,
          new: true,
          runValidators: true,
        }
      );

      permissions[item.key] = String(permission._id);
    }

    await Role.findOneAndUpdate(
      { name: "Admin" },
      {
        name: "Admin",
        description: "Full access",
        permissions: [
          permissions.CREATE_TASK,
          permissions.EDIT_TASK,
          permissions.DELETE_TASK,
          permissions.VIEW_ONLY,
        ],
      },
      {
        upsert: true,
        new: true,
        runValidators: true,
      }
    );

    await Role.findOneAndUpdate(
      { name: "Manager" },
      {
        name: "Manager",
        description: "Can create and edit tasks",
        permissions: [
          permissions.CREATE_TASK,
          permissions.EDIT_TASK,
          permissions.VIEW_ONLY,
        ],
      },
      {
        upsert: true,
        new: true,
        runValidators: true,
      }
    );

    await Role.findOneAndUpdate(
      { name: "Viewer" },
      {
        name: "Viewer",
        description: "Read-only access",
        permissions: [permissions.VIEW_ONLY],
      },
      {
        upsert: true,
        new: true,
        runValidators: true,
      }
    );

    console.log("Seed completed successfully");
    process.exit(0);
  } catch (error) {
    console.error("Seed failed:", error);
    process.exit(1);
  }
};

seed();