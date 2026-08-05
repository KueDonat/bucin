"use client";

import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Sparkles, HeartHandshake, ArrowDown, Gift, Star, Flower2 } from "lucide-react";

interface HeroSectionProps {
  name?: string;
}

export default function HeroSection({ name = "Chele" }: HeroSectionProps) {
  const triggerConfetti = () => {
    // Launch celebratory confetti burst
    const count = 180;
    const defaults = {
      origin: { y: 0.7 },
      colors: ["#bfe9ff", "#3b6476", "#ffdfa2", "#f472b6", "#ffffff"],
    };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
    });
    fire(0.2, {
      spread: 60,
    });
    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8,
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2,
    });
  };

  const handleOpenSurprise = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    triggerConfetti();
    const element = document.getElementById("letter");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center relative px-4 sm:px-6 overflow-hidden pt-24 sm:pt-28 pb-16"
    >
      {/* Floating Pastel 3D Decorative Orbs & Icons */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-5">
        {/* Soft Blurry Background Glows */}
        <div className="absolute top-1/4 left-1/4 w-28 sm:w-32 h-28 sm:h-32 bg-[#bfe9ff]/40 rounded-full blur-2xl animate-float" />
        <div className="absolute bottom-1/3 right-1/4 w-32 sm:w-40 h-32 sm:h-40 bg-[#ffdfa2]/30 rounded-full blur-3xl animate-float-delayed" />

        {/* Floating Balloons */}
        <motion.div
          animate={{ y: [0, -25, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[12%] left-[4%] md:left-[12%] text-sky-300 opacity-80 scale-75 sm:scale-100"
        >
          <div className="relative group">
            <div className="w-16 h-20 md:w-20 md:h-24 bg-gradient-to-tr from-[#bfe9ff] to-[#7cc7f7] rounded-full shadow-lg border border-white/60 flex items-center justify-center backdrop-blur-sm">
              <Flower2 className="w-6 h-6 text-white opacity-90" />
            </div>
            <div className="w-0.5 h-12 bg-sky-300/40 mx-auto" />
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, -6, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-[18%] right-[4%] md:right-[14%] text-amber-300 opacity-75 scale-75 sm:scale-100"
        >
          <div className="relative">
            <div className="w-14 h-18 md:w-18 md:h-22 bg-gradient-to-tr from-[#ffdfa2] to-[#fcd34d] rounded-full shadow-md border border-white/60 flex items-center justify-center">
              <HeartHandshake className="w-6 h-6 text-amber-800/70" />
            </div>
            <div className="w-0.5 h-10 bg-amber-300/40 mx-auto" />
          </div>
        </motion.div>

        {/* Floating Stars */}
        <motion.div
          animate={{ y: [0, -15, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[20%] left-[8%] text-[#725b2a]/40 scale-75 sm:scale-100"
        >
          <Star className="w-8 h-8 md:w-10 md:h-10 fill-amber-200/50 text-amber-300" />
        </motion.div>

        <motion.div
          animate={{ y: [0, -18, 0], rotate: [0, 45, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-[65%] right-[8%] text-[#3b6476]/30 scale-75 sm:scale-100"
        >
          <Gift className="w-10 h-10 md:w-12 md:h-12 text-[#3b6476]/40" />
        </motion.div>
      </div>

      {/* Main Content Hero Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="text-center z-10 max-w-3xl mx-auto space-y-5 sm:space-y-6"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full glass-panel-subtle text-[#3b6476] font-medium text-xs sm:text-sm border border-white/60 mb-1 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500 animate-spin" style={{ animationDuration: "6s" }} />
          <span>Mengingat Kenangan Baik & Doa Terbaik</span>
        </div>

        <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#3b6476] leading-tight">
          Happy Birthday, <br className="hidden sm:inline" />
          <span className="text-gradient hover:scale-105 inline-block transition-transform duration-300">
            {name}
          </span>{" "}
          <span className="inline-block animate-bounce hover:rotate-12 transition-transform cursor-pointer" onClick={triggerConfetti}>
            🌸
          </span>
        </h1>

        <p className="font-body text-base sm:text-lg md:text-xl text-[#41484c] max-w-2xl mx-auto leading-relaxed px-2">
          Mengingat setiap kenangan indah yang pernah ada, dan mendoakan kebahagiaan terbaik untuk langkah baru Chele.
        </p>

        <div className="pt-3 sm:pt-4 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-sm sm:max-w-none mx-auto">
          <a
            href="#letter"
            onClick={handleOpenSurprise}
            className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#bfe9ff] via-[#a3cce2] to-[#bfe9ff] text-[#001f2a] px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-heading font-semibold text-sm sm:text-base shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 ease-out border border-white/80"
          >
            <span>Buka Surat Kenangan Chele</span>
            <ArrowDown className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-y-1 transition-transform duration-300 text-[#001f2a]" />
          </a>

          <button
            onClick={triggerConfetti}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 glass-panel-subtle hover:bg-white/80 text-[#3b6476] px-6 py-3.5 sm:py-4 rounded-full font-heading font-medium text-sm sm:text-base transition-all duration-300 border border-white/60 shadow-sm hover:scale-105"
          >
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500" />
            <span>Tiup Konfeti</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
