import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Spinner from "@/components/common/Spinner";
import VoteButton from "@/components/common/VoteButton";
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
  updatedAt: string;
};

export default function NoteView() {
  const { id } = useParams<{ id: string }>();
  const nav = useNavigate();
  const [note, setNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);
  const [busyDel, setBusyDel] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setLoading(true);
        const data = await api<Note>(`/notes/${id}`);
        if (!alive) return;
        setNote(data);
      } catch (e: any) {
        if (!alive) return;
        setErr(e?.message || "Failed to load note");
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => { alive = false; };
  }, [id]);

  const onDelete = async () => {
    if (!id) return;
    if (!confirm("Delete this note? This cannot be undone.")) return;
    setBusyDel(true);
    try {
      await api(`/notes/${id}`, { method: "DELETE" });
      nav("/notes");
    } catch (e: any) {
      alert(e?.message || "Failed to delete");
    } finally {
      setBusyDel(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <Spinner /> Loading…
      </div>
    );
  }

  if (err || !note) {
    return (
      <div>
        <p className="text-red-600 text-sm mb-3">{err || "Note not found"}</p>
        <Link to="/notes" className="text-primary hover:underline">
          ← Back to notes
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto">
      <div className="flex items-start justify-between gap-3 mb-2">
        <h1 className="text-3xl font-display font-bold">{note.title}</h1>
        <div className="flex items-center gap-2">
          <VoteButton count={note.upvotes ?? 0} targetId={note._id} />
          <Link
            to={`/notes/${note._id}/edit`}
            className="px-3 py-1.5 rounded-lg border hover:bg-gray-50 dark:hover:bg-gray-800 text-sm"
          >
            Edit
          </Link>
          <button
            onClick={onDelete}
            disabled={busyDel}
            className="px-3 py-1.5 rounded-lg border border-red-300 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 text-sm disabled:opacity-60"
          >
            {busyDel ? "Deleting…" : "Delete"}
          </button>
        </div>
      </div>

      <p className="text-sm text-gray-500">
        {note.subject} • Sem {note.semester} •{" "}
        {new Date(note.createdAt).toLocaleDateString()} • {note.views ?? 0} views
      </p>

      {note.tags?.length ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {note.tags.map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 rounded-full text-xs bg-gray-100 dark:bg-gray-800"
            >
              {t}
            </span>
          ))}
        </div>
      ) : null}

      <hr className="my-5 border-gray-200 dark:border-white/10" />

      <div className="prose dark:prose-invert max-w-none whitespace-pre-wrap leading-relaxed">
        {note.body}
      </div>

      <div className="mt-6">
        <Link to="/notes" className="text-primary hover:underline">
          ← Back to notes
        </Link>
      </div>
    </article>
  );
}
