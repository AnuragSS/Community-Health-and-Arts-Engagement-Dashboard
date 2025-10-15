import { Router } from "express";
import jwt from "jsonwebtoken";
import { prisma } from "../services/prismaClient";
import { register, login, me } from "../controllers/authController";
import { requireAuth } from "../middleware/auth";

const router = Router();

// 🔑 Environment Secrets
const JWT_SECRET = process.env.JWT_SECRET || "supersecret!@#";
const REFRESH_SECRET = process.env.REFRESH_SECRET || "refreshsecret!@#";

/**
 * -------------------------------------------------------
 * 🧩 AUTH ROUTES — REGISTER / LOGIN / PROFILE / REFRESH
 * -------------------------------------------------------
 */

// ✅ Register New User
router.post("/register", register);

// ✅ Login Existing User
router.post("/login", login);

// ✅ Fetch Current Authenticated User
router.get("/me", requireAuth, me);

// ✅ Refresh Token Endpoint
router.post("/refresh", async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({ error: "Refresh token required." });
    }

    // 🔍 Verify refresh token
    const decoded: any = jwt.verify(refreshToken, REFRESH_SECRET);

    // 🔍 Ensure user still exists
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
    });

    if (!user) {
      return res.status(404).json({ error: "User not found." });
    }

    // 🔑 Issue new access token
    const newAccessToken = jwt.sign({ userId: user.id }, JWT_SECRET, {
      expiresIn: "1h",
    });

    // 🔁 Optionally re-issue a new refresh token (optional but safer)
    const newRefreshToken = jwt.sign({ userId: user.id }, REFRESH_SECRET, {
      expiresIn: "7d",
    });

    return res.status(200).json({
      message: "Tokens refreshed successfully.",
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    });
  } catch (error: any) {
    console.error("❌ Refresh token error:", error);
    return res
      .status(401)
      .json({ error: "Invalid or expired refresh token." });
  }
});

export default router;