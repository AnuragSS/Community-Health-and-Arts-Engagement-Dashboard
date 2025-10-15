import { Router } from "express";
import axios from "axios";

const router = Router();

/**
 * 🧠 POST /api/insights/summarize
 * Uses Gemini 2.5 Flash (latest stable) model for structured summarization
 */
router.post("/summarize", async (req, res) => {
  try {
    const { prompt } = req.body;

    // ✅ Validate input
    if (!prompt || prompt.trim() === "") {
      return res.status(400).json({ error: "Prompt text is required" });
    }

    const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
    if (!GEMINI_API_KEY) {
      return res.status(500).json({ error: "Missing GEMINI_API_KEY" });
    }

    // 🧠 Add clear instruction for Gemini to format output neatly
    const formattedPrompt = `
      Please summarize the following content in clear, well-structured bullet points 
      with numbered sections and short headings. Avoid long paragraphs.
      Use readable formatting suitable for display inside a dashboard chat panel.

      Content:
      ${prompt}
    `;

    // ✅ Updated Gemini 2.5 endpoint (October 2025)
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        contents: [{ parts: [{ text: formattedPrompt }] }],
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    // ✅ Extract text safely
    let summary =
      response.data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No summary generated.";

    // 🧹 Clean and normalize text output
    summary = summary
      .replace(/\*\*/g, "") // remove markdown bolds
      .replace(/\n{2,}/g, "\n") // collapse double newlines
      .replace(/•/g, "• ") // ensure bullet spacing
      .trim();

    console.log("✅ Gemini summary generated successfully!");
    res.json({ summary });
  } catch (error: any) {
    console.error(
      "❌ Gemini summarization error:",
      error.response?.data || error.message
    );
    res.status(500).json({
      error: "Failed to summarize insights",
      details: error.response?.data || error.message,
    });
  }
});

export default router;
