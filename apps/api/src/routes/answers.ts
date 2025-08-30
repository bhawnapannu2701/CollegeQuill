import { Router, Request, Response, NextFunction } from "express";
import { z } from "zod";
import Answer from "../models/Answer";
import Question from "../models/Question";
import { writeLimiter } from "../middleware/rateLimit";
import { requireRole, resolveRole } from "../middleware/rbac";

const router = Router();
router.use(resolveRole);

// ---------- Schemas ----------
const CreateAnswerSchema = z.object({
  questionId: z.string().min(1),
  body: z.string().min(1)
});

const UpdateAnswerSchema = z.object({
  body: z.string().min(1)
});

function isOwnerOrPrivileged(req: Request, authorId: string) {
  const uid = req.auth?.uid;
  const role = req.auth?.role || "student";
  if (!uid) return false;
  if (uid === authorId) return true;
  if (role === "mod" || role === "admin") return true;
  return false;
}

// ---------- List answers for a question ----------
/**
 * GET /api/answers?questionId=xxx&page=1&limit=20&sort=new|top
 */
router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const questionId = (req.query.questionId as string) || "";
    if (!questionId) return res.status(400).json({ error: "questionId is required" });

    const page = Math.max(parseInt((req.query.page as string) || "1", 10), 1);
    const limit = Math.min(Math.max(parseInt((req.query.limit as string) || "20", 10), 1), 50);
    const sortKey = (req.query.sort as string) || "new"; // new | top
    const sort = sortKey === "top" ? { upvotes: -1, createdAt: -1 } : { createdAt: -1 };

    const filter: any = { questionId, isHidden: { $ne: true } };

    const items = await Answer.find(filter).sort(sort).skip((page - 1) * limit).limit(limit).lean();
    const total = await Answer.countDocuments(filter);

    res.json({ page, limit, total, items });
  } catch (e) {
    next(e);
  }
});

// ---------- Get single answer ----------
router.get("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const a = await Answer.findById(req.params.id).lean();
    if (!a) return res.status(404).json({ error: "Answer not found" });

    // If hidden, only owner or privileged can see
    if (a.isHidden && !isOwnerOrPrivileged(req, a.authorId)) {
      return res.status(403).json({ error: "Hidden answer" });
    }

    res.json(a);
  } catch (e) {
    next(e);
  }
});

// ---------- Create ----------
router.post("/", writeLimiter, async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.auth?.uid) return res.status(401).json({ error: "Unauthorized" });
    const parsed = CreateAnswerSchema.parse(req.body);

    // Ensure question exists and is not hidden (unless privileged)
    const q = await Question.findById(parsed.questionId).lean();
    if (!q) return res.status(404).json({ error: "Question not found" });
    if (q.isHidden && !isOwnerOrPrivileged(req, q.authorId)) {
      return res.status(403).json({ error: "Cannot answer a hidden question" });
    }

    const doc = await Answer.create({
      ...parsed,
      authorId: req.auth.uid
    });

    res.status(201).json(doc);
  } catch (e) {
    next(e);
  }
});

// ---------- Update ----------
router.put("/:id", writeLimiter, async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.auth?.uid) return res.status(401).json({ error: "Unauthorized" });
    const parsed = UpdateAnswerSchema.parse(req.body);

    const existing = await Answer.findById(req.params.id);
    if (!existing) return res.status(404).json({ error: "Answer not found" });

    if (!isOwnerOrPrivileged(req, existing.authorId)) {
      return res.status(403).json({ error: "Forbidden" });
    }

    existing.body = parsed.body;
    await existing.save();

    res.json(existing);
  } catch (e) {
    next(e);
  }
});

// ---------- Delete ----------
router.delete("/:id", writeLimiter, async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.auth?.uid) return res.status(401).json({ error: "Unauthorized" });

    const existing = await Answer.findById(req.params.id);
    if (!existing) return res.status(404).json({ error: "Answer not found" });

    if (!isOwnerOrPrivileged(req, existing.authorId)) {
      return res.status(403).json({ error: "Forbidden" });
    }

    await existing.deleteOne();
    res.json({ ok: true });
  } catch (e) {
    next(e);
  }
});

// ---------- Hide/Unhide (Moderator+) ----------
router.patch("/:id/visibility", writeLimiter, requireRole("mod"), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { isHidden } = z.object({ isHidden: z.boolean() }).parse(req.body);
    const updated = await Answer.findByIdAndUpdate(req.params.id, { isHidden }, { new: true });
    if (!updated) return res.status(404).json({ error: "Answer not found" });
    res.json(updated);
  } catch (e) {
    next(e);
  }
});

// ---------- Accept answer (Question owner or Moderator+) ----------
/**
 * POST /api/answers/:id/accept
 * Sets the answer as accepted on its parent question.
 */
router.post("/:id/accept", writeLimiter, async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.auth?.uid) return res.status(401).json({ error: "Unauthorized" });

    const ans = await Answer.findById(req.params.id).lean();
    if (!ans) return res.status(404).json({ error: "Answer not found" });

    const q = await Question.findById(ans.questionId);
    if (!q) return res.status(404).json({ error: "Parent question not found" });

    const isPrivileged = isOwnerOrPrivileged(req, q.authorId);
    if (!isPrivileged) return res.status(403).json({ error: "Only question owner or moderator can accept" });

    q.acceptedAnswerId = ans._id.toString();
    await q.save();

    res.json({ ok: true, acceptedAnswerId: q.acceptedAnswerId });
  } catch (e) {
    next(e);
  }
});

export default router;
