import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "@/lib/api";

export default function AnswerQuestion() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [body, setBody] = useState("");

  const { data: q, isLoading, error } = useQuery({
    queryKey: ["question", id],
    queryFn: async () => {
      if (!id) throw new Error("Missing id");
      return api(`/questions/${id}`);
    },
    enabled: !!id,
  });

  const mutation = useMutation({
    mutationFn: async () => {
      if (!id) throw new Error("Missing id");
      return api("/answers", {
        method: "POST",
        body: JSON.stringify({ questionId: id, body }),
      });
    },
    onSuccess: () => {
      navigate(`/questions/${id}`);
    },
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate();
  };

  if (isLoading) return <p className="p-6">Loading...</p>;
  if (error || !q) return <p className="p-6 text-red-500">Question not found.</p>;

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-display font-bold mb-2">Answer Question</h1>
      <p className="text-gray-500 mb-6">{q.title}</p>

      <form onSubmit={onSubmit} className="space-y-4">
        <textarea
          placeholder="Write a clear, helpful answer. You can include steps, examples, and references."
          value={body}
          onChange={(e) => setBody(e.target.value)}
          className="w-full border rounded px-3 py-2 h-40"
          required
        />

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={mutation.isLoading}
            className="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark transition"
          >
            {mutation.isLoading ? "Posting..." : "Post Answer"}
          </button>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-4 py-2 border rounded hover:bg-gray-50 dark:hover:bg-gray-800 transition"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
