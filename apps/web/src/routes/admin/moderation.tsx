import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

type Report = {
  _id: string;
  targetType: "note" | "question" | "answer";
  targetId: string;
  reporterId: string;
  reason: string;
  status: "open" | "closed";
  createdAt: string;
};

export default function AdminModeration() {
  const qc = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ["reports"],
    queryFn: async () => api("/reports"),
  });

  const closeMutation = useMutation({
    mutationFn: async (id: string) =>
      api(`/reports/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status: "closed" }),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["reports"] }),
  });

  if (isLoading) return <p className="p-6">Loading...</p>;
  if (error) return <p className="p-6 text-red-500">Failed to load reports.</p>;

  const items: Report[] = data?.items ?? [];

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-display font-bold mb-4">Moderation Queue</h1>

      {!items.length ? (
        <p>No reports 🎉</p>
      ) : (
        <div className="overflow-x-auto border rounded-lg">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-800/50">
              <tr>
                <th className="text-left p-3">Type</th>
                <th className="text-left p-3">Target ID</th>
                <th className="text-left p-3">Reporter</th>
                <th className="text-left p-3">Reason</th>
                <th className="text-left p-3">Status</th>
                <th className="text-left p-3">Created</th>
                <th className="text-left p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {items.map((r) => (
                <tr key={r._id} className="border-t">
                  <td className="p-3">{r.targetType}</td>
                  <td className="p-3 font-mono text-xs">{r.targetId}</td>
                  <td className="p-3">{r.reporterId}</td>
                  <td className="p-3 max-w-[320px]">{r.reason}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs ${
                        r.status === "open"
                          ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300"
                          : "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="p-3">{new Date(r.createdAt).toLocaleString()}</td>
                  <td className="p-3">
                    {r.status === "open" ? (
                      <button
                        onClick={() => closeMutation.mutate(r._id)}
                        className="px-3 py-1.5 rounded bg-primary text-white hover:bg-primary-dark transition"
                      >
                        Mark Closed
                      </button>
                    ) : (
                      <span className="text-gray-500">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
