import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type Props = {
  minutes: number;
};

/**
 * AuroraTimer – a "magical" pomodoro-style timer with animated gradient ring.
 */
export default function AuroraTimer({ minutes }: Props) {
  const [secondsLeft, setSecondsLeft] = useState(minutes * 60);

  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const mins = Math.floor(secondsLeft / 60)
    .toString()
    .padStart(2, "0");
  const secs = (secondsLeft % 60).toString().padStart(2, "0");

  const progress = secondsLeft / (minutes * 60);

  return (
    <div className="relative w-40 h-40 flex items-center justify-center">
      <motion.svg
        width="160"
        height="160"
        viewBox="0 0 160 160"
        className="absolute inset-0"
      >
        <defs>
          <linearGradient id="aurora" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#635BFF" />
            <stop offset="50%" stopColor="#46F0B0" />
            <stop offset="100%" stopColor="#FF6B6B" />
          </linearGradient>
        </defs>
        <motion.circle
          cx="80"
          cy="80"
          r="70"
          stroke="url(#aurora)"
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 1 }}
          animate={{ pathLength: progress }}
          transition={{ ease: "linear" }}
        />
      </motion.svg>

      <div className="relative z-10 text-3xl font-mono font-bold text-white drop-shadow">
        {mins}:{secs}
      </div>
    </div>
  );
}
