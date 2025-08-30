import { Router } from "express";
import mongoose from "mongoose";
import { QuestionModel } from "../models/Question.js";

const router = Router();

/**
 * GET /api/questions
 * Query:
 *  - q, subject, semester, tags, page, limit
 */
router.get("/", async (req, res) => {
  try {
    const { q, subject, semester, tags, limit = "20", page = "1" } = req.query as Record<string, string>;
    const filter: any = {};
    if (subject) filter.subject = subject;
    if (semester) filter.semester = Number(semester);
    if (tags) filter.tags = { $all: tags.split(",").map(t => t.trim()).filter(Boolean) };
    if (q && q.trim()) filter.$text = { $search: q.trim() };

    const lim = Math.min(Math.max(parseInt(limit, 10) || 20, 1), 50);
    const pg = Math.max(parseInt(page, 10) || 1, 1);

    const [items, total] = await Promise.all([
      QuestionModel.find(filter)
        .sort(q ? { score: { $meta: "textScore" } } : { createdAt: -1 })
        .skip((pg - 1) * lim)
        .limit(lim),
      QuestionModel.countDocuments(filter),
    ]);

    res.json({ items, total, page: pg, pages: Math.ceil(total / lim) });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to list questions" });
  }
});

/**
 * POST /api/questions
 * Body: { title, body, subject, semester, tags? }
 */
router.post("/", async (req, res) => {
  try {
    const { title, body, subject, semester, tags } = req.body || {};
    if (!title || !body || !subject || !semester) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    const doc = await QuestionModel.create({
      title: String(title),
      body: String(body),
      subject: String(subject),
      semester: Number(semester),
      tags: Array.isArray(tags)
        ? tags.map((t: any) => String(t)).slice(0, 20)
        : typeof tags === "string"
        ? tags.split(",").map((t: string) => t.trim()).filter(Boolean).slice(0, 20)
        : [],
    });
    res.status(201).json(doc);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to create question" });
  }
});

/**
 * GET /api/questions/:id
 */
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(400).json({ error: "Invalid id" });
    const doc = await QuestionModel.findById(id);
    if (!doc) return res.status(404).json({ error: "Question not found" });
    QuestionModel.updateOne({ _id: id }, { $inc: { views: 1 } }).catch(() => {});
    res.json(doc);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to fetch question" });
  }
});

/**
 * POST /api/questions/:id/answer
 * Body: { body, authorName? }
 */
router.post("/:id/answer", async (req, res) => {
  try {
    const { id } = req.params;
    const { body, authorName } = req.body || {};
    if (!mongoose.isValidObjectId(id)) return res.status(400).json({ error: "Invalid id" });
    if (!body || !String(body).trim()) return res.status(400).json({ error: "Answer body required" });

    const updated = await QuestionModel.findByIdAndUpdate(
      id,
      { $push: { answers: { body: String(body).trim(), authorName: authorName ? String(authorName).trim() : undefined } } },
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: "Question not found" });
    res.json(updated);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to add answer" });
  }
});

/**
 * POST /api/questions/:id/upvote
 */
router.post("/:id/upvote", async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(400).json({ error: "Invalid id" });
    const updated = await QuestionModel.findByIdAndUpdate(id, { $inc: { upvotes: 1 } }, { new: true });
    if (!updated) return res.status(404).json({ error: "Question not found" });
    res.json({ upvotes: updated.upvotes ?? 0, _id: updated._id });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to upvote" });
  }
});

/**
 * POST /api/questions/:id/answers/:answerId/upvote
 */
router.post("/:id/answers/:answerId/upvote", async (req, res) => {
  try {
    const { id, answerId } = req.params;
    if (!mongoose.isValidObjectId(id) || !mongoose.isValidObjectId(answerId)) {
      return res.status(400).json({ error: "Invalid id" });
    }
    await QuestionModel.updateOne(
      { _id: id, "answers._id": answerId },
      { $inc: { "answers.$.upvotes": 1 } }
    );
    const q = await QuestionModel.findById(id);
    const ans = q?.answers.id(answerId);
    if (!ans) return res.status(404).json({ error: "Answer not found" });
    res.json({ upvotes: ans.upvotes ?? 0, _id: answerId });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to upvote answer" });
  }
});

/**
 * DELETE /api/questions/:id
 */
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(400).json({ error: "Invalid id" });
    const del = await QuestionModel.findByIdAndDelete(id);
    if (!del) return res.status(404).json({ error: "Question not found" });
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to delete question" });
  }
});

export default router;
