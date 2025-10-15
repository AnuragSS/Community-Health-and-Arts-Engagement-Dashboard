import { Router } from "express";
import {
  getDashboardSummary,
  getRecentActivities,
} from "../controllers/dashboardController";
import { requireAuth } from "../middleware/auth";

const router = Router();

router.get("/summary", requireAuth, getDashboardSummary);
router.get("/recent-activities", requireAuth, getRecentActivities);

export default router;