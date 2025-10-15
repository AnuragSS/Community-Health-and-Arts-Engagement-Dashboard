import { Request, Response } from "express";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const gemini = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export const summarizeInsights = async (req: Request, res: Response) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const model = gemini.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);
    const summary = result.response.text();

    return res.json({ summary });
  } catch (error: any) {
    console.error("Gemini summarization error:", error);
    return res.status(500).json({
      error: "Failed to summarize insights",
      details: error.message || error,
    });
  }
};
