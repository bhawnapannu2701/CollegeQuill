export const API_BASE =
  import.meta.env.VITE_API_BASE || "http://localhost:8080/api";

export async function api<T = any>(path: string, options: RequestInit = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    credentials: "include"
  });
  if (!res.ok) {
    let err: any = {};
    try { err = await res.json(); } catch { err = { error: res.statusText }; }
    throw new Error(err.error || "API error");
  }
  return res.json() as Promise<T>;
}
