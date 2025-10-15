import { Router } from "express";
import {
  createActivity,
  getAllActivities,
  getActivityById,
  updateActivity,
  deleteActivity,
} from "../controllers/activityController";
import { requireAuth } from "../middleware/auth";

const router = Router();

/**
 * 🎯 Activity Routes
 * Handles CRUD operations for community activities
 * All routes require authentication via JWT middleware
 */

// ➕ Create new activity
router.post("/", requireAuth, createActivity);

// 📋 Get all activities
router.get("/", requireAuth, getAllActivities);

// 🔍 Get specific activity by ID
router.get("/:id", requireAuth, getActivityById);

// ✏️ Update existing activity
router.put("/:id", requireAuth, updateActivity);

// 🗑️ Delete activity
router.delete("/:id", requireAuth, deleteActivity);

export default router;