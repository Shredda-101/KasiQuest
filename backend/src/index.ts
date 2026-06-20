import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";

import auth from "./routes/auth.js";
import profile from "./routes/profile.js";
import missions from "./routes/missions.js";
import township from "./routes/township.js";
import steps from "./routes/steps.js";
import community from "./routes/community.js";
import leaderboards from "./routes/leaderboards.js";

const app = express();

app.use(cors());
app.use(express.json());

// Rate limiting: login (brute-force protection)
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use("/auth/login", loginLimiter);

// Rate limiting: posting (spam protection)
const postLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use("/community/posts", postLimiter);

app.use("/auth", auth);
app.use("/profile", profile);
app.use("/missions", missions);
app.use("/township", township);
app.use("/steps", steps);
app.use("/community", community);
app.use("/leaderboards", leaderboards);

app.get("/health", (_req, res) => res.json({ ok: true }));

const port = Number(process.env.PORT) || 4000;
app.listen(port, () => console.log(`KasiQuest API listening on :${port}`));
