import { Link } from "react-router-dom";
import { MouseEvent, useRef } from "react";

export default function NoteCard({
  note
}: {
  note: {
    _id: string;
    title: string;
    subject: string;
    semester: number;
    tags?: string[];
    upvotes?: number;
    views?: number;
  };
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const onMove = (e: MouseEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${-py * 6}deg`);
    el.style.setProperty("--ry", `${px * 8}deg`);
  };
  const reset = () => {
    const el = ref.current; if (!el) return;
    el.style.removeProperty("--rx"); el.style.removeProperty("--ry");
  };

  return (
    <Link
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      to={`/notes/${note._id}`}
      className="card block tilt"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-semibold text-lg">{note.title}</h3>
        <span className="text-xs text-gray-500">{note.views ?? 0} views</span>
      </div>
      <div className="mt-1 text-sm text-gray-600">
        {note.subject} • Sem {note.semester} • {note.upvotes ?? 0} upvotes
      </div>
      {!!note.tags?.length && (
        <div className="mt-3 flex gap-2 flex-wrap">
          {note.tags.slice(0, 6).map(t => (
            <span key={t} className="pill">{t}</span>
          ))}
        </div>
      )}
    </Link>
  );
}
