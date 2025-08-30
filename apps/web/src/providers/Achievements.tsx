import { createContext, useContext, useEffect, useState } from "react";

type AchCtx = {
  xp: number; streak: number;
  award: (id:string, title:string, xp:number)=>void;
};
const Ctx = createContext<AchCtx>({ xp:0, streak:1, award:()=>{} });

export function AchievementsProvider({children}:{children:React.ReactNode}){
  const [xp, setXp] = useState<number>(() => Number(localStorage.getItem("cq-xp")||"0"));
  const [streak, setStreak] = useState<number>(() => Number(localStorage.getItem("cq-streak")||"1"));
  const [toasts, setToasts] = useState<{id:string;title:string;xp:number}[]>([]);

  // simple streak: if day changed, +1
  useEffect(()=>{
    const last = localStorage.getItem("cq-last") || "";
    const today = new Date().toDateString();
    if(last && last !== today){ const s = (Number(localStorage.getItem("cq-streak")||"1")+1); setStreak(s); localStorage.setItem("cq-streak",String(s)); }
    localStorage.setItem("cq-last", today);
  },[]);

  const award = (id:string, title:string, bonus:number)=>{
    const key = `cq-ach-${id}`;
    if(localStorage.getItem(key)) return; // already awarded
    localStorage.setItem(key,"1");
    setXp(v=>{ const next=v+bonus; localStorage.setItem("cq-xp",String(next)); return next; });
    setToasts(t=>[...t,{id,title,xp:bonus}]);
    setTimeout(()=>setToasts(t=>t.slice(1)), 3000);
  };

  return (
    <Ctx.Provider value={{ xp, streak, award }}>
      {children}
      <div className="fixed top-4 right-4 z-50 space-y-2">
        {toasts.map(t=>(
          <div key={t.id} className="glass rounded-2xl px-4 py-3">
            <div className="font-semibold">🏆 {t.title}</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">+{t.xp} XP</div>
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}

export function useAchievements(){ return useContext(Ctx); }
