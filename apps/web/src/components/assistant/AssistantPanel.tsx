import { createContext, useContext, useMemo, useState } from "react";

const Ctx = createContext<{open:()=>void; close:()=>void}>({open:()=>{}, close:()=>{}});
export function useAssistantToggle(){ return useContext(Ctx); }

export function AssistantPanel(){
  const [visible, setVisible] = useState(false);
  const [text, setText] = useState("");
  const [mode, setMode] = useState<"summarize"|"quiz">("summarize");
  const [out, setOut] = useState<string>("");

  const api = useMemo(()=>({
    summarize: (t:string) => {
      const lines = t.split(/\n+/).map(s=>s.trim()).filter(Boolean).slice(0,8);
      const bullets = lines.map((l,i)=>`• ${l.slice(0,120)}${l.length>120?"…":""}`).join("\n");
      return `Here’s a quick summary:\n${bullets || "Write a few lines of your note, then press Summarize."}`;
    },
    quiz: (t:string) => {
      const words = t.split(/\s+/).filter(Boolean);
      if(words.length<10) return "Add more content to generate a quiz.";
      const q1 = `What is the main idea of this note in one sentence?`;
      const q2 = `List 3 key terms from the note.`;
      const q3 = `Explain one concept as if teaching a friend.`;
      return `Try these:\n1) ${q1}\n2) ${q2}\n3) ${q3}`;
    }
  }),[]);

  const summarize = ()=> setOut(api[mode](text));

  return (
    <Ctx.Provider value={{open:()=>setVisible(true), close:()=>setVisible(false)}}>
      {visible && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/40" onClick={()=>setVisible(false)} />
          <div className="absolute right-0 top-0 h-full w-full sm:w-[420px] glass p-4 sm:rounded-l-3xl">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">✨ Study Coach</h3>
              <button className="btn-outline" onClick={()=>setVisible(false)}>Close</button>
            </div>

            <div className="mt-3 flex gap-2">
              <button
                className={`btn-outline ${mode==="summarize"?"ring-2 ring-[color:var(--brand)]/50":""}`}
                onClick={()=>setMode("summarize")}
              >Summarize</button>
              <button
                className={`btn-outline ${mode==="quiz"?"ring-2 ring-[color:var(--brand)]/50":""}`}
                onClick={()=>setMode("quiz")}
              >Quiz Me</button>
            </div>

            <textarea
              className="input mt-3 min-h-[160px]"
              placeholder="Paste note text here…"
              value={text}
              onChange={(e)=>setText(e.target.value)}
            />

            <button className="btn-primary mt-3 w-full" onClick={summarize}>
              {mode==="summarize" ? "Summarize" : "Generate Questions"}
            </button>

            {!!out && (
              <pre className="mt-4 p-3 rounded-2xl bg-gray-50 dark:bg-white/5 text-sm whitespace-pre-wrap">
                {out}
              </pre>
            )}
          </div>
        </div>
      )}
    </Ctx.Provider>
  );
}
