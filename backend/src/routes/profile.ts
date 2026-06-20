import { Router } from "express";
import { prisma } from "../lib/db.js";
import { requireAuth, type AuthedRequest } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const router = Router();

router.use(requireAuth);

// GET /profile
router.get("/", async (req: AuthedRequest, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.userId },
    select: {
      id: true,
      displayName: true,
      email: true,
      avatar: true,
      xp: true,
      rank: true,
      streak: true,
      stepsToday: true,
    },
  });
  if (!user) return res.status(404).json({ error: "user not found" });
  res.json({ profile: user });
});

// PATCH /profile/avatar  (multipart: field "avatar")
// Validates type & size via upload middleware; stores URL after cloud upload.
router.patch("/avatar", upload.single("avatar"), async (req: AuthedRequest, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "avatar image is required" });
  }
  // TODO: upload req.file.buffer to cloud storage (S3/R2) and persist returned URL.
  const avatarUrl = `local://avatars/${req.userId}-${Date.now()}-${req.file.originalname}`;
  await prisma.user.update({
    where: { id: req.userId },
    data: { avatar: avatarUrl },
  });
  res.json({ avatar: avatarUrl });
});

export default router;
