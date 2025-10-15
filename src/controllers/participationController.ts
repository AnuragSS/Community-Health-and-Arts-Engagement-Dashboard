import { Request, Response } from "express";
import { prisma } from "../services/prismaClient";

// ✅ Submit participation (answers)
export const createParticipation = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId; // pulled from requireAuth middleware
    const { participantId, questionnaireId, activityId, answers, meta } = req.body;

    const participation = await prisma.participationEntry.create({
      data: {
        userId,
        participantId,
        questionnaireId,
        activityId,
        answers,
        meta,
      },
    });

    res.status(201).json(participation);
  } catch (err: any) {
    console.error("Error creating participation:", err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Get all participations
export const getAllParticipations = async (_: Request, res: Response) => {
  try {
    const participations = await prisma.participationEntry.findMany({
      include: {
        user: { select: { name: true } },
        participant: { select: { name: true } },
        questionnaire: { select: { title: true } },
        activity: { select: { activityName: true } },
      },
      orderBy: { submittedAt: "desc" },
    });
    res.json(participations);
  } catch (err: any) {
    console.error("Error fetching participations:", err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Get participation by ID
export const getParticipationById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const participation = await prisma.participationEntry.findUnique({
      where: { id: Number(id) },
      include: {
        user: { select: { name: true } },
        participant: { select: { name: true } },
        questionnaire: { select: { title: true } },
        activity: { select: { activityName: true } },
      },
    });

    if (!participation) {
      return res.status(404).json({ error: "Participation not found" });
    }

    res.json(participation);
  } catch (err: any) {
    console.error("Error fetching participation by ID:", err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Delete participation
export const deleteParticipation = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const existing = await prisma.participationEntry.findUnique({
      where: { id: Number(id) },
    });

    if (!existing) {
      return res.status(404).json({ error: "Participation not found" });
    }

    await prisma.participationEntry.delete({
      where: { id: Number(id) },
    });

    res.json({ message: "Participation deleted successfully" });
  } catch (err: any) {
    console.error("Error deleting participation:", err);
    res.status(500).json({ error: err.message });
  }
};