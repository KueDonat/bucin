"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, RefreshCw, Cake, Wind } from "lucide-react";
import confetti from "canvas-confetti";

interface BirthdayCakeSectionProps {
  name?: string;
}

export default function BirthdayCakeSection({ name = "Chele" }: BirthdayCakeSectionProps) {
  const [isBlown, setIsBlown] = useState(false);
  const [wishMade, setWishMade] = useState(false);

  const handleBlowCandles = () => {
    if (isBlown) return;

    setIsBlown(true);
    setWishMade(true);

    // Launch grand celebratory confetti blast
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 6,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#bfe9ff", "#ffdfa2", "#f472b6", "#3b6476"],
      });
      confetti({
        particleCount: 6,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#bfe9ff", "#ffdfa2", "#f472b6", "#3b6476"],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  };

  const handleRelight = () => {
    setIsBlown(false);
    setWishMade(false);
  };

  return (
    <section id="cake" className="scroll-mt-24 py-16 px-4 md:px-8 max-w-4xl mx-auto relative text-center">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-10"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ffdfa2]/60 text-[#796130] text-xs font-semibold uppercase tracking-wider mb-3">
          <Cake className="w-4 h-4" /> Momen Meniup Lilin
        </div>
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-[#3b6476] mb-3">
          Tiup Lilin Ulang Tahun {name} 🎂
        </h2>
        <p className="font-body text-[#41484c] text-base max-w-md mx-auto">
          Make a wish, dan tekan tombol di bawah untuk meniup lilinnya!
        </p>
      </motion.div>

      {/* Glassmorphic Interactive Cake Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-panel p-8 md:p-14 relative shadow-2xl border border-white/80 max-w-xl mx-auto overflow-hidden"
      >
        {/* Shimmer Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-amber-200/30 rounded-full blur-3xl -z-10 pointer-events-none" />

        {/* Cake Container */}
        <div
          onClick={handleBlowCandles}
          className="cursor-pointer group flex flex-col items-center justify-center my-6 select-none"
        >
          {/* Candles Row */}
          <div className="flex justify-center items-end gap-6 md:gap-8 mb-[-4px] z-10">
            {[1, 2, 3].map((candleIndex) => (
              <div key={candleIndex} className="flex flex-col items-center relative">
                {/* Flame & Smoke Container */}
                <AnimatePresence mode="wait">
                  {!isBlown ? (
                    <motion.div
                      key={`flame-${candleIndex}`}
                      initial={{ scale: 0.8 }}
                      animate={{
                        scale: [1, 1.15, 0.95, 1],
                        rotate: [-2, 3, -2],
                      }}
                      transition={{
                        duration: 0.8 + candleIndex * 0.2,
                        repeat: Infinity,
                        repeatType: "reverse",
                      }}
                      className="relative flex flex-col items-center mb-1"
                    >
                      {/* Flame Outer Glow */}
                      <div className="w-5 h-7 bg-gradient-to-t from-amber-500 via-yellow-400 to-amber-200 rounded-full blur-[2px] shadow-[0_0_12px_rgba(251,191,36,0.9)]" />
                      <div className="w-2.5 h-4 bg-white rounded-full absolute bottom-0.5" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`smoke-${candleIndex}`}
                      initial={{ opacity: 1, y: 0, scale: 0.5 }}
                      animate={{ opacity: 0, y: -30, scale: 1.5 }}
                      transition={{ duration: 1.5 }}
                      className="text-xs text-slate-400 font-bold mb-1"
                    >
                      💨
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Candle Stick */}
                <div className="w-3.5 h-16 md:w-4 md:h-20 bg-gradient-to-b from-sky-200 via-blue-300 to-sky-400 rounded-t-md shadow-sm border-x border-white/60 relative overflow-hidden">
                  <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_6px,rgba(255,255,255,0.4)_6px,rgba(255,255,255,0.4)_12px)]" />
                </div>
              </div>
            ))}
          </div>

          {/* Birthday Cake Illustration (3 Tiers) */}
          <div className="w-full flex flex-col items-center">
            {/* Top Tier */}
            <div className="w-40 md:w-48 h-12 md:h-14 bg-gradient-to-r from-[#bfe9ff] via-[#a3cce2] to-[#bfe9ff] rounded-t-2xl border-t border-x border-white shadow-md relative flex items-center justify-center">
              <div className="absolute top-0 inset-x-0 h-3 bg-white/70 rounded-t-2xl border-b border-blue-100" />
              <div className="flex gap-3 z-10">
                <span className="w-2 h-2 rounded-full bg-pink-300" />
                <span className="w-2 h-2 rounded-full bg-amber-300" />
                <span className="w-2 h-2 rounded-full bg-sky-300" />
              </div>
            </div>

            {/* Middle Tier */}
            <div className="w-56 md:w-64 h-14 md:h-16 bg-gradient-to-r from-pink-100 via-rose-100 to-pink-100 border-t border-x border-white shadow-md relative flex items-center justify-center">
              <div className="absolute top-0 inset-x-0 h-4 bg-white/70 border-b border-pink-200" />
              <div className="flex gap-4 z-10">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-pink-400" />
              </div>
            </div>

            {/* Bottom Base Tier */}
            <div className="w-68 md:w-80 h-16 md:h-20 bg-gradient-to-r from-slate-100 via-sky-50 to-slate-100 rounded-b-2xl border border-white shadow-lg relative flex items-center justify-center">
              <div className="absolute top-0 inset-x-0 h-4 bg-white/80 border-b border-slate-200" />
              <span className="font-heading font-bold text-sm text-[#3b6476] tracking-wider uppercase z-10 opacity-90">
                Happy Birthday {name} 🎉
              </span>
            </div>

            {/* Cake Stand Plate */}
            <div className="w-76 md:w-96 h-4 bg-gradient-to-r from-slate-200 via-white to-slate-200 rounded-full shadow-xl border border-slate-300/80 -mt-1" />
          </div>
        </div>

        {/* Message after blowing */}
        <AnimatePresence>
          {wishMade && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-amber-900"
            >
              <p className="font-heading font-bold text-base md:text-lg flex items-center justify-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                Lilin Ulang Tahun Berhasil Ditiup! ✨
              </p>
              <p className="font-body text-xs md:text-sm text-amber-800/90 mt-1">
                Semoga seluruh doa baik dan impian indah Chele dikabulkan dan membawa kebahagiaan sejati.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action Controls */}
        <div className="mt-8 flex justify-center gap-4">
          {!isBlown ? (
            <button
              onClick={handleBlowCandles}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#3b6476] to-[#214c5d] hover:scale-105 text-white px-8 py-3.5 rounded-full font-heading font-semibold text-base shadow-lg transition-all duration-300"
            >
              <Wind className="w-5 h-5 text-sky-200 animate-pulse" />
              <span>Tiup Lilin Ulang Tahun</span>
            </button>
          ) : (
            <button
              onClick={handleRelight}
              className="inline-flex items-center gap-2 glass-panel-subtle hover:bg-white/90 text-[#3b6476] px-6 py-3 rounded-full font-heading font-medium text-sm transition-all duration-300 border border-white/80 shadow-sm hover:scale-105"
            >
              <RefreshCw className="w-4 h-4 text-amber-500" />
              <span>Nyalakan Lilin Kembali</span>
            </button>
          )}
        </div>
      </motion.div>
    </section>
  );
}
