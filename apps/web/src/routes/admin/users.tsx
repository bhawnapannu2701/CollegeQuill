import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

type User = {
  _id: string;
  uid: string;
  email: string;
  name?: string;
  role: "student" | "mod" | "admin";
  createdAt: string;
};

export default function AdminUsers() {
  const qc = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ["admin-users"],
    queryFn: async () => api("/admin/users"),
  });

  const roleMutation = useMutation({
    mutationFn: async ({ uid, role }: { uid: string; role: User["role"] }) =>
      api(`/admin/users/${uid}/role`, {
        method: "PATCH",
        body: JSON.stringify({ role }),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-users"] }),
  });

  if (isLoading) return <p className="p-6">Loading...</p>;
  if (error) return <p className="p-6 text-red-500">Failed to load users.</p>;

  const items: User[] = data?.items ?? [];

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-display font-bold mb-4">Users</h1>

      <div className="overflow-x-auto border rounded-lg">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-800/50">
            <tr>
              <th className="text-left p-3">UID</th>
              <th className="text-left p-3">Name</th>
              <th className="text-left p-3">Email</th>
              <th className="text-left p-3">Role</th>
              <th className="text-left p-3">Created</th>
              <th className="text-left p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {items.map((u) => (
              <tr key={u.uid} className="border-t">
                <td className="p-3 font-mono text-xs">{u.uid}</td>
                <td className="p-3">{u.name || "—"}</td>
                <td className="p-3">{u.email}</td>
                <td className="p-3 capitalize">{u.role}</td>
                <td className="p-3">{new Date(u.createdAt).toLocaleString()}</td>
                <td className="p-3">
                  <select
                    className="border rounded px-2 py-1"
                    defaultValue={u.role}
                    onChange={(e) =>
                      roleMutation.mutate({ uid: u.uid, role: e.target.value as User["role"] })
                    }
                  >
                    <option value="student">student</option>
                    <option value="mod">mod</option>
                    <option value="admin">admin</option>
                  </select>
                </td>
              </tr>
            ))}
            {!items.length && (
              <tr>
                <td className="p-4 text-center" colSpan={6}>
                  No users yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
