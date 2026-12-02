"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { storyConfig } from "@/lib/storyConfig";
import { asset } from "@/lib/assetPath";
import { MediaViewer } from "@/components/ui/MediaViewer";
import { haptic } from "@/lib/utils";

interface AfterCelebrationSceneProps {
  onContinue: () => void;
}

export function AfterCelebrationScene({ onContinue }: AfterCelebrationSceneProps) {
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const [autoSlideshow, setAutoSlideshow] = useState(false);

  const particles = Array.from({ length: 14 }, (_, i) => ({
    id: i,
    left: ((i * 21 + 6) % 90) + 4,
    top: ((i * 19 + 5) % 90) + 4,
    delay: (i % 5) * 0.6,
    dur: 3.5 + (i % 4) * 0.7,
    symbol: i % 3 === 0 ? "✨" : i % 3 === 1 ? "🎂" : "❤️",
  }));

  const photos = storyConfig.afterCelebration.photos;

  const mediaItems = photos.map((p) => ({
    src: asset(p.src),
    caption: p.caption,
    type: "image" as const,
  }));

  const handleCardClick = (idx: number, autoplay = false) => {
    haptic([15, 20]);
    setAutoSlideshow(autoplay);
    setViewerIndex(idx);
  };

  return (
    <>
      <div
        className="scene overflow-y-auto overflow-x-hidden hide-scrollbar relative pb-16"
        style={{
          minHeight: "var(--vh-screen)",
          background: "radial-gradient(ellipse at 50% 15%, rgba(90,18,32,0.45) 0%, rgba(18,10,20,0.95) 45%, #09090C 100%)",
        }}
      >
        {/* Floating Ambient Sparkles */}
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute pointer-events-none select-none text-xs z-0"
            style={{ left: `${p.left}%`, top: `${p.top}%`, transform: "translateZ(0)" }}
            animate={{
              y: [-6, 6, -6],
              opacity: [0.2, 0.75, 0.2],
              scale: [0.85, 1.2, 0.85],
            }}
            transition={{
              duration: p.dur,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {p.symbol}
          </motion.div>
        ))}

        <div className="relative z-10 flex flex-col items-center px-4 pt-16 pb-8 text-center w-full max-w-md mx-auto">
          {/* Eyebrow Pill */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border border-gold/40 bg-gold/10 backdrop-blur-md mb-2"
          >
            <span
              className="text-[10px] tracking-[0.25em] text-gold uppercase font-medium"
              style={{ fontFamily: "var(--sans)" }}
            >
              ✨ {storyConfig.afterCelebration.badge} ✨
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.9, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "var(--serif)",
              fontStyle: "italic",
              fontSize: "clamp(30px, 7.5vw, 42px)",
              fontWeight: 400,
              background: "linear-gradient(135deg, #FFF9ED 0%, #F5E6BE 40%, #D4AF37 80%, #C9A96E 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              lineHeight: 1.15,
            }}
          >
            {storyConfig.afterCelebration.title} 🎂
          </motion.h1>

          {/* Romantic Divider */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="flex items-center gap-2 my-2"
          >
            <div className="w-8 h-[1px]" style={{ background: "linear-gradient(90deg, transparent, var(--gold))" }} />
            <span style={{ color: "var(--gold)", fontSize: 10 }}>✨</span>
            <span style={{ color: "#FF6B8B", fontSize: 11 }}>♥</span>
            <span style={{ color: "var(--gold)", fontSize: 10 }}>✨</span>
            <div className="w-8 h-[1px]" style={{ background: "linear-gradient(90deg, var(--gold), transparent)" }} />
          </motion.div>

          {/* Subtitle / Note */}
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.8 }}
            className="text-[12.5px] font-serif italic text-cream/80 max-w-xs text-center leading-relaxed mb-3"
          >
            {storyConfig.afterCelebration.note}
          </motion.p>

          {/* Hint Badge + Slideshow Trigger */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-wrap items-center justify-center gap-2 mb-6"
          >
            <div
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] tracking-wider uppercase font-medium"
              style={{
                background: "rgba(212, 175, 55, 0.08)",
                border: "1px solid rgba(212, 175, 55, 0.25)",
                color: "var(--gold-light)",
              }}
            >
              <span>{photos.length} Moments</span>
              <span className="text-gold/50">•</span>
              <span>Tap to view</span>
            </div>

            <button
              type="button"
              onClick={() => handleCardClick(0, true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] tracking-wider uppercase font-semibold cursor-pointer active:scale-95 transition-transform"
              style={{
                background: "rgba(124, 45, 62, 0.35)",
                border: "1px solid rgba(220, 130, 150, 0.45)",
                color: "#F8F3EC",
              }}
            >
              <span>▶</span>
              <span>Play Slideshow</span>
            </button>
          </motion.div>

          {/* Photo Grid */}
          <div className="grid grid-cols-2 gap-3.5 w-full max-w-sm mx-auto mb-6">
            {photos.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.08 }}
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleCardClick(i)}
                className="group relative rounded-2xl overflow-hidden cursor-pointer select-none"
                style={{
                  aspectRatio: "3/4",
                  background: "rgba(18, 12, 18, 0.95)",
                  border: "1px solid rgba(212, 175, 55, 0.28)",
                  boxShadow: "0 10px 28px rgba(0,0,0,0.55), 0 0 15px rgba(212,175,55,0.08)",
                }}
              >
                {/* Image */}
                <Image
                  src={asset(item.src)}
                  alt={item.caption}
                  fill
                  priority={i < 2}
                  loading={i < 2 ? "eager" : "lazy"}
                  draggable={false}
                  className="object-cover object-[50%_20%] group-hover:scale-106 transition-transform duration-500"
                  sizes="(max-width: 430px) 160px, 190px"
                />

                {/* Subtle Luxury Gradient Overlay */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(10,8,12,0.85) 0%, rgba(10,8,12,0.15) 45%, transparent 100%)",
                  }}
                />

                {/* Card Number Pill */}
                <div className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[9px] font-sans font-medium text-cream/90">
                  #{item.label}
                </div>

                {/* Bottom Caption Pill preview */}
                <div className="absolute bottom-2 inset-x-2 z-10 text-left">
                  <p className="text-[11px] font-serif italic text-cream/95 leading-tight line-clamp-2 drop-shadow-sm">
                    {item.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Heartfelt Note Box */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="w-full max-w-sm rounded-2xl p-4 text-center my-3 relative overflow-hidden"
            style={{
              background: "rgba(22, 14, 20, 0.65)",
              border: "1px solid rgba(212, 175, 55, 0.3)",
              boxShadow: "0 8px 30px rgba(0,0,0,0.45)",
            }}
          >
            <p className="text-[12.5px] font-serif italic text-cream/90 leading-relaxed">
              &ldquo;Door reh kar bhi, aapke chehre ki ye muskaan mere paas sabse bada tohfa ban kar aayi. Aapko khush dekhna hi meri sabse badi khushi hai ❤️&rdquo;
            </p>
          </motion.div>

          {/* Continue CTA */}
          <motion.button
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.8 }}
            className="btn-cinematic w-full max-w-sm mt-4"
            whileTap={{ scale: 0.96 }}
            onClick={onContinue}
          >
            A Special Blessing For You 🕊️🤍
          </motion.button>
        </div>
      </div>

      {/* Lightbox Fullscreen MediaViewer */}
      {viewerIndex !== null && (
        <MediaViewer
          items={mediaItems}
          initialIndex={viewerIndex}
          autoStartSlideshow={autoSlideshow}
          onClose={() => {
            setViewerIndex(null);
            setAutoSlideshow(false);
          }}
        />
      )}
    </>
  );
}
