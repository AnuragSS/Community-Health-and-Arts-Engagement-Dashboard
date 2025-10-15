import { Request, Response } from "express";
import { prisma } from "../services/prismaClient";

// GET /api/dashboard/summary
export const getDashboardSummary = async (req: Request, res: Response) => {
  try {
    // Basic counts
    const [
      userCount,
      participantCount,
      activityCount,
      questionnaireCount,
      participationCount,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.participant.count(),
      prisma.activity.count(),
      prisma.questionnaire.count(),
      prisma.participationEntry.count(),
    ]);

    // Recent participations (past 7 days)
    const last7DaysRaw = await prisma.participationEntry.groupBy({
      by: ["submittedAt"],
      _count: { _all: true },
      where: {
        submittedAt: {
          gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        },
      },
      orderBy: { submittedAt: "asc" },
    });

    // Map and simplify results
    const last7Days = last7DaysRaw.map(
      (entry: { submittedAt: Date; _count: { _all: number } }) => ({
        date: entry.submittedAt,
        count: entry._count._all,
      })
    );

    // Build final JSON response
    res.json({
      totals: {
        users: userCount,
        participants: participantCount,
        activities: activityCount,
        questionnaires: questionnaireCount,
        participations: participationCount,
      },
      recentActivity: last7Days,
    });
  } catch (error: any) {
    console.error("Dashboard summary error:", error);
    res.status(500).json({ error: "Failed to load dashboard summary" });
  }
};

// GET /api/dashboard/recent-activities
export const getRecentActivities = async (req: Request, res: Response) => {
  try {
    const recentActivities = await prisma.activity.findMany({
      take: 10,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        activityName: true,
        activityType: true,
        date: true,
        duration: true,
        location: true,
      },
    });

    res.json(recentActivities);
  } catch (error: any) {
    console.error("Recent activities error:", error);
    res.status(500).json({ error: "Failed to fetch recent activities" });
  }
};