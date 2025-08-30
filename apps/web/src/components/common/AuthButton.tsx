import { useEffect, useState } from "react";
import { subscribeAuth, logout } from "@/lib/firebase";
import type { User } from "firebase/auth";
import { Link } from "react-router-dom";

export default function AuthButton() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsub = subscribeAuth(setUser);
    return () => unsub();
  }, []);

  if (!user) {
    return (
      <Link
        to="/auth/signin"
        className="px-4 py-2 rounded-lg bg-primary text-white hover:bg-primary-dark transition"
      >
        Sign in
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <img
        src={user.photoURL || "https://ui-avatars.com/api/?name=" + encodeURIComponent(user.email || "U")}
        alt="avatar"
        className="w-8 h-8 rounded-full"
      />
      <span className="text-sm">{user.displayName || user.email}</span>
      <button
        onClick={logout}
        className="px-3 py-1.5 rounded border hover:bg-gray-50 dark:hover:bg-gray-800 transition text-sm"
      >
        Logout
      </button>
    </div>
  );
}
