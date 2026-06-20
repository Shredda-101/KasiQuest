import { Router } from "express";
import { prisma } from "../lib/db.js";
import { requireAuth, type AuthedRequest } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const router = Router();

router.use(requireAuth);

// GET /community/posts
router.get("/posts", async (_req, res) => {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
    include: { _count: { select: { comments: true } } },
  });
  res.json({ posts });
});

// POST /community/posts  (optional image; disabled for medication verification)
router.post(
  "/posts",
  upload.single("image"),
  async (req: AuthedRequest, res) => {
    const { body: text, isMedicationVerification } = req.body;
    if (!text) return res.status(400).json({ error: "body is required" });

    // Security requirement: no gallery upload for medication verification.
    const imageUrl =
      isMedicationVerification === "true" || isMedicationVerification === true
        ? null
        : req.file
          ? `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`
          : null;

    const post = await prisma.post.create({
      data: { authorId: req.userId!, body: text, imageUrl },
    });
    res.status(201).json({ post });
  }
);

// POST /community/posts/:id/like
router.post("/posts/:id/like", async (req: AuthedRequest, res) => {
  const post = await prisma.post.update({
    where: { id: req.params.id },
    data: { likes: { increment: 1 } },
  });
  res.json({ likes: post.likes });
});

// POST /community/posts/:id/comments
router.post("/posts/:id/comments", async (req: AuthedRequest, res) => {
  const { body } = req.body;
  if (!body) return res.status(400).json({ error: "body is required" });
  const comment = await prisma.comment.create({
    data: { postId: req.params.id, authorId: req.userId!, body },
  });
  res.status(201).json({ comment });
});

export default router;
