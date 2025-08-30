import { Router, Request, Response, NextFunction } from "express";
import { z } from "zod";
import Report from "../models/Report";
import { writeLimiter } from "../middleware/rateLimit";
import { requireRole, resolveRole } from "../middleware/rbac";

const router = Router();
router.use(resolveRole);

// ---- Create a report (any authed user) ----
router.post("/", writeLimiter, async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.auth?.uid) return res.status(401).json({ error: "Unauthorized" });

    const schema = z.object({
      targetType: z.enum(["note", "question", "answer"]),
      targetId: z.string().min(1),
      reason: z.string().min(3).max(500)
    });

    const body = schema.parse(req.body);

    const doc = await Report.create({
      ...body,
      reporterId: req.auth.uid
    });

    res.status(201).json(doc);
  } catch (e) {
    next(e);
  }
});

// ---- List reports (moderator+) ----
router.get("/", requireRole("mod"), async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const items = await Report.find().sort({ createdAt: -1 }).limit(200).lean();
    res.json({ total: items.length, items });
  } catch (e) {
    next(e);
  }
});

// ---- Update report status (moderator+) ----
router.patch("/:id/status", writeLimiter, requireRole("mod"), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { status } = z.object({ status: z.enum(["open", "closed"]) }).parse(req.body);
    const updated = await Report.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!updated) return res.status(404).json({ error: "Report not found" });
    res.json(updated);
  } catch (e) {
    next(e);
  }
});

export default router;
