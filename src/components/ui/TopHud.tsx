"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { romanticMelody } from "@/lib/romanticMelody";
import { haptic } from "@/lib/utils";

interface TopHudProps {
  showBack: boolean;
  onBack: () => void;
  sceneLabel?: string;
}

export function TopHud({ showBack, onBack, sceneLabel }: TopHudProps) {
  const [melodyOn, setMelodyOn] = useState(false);

  useEffect(() => {
    return romanticMelody.subscribe(setMelodyOn);
  }, []);

  return (
    <div
      className="fixed z-50 w-full max-w-[430px] pointer-events-none px-3.5"
      style={{
        left: "50%",
        transform: "translateX(-50%)",
        top: "max(10px, env(safe-area-inset-top, 10px))",
      }}
    >
      <div className="flex items-center justify-between gap-2">
        {/* Left: Sleek Back Pill */}
        {showBack ? (
          <motion.button
            type="button"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            whileTap={{ scale: 0.92 }}
            onClick={onBack}
            aria-label="Go to previous chapter"
            className="pointer-events-auto h-9 px-3 rounded-full flex items-center gap-1 text-[11px] font-sans uppercase tracking-[0.14em] cursor-pointer transition-colors"
            style={{
              background: "rgba(18, 12, 20, 0.72)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: "1px solid rgba(201, 169, 110, 0.28)",
              color: "var(--gold-light)",
              boxShadow: "0 4px 16px rgba(0,0,0,0.45)",
            }}
          >
            <span className="text-sm leading-none">‹</span>
            <span>Back</span>
          </motion.button>
        ) : (
          <div />
        )}

        {/* Center: Subtle Chapter Pill */}
        {sceneLabel && (
          <span
            className="px-2.5 py-1 rounded-full text-[9px] uppercase tracking-[0.22em] font-sans"
            style={{
              background: "rgba(18, 12, 20, 0.58)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              border: "1px solid rgba(201, 169, 110, 0.18)",
              color: "rgba(237, 216, 154, 0.78)",
            }}
          >
            {sceneLabel}
          </span>
        )}

        {/* Right: Romantic Melody Toggle */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          onClick={() => {
            haptic(10);
            void romanticMelody.toggle();
          }}
          aria-pressed={melodyOn}
          aria-label={melodyOn ? "Pause background melody" : "Play background melody"}
          className="pointer-events-auto h-9 px-3 rounded-full flex items-center gap-1.5 text-[10px] font-sans uppercase tracking-[0.15em] cursor-pointer transition-all"
          style={{
            background: melodyOn
              ? "rgba(40, 22, 32, 0.85)"
              : "rgba(18, 12, 20, 0.72)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            border: melodyOn
              ? "1px solid rgba(237, 216, 154, 0.55)"
              : "1px solid rgba(255, 255, 255, 0.14)",
            color: melodyOn ? "var(--gold-light)" : "rgba(248, 243, 236, 0.7)",
            boxShadow: melodyOn
              ? "0 4px 18px rgba(212,175,55,0.22)"
              : "0 4px 16px rgba(0,0,0,0.45)",
          }}
        >
          {melodyOn ? (
            <>
              <span className="flex items-end gap-[2px] h-2.5" aria-hidden="true">
                <motion.span
                  animate={{ height: ["35%", "100%", "40%"] }}
                  transition={{ duration: 0.85, repeat: Infinity }}
                  className="w-[2px] rounded-full bg-[var(--gold-light)]"
                />
                <motion.span
                  animate={{ height: ["90%", "30%", "85%"] }}
                  transition={{ duration: 0.7, repeat: Infinity }}
                  className="w-[2px] rounded-full bg-[var(--rose)]"
                />
                <motion.span
                  animate={{ height: ["45%", "95%", "35%"] }}
                  transition={{ duration: 1.0, repeat: Infinity }}
                  className="w-[2px] rounded-full bg-[var(--gold-light)]"
                />
              </span>
              <span>Music</span>
            </>
          ) : (
            <>
              <span className="text-xs leading-none">♪</span>
              <span>Sound</span>
            </>
          )}
        </motion.button>
      </div>
    </div>
  );
}
