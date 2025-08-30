import { useState } from "react";
import { api } from "@/lib/api";

export default function VoteButton({ count, targetId }: { count: number; targetId: string }) {
  const [votes, setVotes] = useState<number>(count);
  const [busy, setBusy] = useState(false);

  const upvote = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const res = await api<{ upvotes: number }>(`/notes/${targetId}/upvote`, { method: "POST" });
      setVotes(res.upvotes ?? votes + 1);
    } catch (e) {
      console.error("Upvote failed", e);
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      onClick={upvote}
      disabled={busy}
      className="flex items-center gap-1 px-3 py-1.5 rounded-lg border hover:bg-gray-50 transition text-sm disabled:opacity-60"
      aria-label="Upvote"
    >
      <span>👍</span>
      <span>{votes}</span>
    </button>
  );
}
