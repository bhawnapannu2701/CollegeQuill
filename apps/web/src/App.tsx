import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import NotesList from "./routes/notes/list";
import NoteCreate from "./routes/notes/create";
import NoteView from "./routes/notes/view";
import NoteEdit from "./routes/notes/edit";
import QuestionsList from "./routes/questions/list";
import AskQuestion from "./routes/questions/ask";
import QuestionView from "./routes/questions/view";
import { ThemeToggle } from "./components/ui/ThemeToggle";
import { AnimatedBackground } from "./components/effects/AnimatedBackground";
import { AssistantPanel, useAssistantToggle } from "./components/assistant/AssistantPanel";
import { ActionFab } from "./components/ui/ActionFab";
import { useAchievements } from "./providers/Achievements";

function Header() {
  const { pathname } = useLocation();
  const isNotes = pathname.startsWith("/notes") || pathname === "/";
  const isQ = pathname.startsWith("/questions");
  const { xp, streak } = useAchievements();
  const { open } = useAssistantToggle();

  return (
    <div className="relative overflow-hidden">
      <AnimatedBackground />
      <header className="container-page py-6 flex items-center justify-between relative z-10">
        <Link to="/" className="text-2xl font-extrabold tracking-tight float">
          <span className="text-[color:var(--brand)]">College</span>Quill
        </Link>
        <nav className="flex items-center gap-2">
          <Link to="/notes" className={`btn-outline ${isNotes ? "ring-2 ring-[color:var(--brand)]/40" : ""}`}>Notes</Link>
          <Link to="/questions" className={`btn-outline ${isQ ? "ring-2 ring-[color:var(--brand)]/40" : ""}`}>Questions</Link>
          <button onClick={open} className="btn-primary">✨ Study Coach</button>
          <ThemeToggle />
        </nav>
      </header>

      <div className="container-page pb-6 relative z-10">
        <div className="glass rounded-3xl p-6 md:p-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold">Learn faster. Share smarter.</h1>
            <p className="mt-2 text-gray-600 dark:text-gray-300">High-quality notes & Q&amp;A for every semester — powered by your campus.</p>
          </div>
          <div className="text-right">
            <div className="pill">🔥 Streak: <b className="ml-1">{streak}</b> days</div>
            <div className="pill mt-2">⭐ XP: <b className="ml-1">{xp}</b></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container-page py-6">
        <Routes>
          <Route path="/" element={<Navigate to="/notes" replace />} />
          <Route path="/notes" element={<NotesList />} />
          <Route path="/notes/new" element={<NoteCreate />} />
          <Route path="/notes/:id" element={<NoteView />} />
          <Route path="/notes/:id/edit" element={<NoteEdit />} />
          <Route path="/questions" element={<QuestionsList />} />
          <Route path="/questions/ask" element={<AskQuestion />} />
          <Route path="/questions/:id" element={<QuestionView />} />
        </Routes>
      </main>
      <footer className="container-page py-10 text-sm text-gray-500">
        © {new Date().getFullYear()} CollegeQuill — crafted with ❤️
      </footer>

      {/* Global helpers */}
      <AssistantPanel />
      <ActionFab />
    </div>
  );
}
