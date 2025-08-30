import { useState } from "react";
import { Link } from "react-router-dom";

export function ActionFab() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {open && (
        <div className="mb-3 flex flex-col items-end gap-2">
          <Link to="/notes/new" className="btn-outline">+ New Note</Link>
          <Link to="/questions/ask" className="btn-outline">❓ Ask Question</Link>
        </div>
      )}
      <button
        aria-label="actions"
        onClick={() => setOpen(o => !o)}
        className="btn-primary rounded-full w-14 h-14 text-2xl"
      >
        {open ? "×" : "+"}
      </button>
    </div>
  );
}
