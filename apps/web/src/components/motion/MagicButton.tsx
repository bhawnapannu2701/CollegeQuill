import { motion } from "framer-motion";

type Props = {
  label: string;
  variant?: "primary" | "secondary";
  onClick?: () => void;
};

export default function MagicButton({ label, variant = "primary", onClick }: Props) {
  const base =
    "px-6 py-3 rounded-xl font-semibold relative overflow-hidden transition focus:outline-none focus:ring-2 focus:ring-offset-2";

  const styles =
    variant === "primary"
      ? "bg-gradient-to-r from-primary to-accent-coral text-white shadow-lg hover:scale-105 focus:ring-primary"
      : "bg-white/90 text-gray-900 dark:bg-gray-800/90 dark:text-gray-100 border hover:scale-105 focus:ring-gray-400";

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      whileHover={{ scale: 1.05 }}
      onClick={onClick}
      className={`${base} ${styles}`}
    >
      <span className="relative z-10">{label}</span>
      <motion.span
        className="absolute inset-0 bg-gradient-to-r from-primary/30 to-accent-mint/30"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
    </motion.button>
  );
}
