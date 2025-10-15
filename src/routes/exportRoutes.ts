import { Router } from "express";
import { exportCSV, exportPDF } from "../controllers/exportController";
import { requireAuth } from "../middleware/auth";

const router = Router();

router.get("/csv", requireAuth, exportCSV);
router.get("/pdf", requireAuth, exportPDF);

export default router;
