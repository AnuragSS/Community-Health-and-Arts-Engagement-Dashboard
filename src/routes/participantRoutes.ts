import { Router } from "express";
import {
  createParticipant,
  getAllParticipants,
  getParticipantById,
  updateParticipant,
  deleteParticipant,
} from "../controllers/participantController";
import { requireAuth } from "../middleware/auth";

const router = Router();

/**
 * 🚨 TEMPORARY UPDATE:
 * Removed `requireAuth` from GET / to allow frontend charts to load without JWT.
 * You can add it back later once dashboard testing is complete.
 */

// 🔹 Public GET route (for chart display)
router.get("/", getAllParticipants);

// 🔒 Auth-protected routes (leave these secured)
router.post("/", requireAuth, createParticipant);
router.get("/:id", requireAuth, getParticipantById);
router.put("/:id", requireAuth, updateParticipant);
router.delete("/:id", requireAuth, deleteParticipant);

export default router;