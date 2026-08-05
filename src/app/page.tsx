"use client";

import { useState, useEffect } from "react";
import HeroSection from "@/components/HeroSection";
import LetterSection from "@/components/LetterSection";
import GalaxySurpriseModal from "@/components/GalaxySurpriseModal";
import CountdownSection from "@/components/CountdownSection";
import JourneyTimeline from "@/components/JourneyTimeline";
import MemoryGallery from "@/components/MemoryGallery";
import BirthdayCakeSection from "@/components/BirthdayCakeSection";
import MusicPlayer from "@/components/MusicPlayer";
import PinLockScreen from "@/components/PinLockScreen";
import { Sparkles, Cake } from "lucide-react";

export default function Home() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const unlocked = sessionStorage.getItem("chele_unlocked");
    if (unlocked === "true") {
      setIsUnlocked(true);
    }
  }, []);

  const handleUnlock = () => {
    sessionStorage.setItem("chele_unlocked", "true");
    setIsUnlocked(true);
  };

  if (!mounted) return null;

  return (
    <main className="relative w-full overflow-x-hidden">
      {/* PIN Lock Screen Modal */}
      {!isUnlocked && <PinLockScreen onUnlock={handleUnlock} />}

      {/* Main Website Content (Visible after unlock) */}
      {isUnlocked && (
        <>
          {/* Floating Navigation Pill */}
          <header className="fixed top-3 sm:top-6 inset-x-0 z-40 flex justify-center px-3 sm:px-4">
            <nav className="glass-panel px-3.5 py-2.5 sm:px-6 sm:py-3 flex items-center justify-between gap-2 sm:gap-6 shadow-lg border border-white/80 rounded-full max-w-2xl w-full">
              <a
                href="#hero"
                className="font-heading font-bold text-xs sm:text-base text-[#3b6476] flex items-center gap-1.5 hover:opacity-80 transition-opacity shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500" />
                <span>Chele ✨</span>
              </a>

              <div className="flex items-center gap-2.5 sm:gap-5 text-[11px] sm:text-sm font-heading font-medium text-[#41484c]">
                <a
                  href="#letter"
                  className="hover:text-[#3b6476] transition-colors"
                >
                  Surat
                </a>
                <a
                  href="#timeline"
                  className="hover:text-[#3b6476] transition-colors"
                >
                  Kisah
                </a>
                <a
                  href="#gallery"
                  className="hover:text-[#3b6476] transition-colors"
                >
                  Galeri
                </a>
                <a
                  href="#cake"
                  className="hover:text-[#3b6476] transition-colors"
                >
                  Lilin
                </a>
              </div>

              <a
                href="#cake"
                className="hidden sm:inline-flex items-center gap-1.5 bg-[#bfe9ff] text-[#001f2a] px-3.5 py-1.5 rounded-full font-heading font-semibold text-xs hover:scale-105 transition-transform shrink-0"
              >
                <Cake className="w-3.5 h-3.5 text-[#001f2a]" />
                <span>Tiup Lilin</span>
              </a>
            </nav>
          </header>

          {/* Page Sections */}
          <HeroSection name="Chele" />
          <LetterSection recipient="Chele" sender="Salam Hangat & Doa Terbaik" />
          
          {/* Galaxy Cosmic Surprise Button & Modal */}
          <GalaxySurpriseModal />

          <CountdownSection />
          <JourneyTimeline />
          <MemoryGallery />
          <BirthdayCakeSection name="Chele" />

          {/* Floating Music Player */}
          <MusicPlayer />

          {/* Footer */}
          <footer className="py-10 px-4 border-t border-slate-200/60 text-center font-body text-xs text-[#71787c] space-y-2">
            <p className="flex items-center justify-center gap-1 flex-wrap">
              Dibuat dengan rasa hormat & kedewasaan untuk memperingati hari ulang tahun Chele. 🎂
            </p>
            <p>© {new Date().getFullYear()} BlueWish Celebration Experience. Protected with PIN.</p>
          </footer>
        </>
      )}
    </main>
  );
}
