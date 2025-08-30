import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "@/lib/api";
import { burstConfetti } from "@/lib/effects";
import { useAchievements } from "@/providers/Achievements";

export default function NoteCreate() {
  const nav = useNavigate();
  const { award } = useAchievements();

  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [semester, setSemester] = useState<number | "">("");
  const [tags, setTags] = useState<string>("");
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null); setMsg(null);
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
        tags: tags.split(",").map(t => t.trim()).filter(Boolean),
      };
      const created = await api<any>("/notes", { method: "POST", body: JSON.stringify(payload) });
      setMsg("Note created!");
      burstConfetti();
      award("first-note", "First Note Created!", 50);
      if (created?._id) nav(`/notes/${created._id}`); else nav("/notes");
    } catch (e: any) {
      setErr(e?.message || "Failed to create note");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-3xl font-bold">Create Note</h1>
        <Link to="/notes" className="btn-outline">← Back to notes</Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 card">
        <div>
          <label className="block text-sm mb-1">Title *</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={160} required />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-sm mb-1">Subject *</label>
            <input value={subject} onChange={(e) => setSubject(e.target.value)} maxLength={40} required />
          </div>
          <div>
            <label className="block text-sm mb-1">Semester *</label>
            <input type="number" min={1} max={12} value={semester}
                   onChange={(e) => setSemester(e.target.value ? Number(e.target.value) : "")} required />
          </div>
          <div>
            <label className="block text-sm mb-1">Tags (comma)</label>
            <input value={tags} onChange={(e) => setTags(e.target.value)} />
          </div>
        </div>

        <div>
          <label className="block text-sm mb-1">Body *</label>
          <textarea className="min-h-[200px]" value={body} onChange={(e) => setBody(e.target.value)} maxLength={20000} required />
          <div className="text-xs text-gray-500 mt-1">{body.length}/20000</div>
        </div>

        <div className="flex items-center gap-3">
          <button type="submit" disabled={busy} className="btn-primary">
            {busy ? "Creating…" : "Create note"}
          </button>
          {msg && <span className="text-emerald-600 text-sm">{msg}</span>}
          {err && <span className="text-red-600 text-sm">{err}</span>}
        </div>
      </form>
    </div>
  );
}
