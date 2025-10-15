import { Router } from "express";
import {
  createParticipation,
  getAllParticipations,
  getParticipationById,
  deleteParticipation,
} from "../controllers/participationController";
import { requireAuth } from "../middleware/auth";

const router = Router();

router.post("/", requireAuth, createParticipation);
router.get("/", requireAuth, getAllParticipations);
router.get("/:id", requireAuth, getParticipationById);
router.delete("/:id", requireAuth, deleteParticipation);

export default router;