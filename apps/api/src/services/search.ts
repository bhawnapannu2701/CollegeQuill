import Note from "../models/Note";
import Question from "../models/Question";

/**
 * Centralized search helpers in case we later add caching or aggregations.
 */

export async function searchNotes(params: {
  q?: string;
  subject?: string;
  semester?: string;
  tags?: string[];
  page?: number;
  limit?: number;
  sort?: "new" | "top";
}) {
  const { q = "", subject = "", semester = "", tags = [], page = 1, limit = 20, sort = "new" } = params;

  const filter: any = { isHidden: { $ne: true } };
  if (subject) filter.subject = subject;
  if (semester) filter.semester = semester;
  if (tags.length) filter.tags = { $all: tags };

  let cursor;
  if (q) {
    cursor = Note.find(
      { $text: { $search: q }, ...filter },
      { score: { $meta: "textScore" }, title: 1, subject: 1, semester: 1, tags: 1, upvotes: 1, views: 1, createdAt: 1 }
    ).sort({ score: { $meta: "textScore" }, createdAt: -1 });
  } else {
    const sortObj = sort === "top" ? { upvotes: -1, createdAt: -1 } : { createdAt: -1 };
    cursor = Note.find(filter, { title: 1, subject: 1, semester: 1, tags: 1, upvotes: 1, views: 1, createdAt: 1 }).sort(sortObj);
  }

  const items = await cursor.skip((page - 1) * limit).limit(limit).lean();
  const total = await Note.countDocuments(q ? { $text: { $search: q }, ...filter } : filter);
  return { page, limit, total, items };
}

export async function searchQuestions(params: {
  q?: string;
  subject?: string;
  semester?: string;
  tags?: string[];
  page?: number;
  limit?: number;
  sort?: "new" | "top";
}) {
  const { q = "", subject = "", semester = "", tags = [], page = 1, limit = 20, sort = "new" } = params;

  const filter: any = { isHidden: { $ne: true } };
  if (subject) filter.subject = subject;
  if (semester) filter.semester = semester;
  if (tags.length) filter.tags = { $all: tags };

  let cursor;
  if (q) {
    cursor = Question.find(
      { $text: { $search: q }, ...filter },
      { score: { $meta: "textScore" }, title: 1, subject: 1, semester: 1, tags: 1, upvotes: 1, views: 1, createdAt: 1 }
    ).sort({ score: { $meta: "textScore" }, createdAt: -1 });
  } else {
    const sortObj = sort === "top" ? { upvotes: -1, createdAt: -1 } : { createdAt: -1 };
    cursor = Question.find(filter, { title: 1, subject: 1, semester: 1, tags: 1, upvotes: 1, views: 1, createdAt: 1 }).sort(sortObj);
  }

  const items = await cursor.skip((page - 1) * limit).limit(limit).lean();
  const total = await Question.countDocuments(q ? { $text: { $search: q }, ...filter } : filter);
  return { page, limit, total, items };
}
