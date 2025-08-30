import { motion } from "framer-motion";
import ParticleBG from "@/components/motion/ParticleBG";
import AuroraTimer from "@/components/motion/AuroraTimer";
import MagicButton from "@/components/motion/MagicButton";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-primary to-accent-coral dark:from-[#0B0F14] dark:to-[#1C1F26]">
      <ParticleBG />

      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-6xl font-display font-bold text-white text-center drop-shadow-lg"
      >
        CollegeQuill
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="mt-4 text-lg md:text-xl text-white/90 text-center max-w-xl"
      >
        Share notes, ask questions, and collaborate with your peers in a magical,
        focus-driven hub for students.
      </motion.p>

      <div className="mt-8 flex gap-4">
        <Link to="/notes">
          <MagicButton label="Browse Notes" />
        </Link>
        <Link to="/questions">
          <MagicButton label="Ask a Question" variant="secondary" />
        </Link>
      </div>

      <div className="mt-12">
        <AuroraTimer minutes={25} />
      </div>
    </div>
  );
}
