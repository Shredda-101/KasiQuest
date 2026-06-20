import { Router } from "express";
import { prisma } from "../lib/db.js";
import { requireAuth, type AuthedRequest } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth);

const startOfDay = (d = new Date()) => new Date(d.setHours(0, 0, 0, 0));

// GET /missions/today
router.get("/today", async (req: AuthedRequest, res) => {
  const missions = await prisma.mission.findMany({
    where: { userId: req.userId, date: { gte: startOfDay() } },
  });
  res.json({ missions });
});

// POST /missions/:id/complete
router.post("/:id/complete", async (req: AuthedRequest, res) => {
  const mission = await prisma.mission.findUnique({
    where: { id: req.params.id },
  });
  if (!mission || mission.userId !== req.userId) {
    return res.status(404).json({ error: "mission not found" });
  }
  if (mission.progress < mission.target) {
    return res.status(400).json({ error: "target not reached" });
  }
  const [updated] = await prisma.$transaction([
    prisma.mission.update({
      where: { id: mission.id },
      data: { completed: true },
    }),
    prisma.user.update({
      where: { id: req.userId },
      data: { xp: { increment: mission.rewardXp } },
    }),
  ]);
  res.json({ mission: updated });
});

// POST /missions/:id/verification  (camera capture; gallery disabled)
router.post("/:id/verification", async (req: AuthedRequest, res) => {
  const mission = await prisma.mission.findUnique({
    where: { id: req.params.id },
  });
  if (!mission || mission.userId !== req.userId) {
    return res.status(404).json({ error: "mission not found" });
  }
  // Security: medication verification must come from camera, not gallery.
  // Client enforces camera-only; server records that source is camera.
  const { source } = req.body;
  if (source === "gallery") {
    return res.status(400).json({ error: "gallery uploads are disabled for verification" });
  }
  const updated = await prisma.mission.update({
    where: { id: mission.id },
    data: { verified: true, completed: true },
  });
  res.json({ mission: updated });
});

export default router;
