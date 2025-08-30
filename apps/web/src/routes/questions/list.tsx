import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "@/lib/api";

type Question = {
  _id: string;
  title: string;
  subject: string;
  semester: number;
  tags: string[];
  upvotes?: number;
  views?: number;
  createdAt: string;
};

type ListResp = {
  items: Question[];
  total: number;
  page: number;
  pages: number;
};

export default function QuestionsList() {
  const [query, setQuery] = useState("");
  const [subject, setSubject] = useState("");
  const [semester, setSemester] = useState("");
  const [tags, setTags] = useState("");
  const [data, setData] = useState<ListResp | null>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const qs = useMemo(() => {
    const sp = new URLSearchParams();
    if (query.trim()) sp.set("q", query.trim());
    if (subject.trim()) sp.set("subject", subject.trim());
    if (semester.trim()) sp.set("semester", semester.trim());
    if (tags.trim()) sp.set("tags", tags.split(",").map(s=>s.trim()).filter(Boolean).join(","));
    sp.set("page", String(page));
    sp.set("limit", "20");
    return `?${sp.toString()}`;
  }, [query, subject, semester, tags, page]);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setLoading(true);
        setErr(null);
        const resp = await api<ListResp>(`/questions${qs}`);
        if (!alive) return;
        setData(resp);
      } catch (e: any) {
        if (!alive) return;
        setErr(e?.message || "Failed to load questions");
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => { alive = false; };
  }, [qs]);

  const pages = data?.pages ?? 1;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
        <h1 className="text-3xl font-display font-bold">Questions</h1>
        <Link to="/questions/ask" className="px-4 py-2 rounded-lg bg-primary text-white hover:bg-primary/90">
          Ask a question
        </Link>
      </div>

      <div className="grid sm:grid-cols-4 gap-3 mb-4">
        <input className="border rounded px-3 py-2 sm:col-span-2" placeholder="Search…" value={query} onChange={(e)=>{setPage(1); setQuery(e.target.value);}}/>
        <input className="border rounded px-3 py-2" placeholder="Subject" value={subject} onChange={(e)=>{setPage(1); setSubject(e.target.value);}}/>
        <input className="border rounded px-3 py-2" placeholder="Semester" value={semester} onChange={(e)=>{setPage(1); setSemester(e.target.value);}}/>
        <input className="border rounded px-3 py-2 sm:col-span-2" placeholder="tags (comma)" value={tags} onChange={(e)=>{setPage(1); setTags(e.target.value);}}/>
      </div>

      {loading && <div className="text-sm text-gray-500">Loading…</div>}
      {err && <div className="text-sm text-red-600">{err}</div>}

      <div className="divide-y divide-gray-200 dark:divide-white/10">
        {data?.items?.map((q) => (
          <Link key={q._id} to={`/questions/${q._id}`} className="block py-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 rounded transition px-2 -mx-2">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-semibold">{q.title}</h3>
              <div className="text-xs text-gray-500">{new Date(q.createdAt).toLocaleDateString()}</div>
            </div>
            <div className="text-sm text-gray-500"> {q.subject} • Sem {q.semester} • {q.views ?? 0} views • {q.upvotes ?? 0} upvotes </div>
            {!!q.tags?.length && (
              <div className="mt-1 flex gap-2 flex-wrap">
                {q.tags.map(t => <span key={t} className="px-2 py-0.5 rounded-full text-xs bg-gray-100 dark:bg-gray-800">{t}</span>)}
              </div>
            )}
          </Link>
        ))}
      </div>

      {pages > 1 && (
        <div className="flex items-center justify-between mt-4">
          <button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={(data?.page ?? 1) <= 1} className="px-3 py-1.5 rounded border disabled:opacity-50">Prev</button>
          <div className="text-sm text-gray-500">Page {data?.page} of {pages}</div>
          <button onClick={()=>setPage(p=>Math.min(pages,p+1))} disabled={(data?.page ?? 1) >= pages} className="px-3 py-1.5 rounded border disabled:opacity-50">Next</button>
        </div>
      )}
    </div>
  );
}
