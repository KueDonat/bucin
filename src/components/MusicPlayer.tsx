"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Music, Sparkles } from "lucide-react";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Force play immediately on load
    audio.volume = 0.8;
    const playPromise = audio.play();

    if (playPromise !== undefined) {
      playPromise.catch((error) => {
        console.log("Autoplay attempt:", error);
        // Fallback: retry playing after a short tick
        setTimeout(() => {
          audio.play().catch(() => {});
        }, 300);
      });
    }
  }, []);

  return (
    <>
      {/* Instant Autoplay & Loop Audio Element */}
      <audio
        ref={audioRef}
        src="/music/Bruno Major - Nothing (Lyric & Chord Video).mp3"
        autoPlay
        loop
        playsInline
        preload="auto"
      />

      {/* Non-stop Ambient Music Status Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40"
      >
        <div className="glass-panel p-2.5 px-4 flex items-center gap-3 shadow-2xl border border-white/80 rounded-full">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#3b6476] to-[#214c5d] text-white flex items-center justify-center shadow-md">
            <Music className="w-4 h-4 text-amber-300 animate-spin" style={{ animationDuration: "8s" }} />
          </div>

          <div className="flex flex-col pr-1">
            <span className="font-heading font-bold text-xs text-[#3b6476] flex items-center gap-1">
              <span>Bruno Major - Nothing</span>
              <Sparkles className="w-3 h-3 text-amber-500" />
            </span>
            <span className="font-body text-[11px] text-[#41484c]">
              Memutar Musik Latar ✨
            </span>
          </div>

          {/* Animated Equalizer Visualizer */}
          <div className="flex items-center gap-0.5 h-4 ml-1">
            <motion.div
              animate={{ height: [4, 14, 6, 16, 4] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="w-1 bg-[#3b6476] rounded-full"
            />
            <motion.div
              animate={{ height: [12, 4, 16, 6, 12] }}
              transition={{ duration: 0.7, repeat: Infinity }}
              className="w-1 bg-[#bfe9ff] rounded-full"
            />
            <motion.div
              animate={{ height: [6, 16, 4, 12, 6] }}
              transition={{ duration: 0.9, repeat: Infinity }}
              className="w-1 bg-pink-400 rounded-full"
            />
          </div>
        </div>
      </motion.div>
    </>
  );
}
