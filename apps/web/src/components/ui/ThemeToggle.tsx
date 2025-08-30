import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState<boolean>(() =>
    typeof localStorage !== "undefined" ? localStorage.getItem("cq-theme") === "dark" : false
  );

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add("dark");
    else root.classList.remove("dark");
    localStorage.setItem("cq-theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <button className="btn-outline" onClick={() => setDark(d => !d)}>
      {dark ? "☀️ Light" : "🌙 Dark"}
    </button>
  );
}
