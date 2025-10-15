import { Router } from "express";
import {
  createQuestionnaire,
  getAllQuestionnaires,
  getQuestionnaireById,
  updateQuestionnaire,
  publishQuestionnaire,
  deleteQuestionnaire,
} from "../controllers/questionnaireController";
import { requireAuth } from "../middleware/auth";

const router = Router();

// CRUD + publish endpoints for questionnaires
router.post("/", requireAuth, createQuestionnaire);
router.get("/", requireAuth, getAllQuestionnaires);
router.get("/:id", requireAuth, getQuestionnaireById);
router.put("/:id", requireAuth, updateQuestionnaire);
router.put("/:id/publish", requireAuth, publishQuestionnaire);
router.delete("/:id", requireAuth, deleteQuestionnaire);

export default router;