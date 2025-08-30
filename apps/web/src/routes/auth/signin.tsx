import { useState } from "react";
import { emailSignIn, emailSendReset } from "@/lib/firebase";
import { useNavigate, Link } from "react-router-dom";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const nav = useNavigate();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true); setErr(null); setMsg(null);
    try {
      await emailSignIn(email, password);
      setMsg("Signed in!");
      nav("/profile");
    } catch (e: any) {
      setErr(e?.message || "Failed to sign in");
    } finally {
      setBusy(false);
    }
  };

  const onReset = async () => {
    if (!email) return setErr("Enter your email to receive reset link.");
    setBusy(true); setErr(null); setMsg(null);
    try {
      await emailSendReset(email);
      setMsg("Password reset email sent.");
    } catch (e: any) {
      setErr(e?.message || "Failed to send reset email");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-3xl font-display font-bold mb-4">Sign in</h1>
      <form onSubmit={onSubmit} className="space-y-3">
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
          placeholder="Password"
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
          {busy ? "Signing in..." : "Sign in"}
        </button>
      </form>

      <div className="flex items-center justify-between mt-3 text-sm">
        <button onClick={onReset} className="text-primary hover:underline">
          Forgot password?
        </button>
        <Link to="/auth/signup" className="text-primary hover:underline">
          Create account
        </Link>
      </div>

      {msg && <p className="mt-3 text-emerald-500 text-sm">{msg}</p>}
      {err && <p className="mt-3 text-red-500 text-sm">{err}</p>}
    </div>
  );
}
