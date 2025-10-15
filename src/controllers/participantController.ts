// src/controllers/participantController.ts
import { Request, Response } from "express";
import {prisma} from "../services/prismaClient"; // ✅ FIXED import (your backend uses this pattern)

export const createParticipant = async (req: Request, res: Response) => {
  try {
    const { name, age, gender, postcode, externalId } = req.body;

    if (!name || !age || !gender || !postcode) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const participant = await prisma.participant.create({
      data: {
        name,
        age: parseInt(age),
        gender,
        postcode,
        externalId: externalId || null,
      },
    });

    res.status(201).json(participant);
  } catch (err: any) {
    console.error("❌ Create participant error:", err);
    res.status(500).json({ error: "Error creating participant" });
  }
};

export const getAllParticipants = async (_: Request, res: Response) => {
  try {
    const participants = await prisma.participant.findMany({
      orderBy: { createdAt: "desc" },
    });
    res.json(participants);
  } catch (err: any) {
    console.error("❌ Fetch participants error:", err);
    res.status(500).json({ error: "Error fetching participants" });
  }
};

export const getParticipantById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const participant = await prisma.participant.findUnique({
      where: { id: Number(id) },
      include: {
        participations: true,
        focusGroups: true,
      },
    });
    if (!participant)
      return res.status(404).json({ message: "Participant not found" });
    res.json(participant);
  } catch (err: any) {
    res.status(500).json({ error: "Error fetching participant details" });
  }
};

export const updateParticipant = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data = req.body;
    const updated = await prisma.participant.update({
      where: { id: Number(id) },
      data,
    });
    res.json(updated);
  } catch (err: any) {
    console.error("❌ Update participant error:", err);
    res.status(500).json({ error: "Error updating participant" });
  }
};

export const deleteParticipant = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.participant.update({
      where: { id: Number(id) },
      data: { deletedAt: new Date() },
    });
    res.json({ message: "Participant soft-deleted" });
  } catch (err: any) {
    console.error("❌ Delete participant error:", err);
    res.status(500).json({ error: "Error deleting participant" });
  }
};