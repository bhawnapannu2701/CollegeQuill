import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Link } from "react-router-dom";

export default function Profile() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["me"],
    queryFn: async () => api("/users/me"),
  });

  if (isLoading) return <p className="p-6">Loading...</p>;
  if (error) return <p className="p-6 text-red-500">Failed to load profile.</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <img
          src={data?.picture || "https://ui-avatars.com/api/?name=U"}
          alt="avatar"
          className="w-16 h-16 rounded-full ring-2 ring-primary/50"
        />
        <div>
          <h1 className="text-2xl font-display font-bold">
            {data?.name || "Student"}
          </h1>
          <p className="text-gray-500 text-sm">{data?.email}</p>
          <p className="text-xs mt-1">
            Role: <span className="px-2 py-0.5 rounded bg-primary/10 text-primary">{data?.role || "student"}</span>
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Link
          to="/notes/new"
          className="p-4 rounded-xl border hover:border-primary transition"
        >
          <h3 className="font-semibold">Create Note</h3>
          <p className="text-sm text-gray-500">Share PDFs, images, or rich text.</p>
        </Link>
        <Link
          to="/questions/ask"
          className="p-4 rounded-xl border hover:border-primary transition"
        >
          <h3 className="font-semibold">Ask Question</h3>
          <p className="text-sm text-gray-500">Get help from classmates.</p>
        </Link>
      </div>

      <div className="border-t pt-4">
        <h2 className="text-lg font-semibold mb-2">My Stats</h2>
        <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-300">
          <li>Notes posted: <b>{data?.stats?.notes ?? 0}</b></li>
          <li>Questions asked: <b>{data?.stats?.questions ?? 0}</b></li>
          <li>Answers given: <b>{data?.stats?.answers ?? 0}</b></li>
          <li>Bookmarks: <b>{data?.stats?.bookmarks ?? 0}</b></li>
        </ul>
      </div>
    </div>
  );
}
