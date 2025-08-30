import { useState } from "react";

export default function Settings() {
  const [dark, setDark] = useState(true);
  const [contrast, setContrast] = useState(false);

  const toggleDark = () => {
    setDark((d) => {
      const next = !d;
      document.documentElement.classList.toggle("dark", next);
      return next;
    });
  };

  const toggleContrast = () => {
    setContrast((c) => {
      const next = !c;
      document.body.dataset.contrast = next ? "high" : "";
      return next;
    });
  };

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <h1 className="text-3xl font-display font-bold">Settings</h1>

      <div className="space-y-4">
        <label className="flex items-center justify-between p-4 border rounded-lg">
          <div>
            <div className="font-semibold">Dark Mode</div>
            <div className="text-sm text-gray-500">Prefer dark theme UI.</div>
          </div>
          <input type="checkbox" checked={dark} onChange={toggleDark} />
        </label>

        <label className="flex items-center justify-between p-4 border rounded-lg">
          <div>
            <div className="font-semibold">High Contrast</div>
            <div className="text-sm text-gray-500">Increase contrast for accessibility.</div>
          </div>
          <input type="checkbox" checked={contrast} onChange={toggleContrast} />
        </label>
      </div>
    </div>
  );
}
