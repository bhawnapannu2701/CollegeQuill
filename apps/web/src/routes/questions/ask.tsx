import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "@/lib/api";

export default function AskQuestion() {
  const nav = useNavigate();
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [semester, setSemester] = useState<number | "">("");
  const [tags, setTags] = useState("");
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    if (!title.trim() || !body.trim() || !subject.trim() || !semester) {
      setErr("Please fill Title, Body, Subject, Semester.");
      return;
    }
    setBusy(true);
    try {
      const created = await api<any>("/questions", {
        method: "POST",
        body: JSON.stringify({
          title: title.trim(),
          body: body.trim(),
          subject: subject.trim(),
          semester: Number(semester),
          tags: tags.split(",").map(t=>t.trim()).filter(Boolean)
        }),
      });
      nav(`/questions/${created._id}`);
    } catch (e: any) {
      setErr(e?.message || "Failed to create question");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-3xl font-display font-bold">Ask a question</h1>
        <Link to="/questions" className="text-primary hover:underline">← Back</Link>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block text-sm mb-1">Title *</label>
          <input className="w-full border rounded px-3 py-2" value={title} onChange={e=>setTitle(e.target.value)} maxLength={200} required />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input className="border rounded px-3 py-2" placeholder="Subject *" value={subject} onChange={e=>setSubject(e.target.value)} required />
          <input type="number" min={1} max={12} className="border rounded px-3 py-2" placeholder="Semester *" value={semester} onChange={e=>setSemester(e.target.value ? Number(e.target.value) : "")} required />
          <input className="border rounded px-3 py-2" placeholder="Tags (comma)" value={tags} onChange={e=>setTags(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm mb-1">Body *</label>
          <textarea className="w-full border rounded px-3 py-2 min-h-[200px]" value={body} onChange={e=>setBody(e.target.value)} required />
        </div>
        <button type="submit" disabled={busy} className="px-5 py-2 rounded-lg bg-primary text-white hover:bg-primary/90 disabled:opacity-60">
          {busy ? "Posting…" : "Post question"}
        </button>
        {err && <div className="text-sm text-red-600 mt-2">{err}</div>}
      </form>
    </div>
  );
}
