import { useEffect, useMemo, useState } from "react";
import SidebarFilters from "@/components/layout/SidebarFilters";
import SearchBar from "@/components/common/SearchBar";
import NoteCard from "@/components/cards/NoteCard";
import EmptyState from "@/components/common/EmptyState";
import Spinner from "@/components/common/Spinner";
import { api } from "@/lib/api";

type Note = {
  _id: string;
  title: string;
  body: string;
  subject: string;
  semester: number;
  tags: string[];
  upvotes?: number;
  views?: number;
  createdAt: string;
};

type ListResp = {
  items: Note[];
  total: number;
  page: number;
  pages: number;
};

export default function NotesList() {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<{ subject: string; semester: string; tags: string[] }>({
    subject: "",
    semester: "",
    tags: [],
  });
  const [data, setData] = useState<ListResp | null>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const qs = useMemo(() => {
    const sp = new URLSearchParams();
    if (query.trim()) sp.set("q", query.trim());
    if (filters.subject) sp.set("subject", filters.subject);
    if (filters.semester) sp.set("semester", filters.semester);
    if (filters.tags.length) sp.set("tags", filters.tags.join(","));
    sp.set("page", String(page));
    sp.set("limit", "20");
    return `?${sp.toString()}`;
  }, [query, filters, page]);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setLoading(true);
        setErr(null);
        const resp = await api<ListResp>(`/notes${qs}`);
        if (!alive) return;
        setData(resp);
      } catch (e: any) {
        if (!alive) return;
        setErr(e?.message || "Failed to load notes");
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [qs]);

  const total = data?.total ?? 0;
  const pages = data?.pages ?? 1;

  return (
    <div className="flex flex-col md:flex-row gap-6">
      <SidebarFilters onChange={(f) => { setPage(1); setFilters(f); }} />
      <section className="flex-1 space-y-4">
        <div className="flex items-center gap-3">
          <SearchBar placeholder="Search notes…" value={query} onChange={(v) => { setPage(1); setQuery(v); }} />
          <a
            href="/notes/new"
            className="px-4 py-2 rounded-lg bg-primary text-white hover:bg-primary/90 transition"
          >
            + New Note
          </a>
        </div>

        {loading && (
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Spinner /> Loading…
          </div>
        )}
        {err && <div className="text-sm text-red-500">{err}</div>}

        {!loading && !err && (data?.items?.length ?? 0) === 0 && (
          <EmptyState message="No notes found. Try adjusting filters or add a new note." ctaLabel="Create a note" ctaHref="/notes/new" />
        )}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data?.items?.map((n) => <NoteCard key={n._id} note={n} />)}
        </div>

        {/* Pagination */}
        {pages > 1 && (
          <div className="flex items-center justify-between mt-4">
            <div className="text-sm text-gray-500">
              Showing page {data?.page} of {pages} • {total} total
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
                className="px-3 py-1.5 rounded border disabled:opacity-50"
              >
                Prev
              </button>
              <button
                onClick={() => setPage((p) => Math.min(pages, p + 1))}
                disabled={page >= pages}
                className="px-3 py-1.5 rounded border disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
