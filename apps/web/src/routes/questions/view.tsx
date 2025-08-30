import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "@/lib/api";
import { burstConfetti } from "@/lib/effects";
import { useAchievements } from "@/providers/Achievements";

type Answer = {
  _id: string;
  authorName?: string;
  body: string;
  upvotes?: number;
  createdAt: string;
};

type Question = {
  _id: string;
  title: string;
  body: string;
  subject: string;
  semester: number;
  tags: string[];
  upvotes?: number;
  views?: number;
  createdAt: string;
  answers: Answer[];
};

export default function QuestionView() {
  const { id } = useParams<{ id: string }>();
  const [q, setQ] = useState<Question | null>(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  const [ansBody, setAnsBody] = useState("");
  const [ansName, setAnsName] = useState("");
  const { award } = useAchievements();

  const load = async () => {
    try { setLoading(true); const data = await api<Question>(`/questions/${id}`); setQ(data); setErr(null); }
    catch (e: any) { setErr(e?.message || "Failed to load question"); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); /* eslint-disable-next-line */ }, [id]);

  const upvoteQuestion = async () => {
    if (!id) return;
    try { const res = await api<{ upvotes: number }>(`/questions/${id}/upvote`, { method: "POST" });
      setQ(prev => prev ? { ...prev, upvotes: res.upvotes } : prev); } catch {}
  };
  const upvoteAnswer = async (aid: string) => {
    if (!id) return;
    try { const res = await api<{ upvotes: number }>(`/questions/${id}/answers/${aid}/upvote`, { method: "POST" });
      setQ(prev => prev ? { ...prev, answers: prev.answers.map(a => a._id === aid ? { ...a, upvotes: res.upvotes } : a) } : prev); } catch {}
  };

  const submitAnswer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !ansBody.trim()) return;
    try {
      await api(`/questions/${id}/answer`, { method: "POST", body: JSON.stringify({ body: ansBody.trim(), authorName: ansName.trim() || undefined }) });
      setAnsBody(""); setAnsName(""); await load();
      burstConfetti(); award("first-answer", "First Answer Posted!", 50);
    } catch (e: any) {
      alert(e?.message || "Failed to post answer");
    }
  };

  if (loading) return <div className="text-sm text-gray-500">Loading…</div>;
  if (err || !q) return (<div><p className="text-sm text-red-600">{err || "Question not found"}</p><Link to="/questions" className="btn-outline mt-3">← Back</Link></div>);

  return (
    <article className="max-w-3xl mx-auto">
      <div className="card mb-4">
        <div className="flex items-start justify-between gap-3">
          <h1 className="text-2xl font-bold">{q.title}</h1>
          <button onClick={upvoteQuestion} className="btn-outline">👍 Upvote {q.upvotes ?? 0}</button>
        </div>
        <p className="text-sm text-gray-500 mt-1">
          {q.subject} • Sem {q.semester} • {new Date(q.createdAt).toLocaleDateString()} • {q.views ?? 0} views
        </p>
        {!!q.tags?.length && (
          <div className="mt-2 flex gap-2 flex-wrap">
            {q.tags.map(t => <span key={t} className="pill">{t}</span>)}
          </div>
        )}
        <hr className="my-4" />
        <div className="prose-note">{q.body}</div>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Answers ({q.answers?.length ?? 0})</h2>
        {q.answers?.map(a => (
          <div key={a._id} className="card">
            <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
              <span>{a.authorName || "Anonymous"}</span>
              <span>{new Date(a.createdAt).toLocaleString()}</span>
            </div>
            <div className="whitespace-pre-wrap">{a.body}</div>
            <button onClick={() => upvoteAnswer(a._id)} className="btn-outline mt-3">👍 {a.upvotes ?? 0}</button>
          </div>
        ))}
        {!q.answers?.length && <div className="text-sm text-gray-500">No answers yet — be the first!</div>}
      </section>

      <section className="mt-8 card">
        <h3 className="text-lg font-semibold mb-2">Your answer</h3>
        <form onSubmit={submitAnswer} className="space-y-3">
          <input placeholder="Your name (optional)" value={ansName} onChange={e=>setAnsName(e.target.value)} />
          <textarea className="min-h-[140px]" placeholder="Write your answer…" value={ansBody} onChange={e=>setAnsBody(e.target.value)} required />
          <button type="submit" className="btn-primary">Post answer</button>
        </form>
      </section>

      <div className="mt-6">
        <Link to="/questions" className="btn-outline">← Back to questions</Link>
      </div>
    </article>
  );
}
