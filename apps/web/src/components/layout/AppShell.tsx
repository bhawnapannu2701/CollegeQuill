import { Link, NavLink } from "react-router-dom";
import { PropsWithChildren, useEffect, useState } from "react";
import ParticleBG from "@/components/motion/ParticleBG";

function NavItem({ to, children }: PropsWithChildren<{ to: string }>) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `px-3 py-2 rounded-lg text-sm transition ${
          isActive
            ? "bg-primary text-white"
            : "text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
        }`
      }
    >
      {children}
    </NavLink>
  );
}

export default function AppShell({ children }: PropsWithChildren) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    // default to dark
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-[#0B0F14] text-gray-900 dark:text-gray-100">
      {/* subtle animated background on hero pages only; kept here for re-use */}
      {mounted && <ParticleBG intensity={0.04} className="fixed inset-0 -z-10 pointer-events-none" />}

      {/* Topbar */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-black/20 border-b border-gray-200/60 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-accent-coral group-hover:scale-105 transition"></div>
            <span className="font-display font-bold text-lg tracking-wide">CollegeQuill</span>
          </Link>

          <nav className="ml-6 flex items-center gap-2">
            <NavItem to="/notes">Notes</NavItem>
            <NavItem to="/questions">Questions</NavItem>
            <NavItem to="/profile">Profile</NavItem>
            <NavItem to="/settings">Settings</NavItem>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <a
              href="https://github.com/"
              target="_blank"
              className="text-sm px-3 py-2 rounded-lg border border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-gray-800 transition"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>
      </header>

      {/* Page content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200/60 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between text-sm text-gray-500">
          <span>© {new Date().getFullYear()} CollegeQuill</span>
          <span className="opacity-80">Built with React • Tailwind • Motion</span>
        </div>
      </footer>
    </div>
  );
}
