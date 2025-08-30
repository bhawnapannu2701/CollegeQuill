import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "@/lib/api";
import { burstConfetti } from "@/lib/effects";
import { useAchievements } from "@/providers/Achievements";

export default function AskQuestion() {
  const nav = useNavigate();
  const { award } = useAchievements();

  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [semester, setSemester] = useState<number | "">("");
  const [tags, setTags] = useState("");
  const [body, setBody] = useState("");

  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    if (!title.trim() || !subject.trim() || !semester || !body.trim()) {
      setErr("Please fill Title, Subject, Semester and Body.");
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
      const created = await api<any>("/questions", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      burstConfetti();
      award("first-question", "First Question Asked!", 40);
      if (created?._id) nav(`/questions/${created._id}`); else nav("/questions");
    } catch (e: any) {
      setErr(e?.message || "Failed to ask question");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-3xl font-bold">Ask a Question</h1>
        <Link to="/questions" className="btn-outline">← Back</Link>
      </div>

      <form onSubmit={submit} className="space-y-4 card">
        <div>
          <label className="block text-sm mb-1">Title *</label>
          <input value={title} onChange={e=>setTitle(e.target.value)} className="input" required maxLength={160} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-sm mb-1">Subject *</label>
            <input value={subject} onChange={e=>setSubject(e.target.value)} className="input" required maxLength={40} />
          </div>
          <div>
            <label className="block text-sm mb-1">Semester *</label>
            <input type="number" min={1} max={12} value={semester}
                   onChange={e=>setSemester(e.target.value ? Number(e.target.value) : "")}
                   className="input" required />
          </div>
          <div>
            <label className="block text-sm mb-1">Tags (comma)</label>
            <input value={tags} onChange={e=>setTags(e.target.value)} className="input" />
          </div>
        </div>

        <div>
          <label className="block text-sm mb-1">Body *</label>
          <textarea value={body} onChange={e=>setBody(e.target.value)} className="input min-h-[160px]" required />
          <div className="text-xs text-gray-500 mt-1">{body.length}/20000</div>
        </div>

        <div className="flex items-center gap-3">
          <button type="submit" className="btn-primary" disabled={busy}>
            {busy ? "Posting…" : "Ask Question"}
          </button>
          {err && <span className="text-red-600 text-sm">{err}</span>}
        </div>
      </form>
    </div>
  );
}
