import { Router } from "express";
import { prisma } from "../lib/db.js";
import { requireAuth, type AuthedRequest } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth);

const startOfDay = (d = new Date()) => {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
};

// POST /steps/sync  — accept a pedometer / HealthKit / Google Fit payload
router.post("/sync", async (req: AuthedRequest, res) => {
  const { count } = req.body;
  if (typeof count !== "number" || count < 0) {
    return res.status(400).json({ error: "count must be a non-negative number" });
  }
  await prisma.user.update({
    where: { id: req.userId },
    data: { stepsToday: count },
  });
  res.json({ synced: true, stepsToday: count });
});

// GET /steps/today
router.get("/today", async (req: AuthedRequest, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.userId },
    select: { stepsToday: true },
  });
  res.json({ steps: user?.stepsToday ?? 0, date: startOfDay() });
});

export default router;
