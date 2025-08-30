import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { api } from "@/lib/api";

type Note = {
  _id: string;
  title: string;
  body: string;
  subject: string;
  semester: number;
  tags: string[];
};

export default function NoteEdit() {
  const { id } = useParams<{ id: string }>();
  const nav = useNavigate();

  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [semester, setSemester] = useState<number | "">("");
  const [tags, setTags] = useState<string>("");
  const [body, setBody] = useState("");

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  // Load existing note
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setLoading(true);
        const n = await api<Note>(`/notes/${id}`);
        if (!alive) return;
        setTitle(n.title);
        setSubject(n.subject);
        setSemester(n.semester);
        setTags(n.tags?.join(", ") || "");
        setBody(n.body);
      } catch (e: any) {
        if (!alive) return;
        setErr(e?.message || "Failed to load note");
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => { alive = false; };
  }, [id]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    setMsg(null);

    if (!title.trim() || !subject.trim() || !semester || !body.trim()) {
      setErr("Please fill all required fields (Title, Subject, Semester, Body).");
      return;
    }

    setBusy(true);
    try {
      const payload = {
        title: title.trim(),
        subject: subject.trim(),
        semester: Number(semester),
        body: body.trim(),
        tags: tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      };

      await api(`/notes/${id}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      });

      setMsg("Note updated!");
      nav(`/notes/${id}`);
    } catch (e: any) {
      setErr(e?.message || "Failed to update note");
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <div className="text-sm text-gray-500">Loading…</div>;

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-3xl font-display font-bold">Edit Note</h1>
        <Link to={`/notes/${id}`} className="text-sm text-primary hover:underline">
          ← Back
        </Link>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block text-sm mb-1">Title *</label>
          <input
            className="w-full border rounded px-3 py-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={160}
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-sm mb-1">Subject *</label>
            <input
              className="w-full border rounded px-3 py-2"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              maxLength={40}
              required
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Semester *</label>
            <input
              type="number"
              min={1}
              max={12}
              className="w-full border rounded px-3 py-2"
              value={semester}
              onChange={(e) => setSemester(e.target.value ? Number(e.target.value) : "")}
              required
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Tags (comma separated)</label>
            <input
              className="w-full border rounded px-3 py-2"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm mb-1">Body *</label>
          <textarea
            className="w-full border rounded px-3 py-2 min-h-[200px]"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            maxLength={20000}
            required
          />
          <div className="text-xs text-gray-500 mt-1">{body.length}/20000</div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={busy}
            className="px-5 py-2 rounded-lg bg-primary text-white hover:bg-primary/90 disabled:opacity-60"
          >
            {busy ? "Saving…" : "Save changes"}
          </button>
          {msg && <span className="text-emerald-600 text-sm">{msg}</span>}
          {err && <span className="text-red-600 text-sm">{err}</span>}
        </div>
      </form>
    </div>
  );
}
