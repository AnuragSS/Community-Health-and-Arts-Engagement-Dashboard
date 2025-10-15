import { Request, Response } from "express";
import { prisma } from "../services/prismaClient";

/**
 * ✅ Create a new activity
 * Automatically links createdById from JWT middleware
 */
export const createActivity = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId;
    const { activityType, activityName, date, duration, location, notes } = req.body;

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized. Missing user token." });
    }

    if (!activityType || !activityName) {
      return res.status(400).json({ error: "Activity type and name are required." });
    }

    const activity = await prisma.activity.create({
      data: {
        createdById: Number(userId),
        activityType,
        activityName,
        date: date ? new Date(date) : new Date(),
        duration: duration ? Number(duration) : 0,
        location: location || "Not specified",
        notes: notes || null,
      },
      include: {
        createdBy: { select: { id: true, name: true, email: true } },
      },
    });

    console.log(`✅ Activity created: ${activity.activityName}`);
    res.status(201).json(activity);
  } catch (error: any) {
    console.error("❌ Activity creation error:", error);
    res.status(500).json({ error: error.message || "Failed to create activity." });
  }
};

/**
 * ✅ Get all activities
 * Returns recent activities with creator info
 */
export const getAllActivities = async (_: Request, res: Response) => {
  try {
    const activities = await prisma.activity.findMany({
      include: {
        createdBy: { select: { id: true, name: true, email: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    res.json(activities);
  } catch (error: any) {
    console.error("❌ Error fetching activities:", error);
    res.status(500).json({ error: "Failed to fetch activities." });
  }
};

/**
 * ✅ Get single activity by ID
 */
export const getActivityById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const activity = await prisma.activity.findUnique({
      where: { id: Number(id) },
      include: {
        createdBy: { select: { id: true, name: true, email: true } },
      },
    });

    if (!activity) {
      return res.status(404).json({ error: "Activity not found." });
    }

    res.json(activity);
  } catch (error: any) {
    console.error("❌ Error fetching activity by ID:", error);
    res.status(500).json({ error: "Failed to fetch activity details." });
  }
};

/**
 * ✅ Update existing activity
 */
export const updateActivity = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { activityType, activityName, date, duration, location, notes } = req.body;

    const existing = await prisma.activity.findUnique({
      where: { id: Number(id) },
    });

    if (!existing) {
      return res.status(404).json({ error: "Activity not found." });
    }

    const updated = await prisma.activity.update({
      where: { id: Number(id) },
      data: {
        activityType: activityType ?? existing.activityType,
        activityName: activityName ?? existing.activityName,
        date: date ? new Date(date) : existing.date,
        duration: duration ? Number(duration) : existing.duration,
        location: location ?? existing.location,
        notes: notes ?? existing.notes,
      },
    });

    console.log(`📝 Activity updated: ${updated.activityName}`);
    res.json(updated);
  } catch (error: any) {
    console.error("❌ Error updating activity:", error);
    res.status(500).json({ error: "Failed to update activity." });
  }
};

/**
 * ✅ Delete activity (soft or hard delete)
 */
export const deleteActivity = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const existing = await prisma.activity.findUnique({
      where: { id: Number(id) },
    });

    if (!existing) {
      return res.status(404).json({ error: "Activity not found." });
    }

    // Hard delete (can be changed to soft if needed)
    await prisma.activity.delete({
      where: { id: Number(id) },
    });

    console.log(`🗑️ Activity deleted: ${existing.activityName}`);
    res.json({ message: "Activity deleted successfully." });
  } catch (error: any) {
    console.error("❌ Error deleting activity:", error);
    res.status(500).json({ error: "Failed to delete activity." });
  }
};