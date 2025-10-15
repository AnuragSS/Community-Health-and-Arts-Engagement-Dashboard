import { Request, Response } from "express";
import { prisma } from "../services/prismaClient";
import { Parser } from "json2csv";
import PDFDocument from "pdfkit";
import stream from "stream";

export const exportCSV = async (_: Request, res: Response) => {
  try {
    const [participants, activities, focusGroups] = await Promise.all([
      prisma.participant.findMany(),
      prisma.activity.findMany(),
      prisma.focusGroupEntry.findMany(),
    ]);

    const parser = new Parser();
    const csvData = parser.parse({ participants, activities, focusGroups });

    res.header("Content-Type", "text/csv");
    res.attachment("community_data_export.csv");
    res.send(csvData);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const exportPDF = async (_: Request, res: Response) => {
  try {
    const [participants, activities, focusGroups] = await Promise.all([
      prisma.participant.count(),
      prisma.activity.count(),
      prisma.focusGroupEntry.count(),
    ]);

    const doc = new PDFDocument();
    const passThrough = new stream.PassThrough();
    doc.pipe(passThrough);

    doc.fontSize(18).text("Community Health & Arts Engagement Summary", { underline: true });
    doc.moveDown();
    doc.fontSize(12).text(`Total Participants: ${participants}`);
    doc.text(`Total Activities: ${activities}`);
    doc.text(`Total Focus Groups: ${focusGroups}`);
    doc.moveDown().text("Generated automatically by the Community Dashboard.");

    doc.end();
    res.setHeader("Content-Type", "application/pdf");
    passThrough.pipe(res);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
