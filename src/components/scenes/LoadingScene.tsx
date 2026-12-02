"use client";
import { motion } from "framer-motion";

export function LoadingScene({ onComplete }: { onComplete: () => void }) {
  return (
    <div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center px-6 select-none"
      style={{ background: "var(--charcoal)" }}
    >
      {/* Ambient rose-gold halo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute w-72 h-72 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(201,169,110,0.16) 0%, rgba(124,45,62,0.12) 45%, transparent 72%)",
        }}
      />

      {/* Orbital Monogram Crest */}
      <div className="relative w-20 h-20 flex items-center justify-center mb-5">
        <svg viewBox="0 0 120 120" className="absolute inset-0 w-full h-full" aria-hidden="true">
          <motion.circle
            cx="60"
            cy="60"
            r="52"
            fill="none"
            stroke="rgba(201,169,110,0.45)"
            strokeWidth="1.2"
            strokeLinecap="round"
            initial={{ pathLength: 0, rotate: -90 }}
            animate={{ pathLength: 1, rotate: 0 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          />
          <circle
            cx="60"
            cy="60"
            r="44"
            fill="none"
            stroke="rgba(220,130,150,0.22)"
            strokeWidth="1"
            strokeDasharray="3 6"
          />
        </svg>
        <motion.span
          initial={{ opacity: 0, scale: 0.75 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="text-2xl italic"
          style={{
            fontFamily: "var(--serif)",
            color: "var(--gold-light)",
            textShadow: "0 0 18px rgba(212,175,55,0.45)",
          }}
        >
          P ♥
        </motion.span>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="text-center text-xs tracking-[0.26em] uppercase mb-6"
        style={{
          fontFamily: "var(--sans)",
          color: "rgba(237, 216, 154, 0.78)",
        }}
      >
        Preparing your birthday universe…
      </motion.p>

      {/* Progress bar */}
      <div className="w-36 h-[2px] bg-white/10 overflow-hidden rounded-full relative">
        <motion.div
          className="h-full rounded-full"
          style={{
            background:
              "linear-gradient(90deg, var(--gold) 0%, var(--gold-light) 55%, var(--rose) 100%)",
          }}
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          onAnimationComplete={onComplete}
        />
      </div>
    </div>
  );
}
