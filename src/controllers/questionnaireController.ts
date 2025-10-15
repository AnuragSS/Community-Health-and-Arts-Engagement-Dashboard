import { Request, Response } from "express";
import { prisma } from "../services/prismaClient";

// ✅ Create Questionnaire with optional questions
export const createQuestionnaire = async (req: Request, res: Response) => {
  try {
    const { title, description, questions } = req.body;

    if (!title) {
      return res.status(400).json({ error: "Title is required" });
    }

    const questionnaire = await prisma.questionnaire.create({
      data: {
        title,
        description: description || undefined,
        // ✅ Only create nested questions if provided and valid array
        ...(Array.isArray(questions) && questions.length > 0
          ? {
              questions: {
                create: questions.map((q: any, index: number) => ({
                  order: index + 1,
                  questionText: q.questionText || "Untitled Question",
                  questionType: q.questionType || "TEXT",
                  options: q.options ? q.options : undefined,
                  isRequired: q.isRequired ?? false,
                })),
              },
            }
          : {}),
      },
      include: { questions: true },
    });

    res.status(201).json(questionnaire);
  } catch (error: any) {
    console.error("❌ Questionnaire creation error:", error);
    res.status(500).json({ error: error.message });
  }
};

// ✅ Get all questionnaires
export const getAllQuestionnaires = async (_: Request, res: Response) => {
  try {
    const questionnaires = await prisma.questionnaire.findMany({
      include: { questions: true },
      orderBy: { createdAt: "desc" },
    });
    res.json(questionnaires);
  } catch (error: any) {
    console.error("❌ Error fetching questionnaires:", error);
    res.status(500).json({ error: error.message });
  }
};

// ✅ Get questionnaire by ID
export const getQuestionnaireById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const questionnaire = await prisma.questionnaire.findUnique({
      where: { id: Number(id) },
      include: { questions: true },
    });

    if (!questionnaire) {
      return res.status(404).json({ error: "Questionnaire not found" });
    }

    res.json(questionnaire);
  } catch (error: any) {
    console.error("❌ Error fetching questionnaire:", error);
    res.status(500).json({ error: error.message });
  }
};

// ✅ Update questionnaire
export const updateQuestionnaire = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;

    const updated = await prisma.questionnaire.update({
      where: { id: Number(id) },
      data: {
        title: title || undefined,
        description: description || undefined,
        status: status || undefined,
      },
    });

    res.json(updated);
  } catch (error: any) {
    console.error("❌ Error updating questionnaire:", error);
    res.status(500).json({ error: error.message });
  }
};

// ✅ Publish questionnaire
export const publishQuestionnaire = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updated = await prisma.questionnaire.update({
      where: { id: Number(id) },
      data: { status: "PUBLISHED" },
    });
    res.json(updated);
  } catch (error: any) {
    console.error("❌ Error publishing questionnaire:", error);
    res.status(500).json({ error: error.message });
  }
};

// ✅ Delete questionnaire
export const deleteQuestionnaire = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.questionnaire.delete({
      where: { id: Number(id) },
    });

    res.json({ message: "Questionnaire deleted successfully" });
  } catch (error: any) {
    console.error("❌ Error deleting questionnaire:", error);
    res.status(500).json({ error: error.message });
  }
};