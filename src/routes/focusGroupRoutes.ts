import { Router } from "express";
import {
  createFocusGroupEntry,
  getAllFocusGroups,
  getFocusGroupById,
  deleteFocusGroupEntry,
} from "../controllers/focusGroupController";
import { requireAuth } from "../middleware/auth";

const router = Router();

router.post("/", requireAuth, createFocusGroupEntry);
router.get("/", requireAuth, getAllFocusGroups);
router.get("/:id", requireAuth, getFocusGroupById);
router.delete("/:id", requireAuth, deleteFocusGroupEntry);

export default router;