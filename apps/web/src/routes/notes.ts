import { Router } from "express";
import { NoteModel } from "../models/Note.js";

const router = Router();

/**
 * GET /api/notes
 * Query:
 *  - q: text search (title/body)
 *  - subject: string
 *  - semester: number
 *  - tags: comma-separated list (requires all)
 *  - page: number (default 1)
 *  - limit: number (default 20, max 50)
 */
router.get("/", async (req, res) => {
  try {
    const { q, subject, semester, tags, limit = "20", page = "1" } = req.query as Record<string, string>;

    const filter: any = {};
    if (subject) filter.subject = subject;
    if (semester) filter.semester = Number(semester);
    if (tags) filter.tags = { $all: tags.split(",").map((t) => t.trim()).filter(Boolean) };
    if (q && q.trim()) filter.$text = { $search: q.trim() };

    const lim = Math.min(Math.max(parseInt(limit, 10) || 20, 1), 50);
    const pg = Math.max(parseInt(page, 10) || 1, 1);

    const [items, total] = await Promise.all([
      NoteModel.find(filter)
        .sort(q ? { score: { $meta: "textScore" } } : { createdAt: -1 })
        .skip((pg - 1) * lim)
        .limit(lim),
      NoteModel.countDocuments(filter),
    ]);

    res.json({
      items,
      total,
      page: pg,
      pages: Math.ceil(total / lim),
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to list notes" });
  }
});

/**
 * POST /api/notes
 * Body: { title, body, subject, semester, tags? }
 */
router.post("/", async (req, res) => {
  try {
    const { title, body, subject, semester, tags } = req.body || {};

    if (!title || !body || !subject || !semester) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const doc = await NoteModel.create({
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
    res.status(500).json({ error: "Failed to create note" });
  }
});

/**
 * GET /api/notes/:id
 */
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const doc = await NoteModel.findById(id);
    if (!doc) return res.status(404).json({ error: "Note not found" });

    // Increment views (fire-and-forget)
    NoteModel.updateOne({ _id: id }, { $inc: { views: 1 } }).catch(() => {});
    res.json(doc);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to fetch note" });
  }
});

/**
 * PUT /api/notes/:id
 * Body: { title, body, subject, semester, tags? }
 */
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, body, subject, semester, tags } = req.body || {};

    if (!title || !body || !subject || !semester) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const updated = await NoteModel.findByIdAndUpdate(
      id,
      {
        $set: {
          title: String(title),
          body: String(body),
          subject: String(subject),
          semester: Number(semester),
          tags: Array.isArray(tags)
            ? tags.map((t: any) => String(t)).slice(0, 20)
            : typeof tags === "string"
            ? tags.split(",").map((t: string) => t.trim()).filter(Boolean).slice(0, 20)
            : [],
        },
      },
      { new: true }
    );

    if (!updated) return res.status(404).json({ error: "Note not found" });
    res.json(updated);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to update note" });
  }
});

export default router;
