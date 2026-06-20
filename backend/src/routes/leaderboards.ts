import { Router } from "express";
import { prisma } from "../lib/db.js";

const router = Router();

// Helper: build a windowed leaderboard on a given stat.
async function leaderboard(field: "stepsToday" | "xp", limit = 100) {
  return prisma.user.findMany({
    orderBy: { [field]: "desc" },
    take: limit,
    select: { id: true, displayName: true, avatar: true, [field]: true },
  });
}

// GET /leaderboards/daily  — today's step counts
router.get("/daily", async (_req, res) => {
  const entries = await leaderboard("stepsToday");
  res.json({ scope: "daily", entries });
});

// GET /leaderboards/weekly  — total XP this cycle (stub: lifetime XP)
router.get("/weekly", async (_req, res) => {
  const entries = await leaderboard("xp");
  res.json({ scope: "weekly", entries });
});

// GET /leaderboards/monthly  — total XP this cycle (stub: lifetime XP)
router.get("/monthly", async (_req, res) => {
  const entries = await leaderboard("xp", 500);
  res.json({ scope: "monthly", entries });
});

export default router;
