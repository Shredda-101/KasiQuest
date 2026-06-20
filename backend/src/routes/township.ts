import { Router } from "express";
import { prisma } from "../lib/db.js";
import { requireAuth, type AuthedRequest } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth);

// Rank ladder: XP thresholds -> township tier + visual colour grading.
const RANKS = [
  { name: "Newcomer", minXp: 0, palette: "desaturated" },
  { name: "Local", minXp: 200, palette: "muted" },
  { name: "Rising", minXp: 600, palette: "warm" },
  { name: "Pillar", minXp: 1200, palette: "vivid" },
  { name: "Legend", minXp: 2400, palette: "radiant" },
];

function townshipFor(xp: number, streak: number) {
  let rank = RANKS[0];
  for (const r of RANKS) if (xp >= r.minXp) rank = r;
  return {
    rank: rank.name,
    palette: rank.palette,
    streetRepair: Math.min(100, Math.floor(xp / 24)),
    energyLevel: Math.min(100, streak * 10 + 20),
    nextRankXp: nextRank(rank.name),
  };
}

function nextRank(name: string): number | null {
  const i = RANKS.findIndex((r) => r.name === name);
  return i >= 0 && i < RANKS.length - 1 ? RANKS[i + 1].minXp : null;
}

// GET /township
router.get("/", async (req: AuthedRequest, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.userId },
    select: { xp: true, streak: true },
  });
  if (!user) return res.status(404).json({ error: "user not found" });
  res.json({ township: townshipFor(user.xp, user.streak) });
});

// GET /township/progression  — ladder + distance to next rank
router.get("/progression", async (req: AuthedRequest, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.userId },
    select: { xp: true, streak: true },
  });
  if (!user) return res.status(404).json({ error: "user not found" });
  const t = townshipFor(user.xp, user.streak);
  res.json({
    current: t.rank,
    palette: t.palette,
    xp: user.xp,
    nextRankXp: t.nextRankXp,
    xpToNext: t.nextRankXp === null ? null : t.nextRankXp - user.xp,
    ladder: RANKS,
  });
});

export default router;
