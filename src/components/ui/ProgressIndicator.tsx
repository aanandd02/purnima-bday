"use client";
import { motion } from "framer-motion";

interface ProgressIndicatorProps {
  current: number; // 0-indexed
  total?: number;
  visible: boolean;
}

export function ProgressIndicator({
  current,
  total = 14,
  visible,
}: ProgressIndicatorProps) {
  if (!visible || current < 0) return null;
  const pct = Math.min(100, Math.max(4, ((current + 1) / total) * 100));

  return (
    <div
      className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] h-[2.5px] z-[60] bg-white/5 pointer-events-none"
      aria-hidden="true"
    >
      <motion.div
        className="h-full origin-left"
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        style={{
          background:
            "linear-gradient(90deg, var(--gold) 0%, var(--gold-light) 65%, var(--rose) 100%)",
          boxShadow: "0 0 10px rgba(212, 175, 55, 0.55)",
        }}
      />
    </div>
  );
}
