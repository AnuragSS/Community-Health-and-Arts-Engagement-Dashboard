import app from "./app";
import dotenv from "dotenv";
import { prisma } from "./services/prismaClient";

dotenv.config();

const PORT = process.env.PORT || 4000;

/**
 * ✅ Start the Express Server
 */
const server = app.listen(PORT, () => {
  console.log(`⚡️ Server is running at: http://localhost:${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || "development"}`);
});

/**
 * 🧩 Global Error Handler
 */
process.on("uncaughtException", (err) => {
  console.error("❌ Uncaught Exception:", err);
  server.close(() => process.exit(1));
});

process.on("unhandledRejection", (reason) => {
  console.error("❌ Unhandled Promise Rejection:", reason);
  server.close(() => process.exit(1));
});

/**
 * 🧹 Graceful Shutdown (for Prisma / Docker / PM2)
 */
process.on("SIGTERM", async () => {
  console.log("🧹 SIGTERM received. Closing server gracefully...");
  await prisma.$disconnect();
  server.close(() => {
    console.log("✅ Server closed cleanly.");
    process.exit(0);
  });
});