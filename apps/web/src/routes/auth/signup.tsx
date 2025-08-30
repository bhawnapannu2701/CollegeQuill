import { useState } from "react";
import { emailSignUp } from "@/lib/firebase";
import { useNavigate, Link } from "react-router-dom";

export default function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const nav = useNavigate();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true); setErr(null);
    try {
      await emailSignUp(email, password, name || undefined);
      nav("/profile");
    } catch (e: any) {
      setErr(e?.message || "Failed to create account");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-3xl font-display font-bold mb-4">Create account</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <input
          type="text"
          placeholder="Full name (optional)"
          className="w-full border rounded px-3 py-2"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full border rounded px-3 py-2"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password (min 6 chars)"
          className="w-full border rounded px-3 py-2"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button
          type="submit"
          disabled={busy}
          className="w-full px-4 py-2 rounded-lg bg-primary text-white hover:bg-primary-dark transition"
        >
          {busy ? "Creating..." : "Sign up"}
        </button>
      </form>
      <p className="text-sm mt-3">
        Already have an account?{" "}
        <Link to="/auth/signin" className="text-primary hover:underline">Sign in</Link>
      </p>
      {err && <p className="mt-3 text-red-500 text-sm">{err}</p>}
    </div>
  );
}
