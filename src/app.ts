import express, { Request, Response } from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";
import dotenv from "dotenv";

// ✅ Load environment variables
dotenv.config();

// ✅ Import route modules
import authRoutes from "./routes/auth";
import activityRoutes from "./routes/activityRoutes";
import participantRoutes from "./routes/participantRoutes";
import participationRoutes from "./routes/participationRoutes";
import focusGroupRoutes from "./routes/focusGroupRoutes";
import questionnaireRoutes from "./routes/questionnaireRoutes";
import dashboardRoutes from "./routes/dashboardRoutes";
import exportRoutes from "./routes/exportRoutes";
import insightsRoutes from "./routes/insightsRoutes"; // ✅ NEW Gemini AI route

// ✅ Auth middleware
import { requireAuth, AuthedRequest } from "./middleware/auth";

const app = express();
const prisma = new PrismaClient();

// ✅ Core middleware
app.use(cors());
app.use(express.json());

// ✅ Route registration
app.use("/api/auth", authRoutes);
app.use("/api/activities", activityRoutes);
app.use("/api/participants", participantRoutes);
app.use("/api/participations", participationRoutes);
app.use("/api/focus-groups", focusGroupRoutes);
app.use("/api/questionnaires", questionnaireRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/export", exportRoutes);
app.use("/api/insights", insightsRoutes); // ✅ Gemini Summarization route

// ✅ Root route
app.get("/", (req: Request, res: Response) => {
  res.send("🚀 Community Health & Arts Engagement API is running!");
});

// ✅ Protected route example (fetch current user)
app.get("/me", requireAuth, async (req: AuthedRequest, res: Response) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const user = await prisma.user.findUnique({
      where: { id: req.userId },
      select: { id: true, name: true, email: true, role: true },
    });

    if (!user) return res.status(404).json({ error: "User not found" });

    res.json({ user });
  } catch (error: any) {
    console.error("Error fetching user profile:", error);
    res.status(500).json({ error: "Failed to load profile" });
  }
});

// ✅ Public example route: List all users
app.get("/users", async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany({
      select: { id: true, name: true, email: true, createdAt: true },
      orderBy: { createdAt: "desc" },
    });
    res.json(users);
  } catch (error: any) {
    console.error("Error fetching users:", error);
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

export default app;