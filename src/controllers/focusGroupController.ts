import { Request, Response } from "express";
import { prisma } from "../services/prismaClient";

// ✅ Create a focus group entry
export const createFocusGroupEntry = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId; // pulled from JWT middleware
    const { participantId, activityId, content, summary, tags, sentiment } = req.body;

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    // ✅ Safely prepare JSON fields
    let parsedTags: any = null;
    if (tags) {
      try {
        parsedTags = typeof tags === "string" ? JSON.parse(tags) : tags;
      } catch {
        parsedTags = [tags]; // fallback if a plain string
      }
    }

    const entry = await prisma.focusGroupEntry.create({
      data: {
        userId: Number(userId),
        participantId: participantId ? Number(participantId) : null,
        activityId: activityId ? Number(activityId) : null,
        content,
        summary: summary || null,
        tags: parsedTags, // ✅ safe JSON or null
        sentiment: sentiment ? Number(sentiment) : null,
      },
    });

    res.status(201).json(entry);
  } catch (err: any) {
    console.error("❌ Error creating focus group entry:", err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Get all focus group entries
export const getAllFocusGroups = async (_: Request, res: Response) => {
  try {
    const focusGroups = await prisma.focusGroupEntry.findMany({
      include: {
        user: { select: { name: true } },
        participant: { select: { name: true } },
        activity: { select: { activityName: true } },
      },
      orderBy: { createdAt: "desc" },
    });
    res.json(focusGroups);
  } catch (err: any) {
    console.error("❌ Error fetching focus groups:", err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Get a specific focus group entry by ID
export const getFocusGroupById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const entry = await prisma.focusGroupEntry.findUnique({
      where: { id: Number(id) },
      include: {
        user: { select: { name: true } },
        participant: { select: { name: true } },
        activity: { select: { activityName: true } },
      },
    });

    if (!entry) {
      return res.status(404).json({ error: "Focus group entry not found" });
    }

    res.json(entry);
  } catch (err: any) {
    console.error("❌ Error fetching focus group entry:", err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Delete a focus group entry
export const deleteFocusGroupEntry = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const existing = await prisma.focusGroupEntry.findUnique({
      where: { id: Number(id) },
    });

    if (!existing) {
      return res.status(404).json({ error: "Focus group entry not found" });
    }

    await prisma.focusGroupEntry.delete({ where: { id: Number(id) } });
    res.json({ message: "Focus group entry deleted successfully" });
  } catch (err: any) {
    console.error("❌ Error deleting focus group entry:", err);
    res.status(500).json({ error: err.message });
  }
};