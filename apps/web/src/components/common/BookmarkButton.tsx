import { useState } from "react";
import { Bookmark } from "lucide-react";
import { api } from "@/lib/api";

type Props = {
  targetId: string;
  type: "note" | "question";
  initiallyBookmarked?: boolean;
};

export default function BookmarkButton({ targetId, type, initiallyBookmarked = false }: Props) {
  const [on, setOn] = useState(initiallyBookmarked);
  const toggle = async () => {
    try {
      if (on) {
        await api("/bookmarks", {
          method: "DELETE",
          body: JSON.stringify({ targetType: type, targetId }),
        });
        setOn(false);
      } else {
        await api("/bookmarks", {
          method: "POST",
          body: JSON.stringify({ targetType: type, targetId }),
        });
        setOn(true);
      }
    } catch (e) {
      console.error("Bookmark failed", e);
    }
  };

  return (
    <button
      onClick={toggle}
      className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm transition ${
        on
          ? "bg-primary text-white"
          : "border border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-gray-800"
      }`}
      aria-pressed={on}
      aria-label={on ? "Remove bookmark" : "Add bookmark"}
    >
      <Bookmark size={16} />
      {on ? "Saved" : "Save"}
    </button>
  );
}
