"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Heart, X, MessageSquare, Copy, Check, Send } from "lucide-react";
import confetti from "canvas-confetti";

export default function GalaxySurpriseModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [showAnswerPop, setShowAnswerPop] = useState(false);
  const [copied, setCopied] = useState(false);

  const DISCORD_HANDLE = "Alip";

  const handleOpen = () => {
    setIsOpen(true);
    setShowAnswerPop(false);
    // Cosmic sparkles confetti
    confetti({
      particleCount: 100,
      spread: 90,
      origin: { y: 0.6 },
      colors: ["#818cf8", "#c084fc", "#e879f9", "#bfe9ff", "#ffffff"],
    });
  };

  const handleCloseAll = () => {
    setIsOpen(false);
    setShowAnswerPop(false);
  };

  const handleCopyDiscord = () => {
    navigator.clipboard.writeText(DISCORD_HANDLE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <>
      {/* Galaxy Cosmic Button */}
      <div className="py-8 flex justify-center px-4">
        <motion.button
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.96 }}
          onClick={handleOpen}
          className="relative group overflow-hidden rounded-full p-[2px] shadow-[0_0_25px_rgba(129,140,248,0.6)] transition-shadow duration-500 hover:shadow-[0_0_35px_rgba(192,132,252,0.9)]"
        >
          {/* Animated Galaxy Gradient Border */}
          <span className="absolute inset-0 bg-[conic-gradient(from_0deg,#818cf8,#c084fc,#e879f9,#3b6476,#818cf8)] animate-spin" style={{ animationDuration: "8s" }} />

          {/* Inner Button Content */}
          <span className="relative inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-slate-950 text-white font-heading font-bold text-sm sm:text-base border border-white/30">
            <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
            <span className="text-white drop-shadow-sm">
              Ungkapan Rahasia Semesta 🌌
            </span>
          </span>
        </motion.button>
      </div>

      {/* Fullscreen Galaxy Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseAll}
            className="fixed inset-0 z-50 bg-[#040612]/95 backdrop-blur-2xl p-4 flex items-center justify-center overflow-y-auto"
          >
            {/* Galaxy Nebula Background Glows */}
            <div className="absolute top-1/4 left-1/4 w-[450px] h-[450px] bg-indigo-600/30 rounded-full blur-[140px] pointer-events-none animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-purple-600/30 rounded-full blur-[140px] pointer-events-none" />

            {/* Twinkling Galaxy Stars Particles */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(25)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    opacity: [0.3, 1, 0.3],
                    scale: [0.8, 1.4, 0.8],
                  }}
                  transition={{
                    duration: 2 + (i % 4),
                    repeat: Infinity,
                    delay: (i % 5) * 0.5,
                  }}
                  style={{
                    top: `${(i * 17) % 90 + 5}%`,
                    left: `${(i * 23) % 90 + 5}%`,
                  }}
                  className="absolute w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_8px_#ffffff]"
                />
              ))}
            </div>

            {/* Galaxy Modal Card */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-xl w-full p-8 sm:p-12 rounded-3xl bg-slate-950 border border-indigo-400/40 shadow-[0_0_50px_rgba(99,102,241,0.4)] text-center text-white overflow-hidden backdrop-blur-2xl my-auto"
            >
              {/* Close Button */}
              <button
                onClick={handleCloseAll}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors shadow-md"
              >
                <X className="w-5 h-5 text-white" />
              </button>

              {/* Glowing Heart Core */}
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="w-20 h-20 mx-auto mb-8 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 p-[2px] shadow-[0_0_30px_rgba(168,85,247,0.8)]"
              >
                <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center">
                  <Heart className="w-9 h-9 text-pink-400 fill-pink-400" />
                </div>
              </motion.div>

              {/* High Contrast Crystal Clear Text */}
              <div className="space-y-5">
                <p className="font-heading text-xl sm:text-2xl font-bold text-white leading-relaxed drop-shadow-md">
                  "I Still Love You, walaupun kita statusnya sudah mantan tapi apakah ga boleh kalo aku bilang seperti itu ?"
                </p>

                <div className="w-20 h-1 bg-gradient-to-r from-indigo-400 to-pink-400 mx-auto rounded-full my-6 opacity-90 shadow-sm" />

                <p className="font-body text-sm sm:text-base text-indigo-100 font-medium leading-relaxed">
                  Terkadang perasaan tulus tidak pernah pudar oleh waktu maupun status, ia tetap tersimpan indah di antara jutaan bintang di semesta. ✨
                </p>
              </div>

              {/* Button to Open "Mau jawab?" Pop-up */}
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={() => setShowAnswerPop(true)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600 hover:scale-105 text-white px-8 py-3.5 rounded-full font-heading font-bold text-base shadow-[0_0_25px_rgba(236,72,153,0.6)] transition-all duration-300 border border-white/30"
                >
                  <MessageSquare className="w-5 h-5 text-white fill-white/20" />
                  <span>Mau jawab?</span>
                </button>

                <button
                  onClick={handleCloseAll}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-white/15 hover:bg-white/25 text-sm font-heading font-bold text-white border border-white/20 transition-all hover:scale-105"
                >
                  Tutup
                </button>
              </div>
            </motion.div>

            {/* Sub Pop-up Modal when clicking "Mau jawab?" */}
            <AnimatePresence>
              {showAnswerPop && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={(e) => e.stopPropagation()}
                  className="fixed inset-0 z-60 bg-black/90 backdrop-blur-lg p-4 flex items-center justify-center"
                >
                  <motion.div
                    initial={{ scale: 0.85, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.85, opacity: 0, y: 20 }}
                    transition={{ duration: 0.4 }}
                    className="glass-panel bg-slate-950 border-2 border-purple-400 p-8 max-w-md w-full text-center text-white shadow-[0_0_60px_rgba(168,85,247,0.5)] rounded-3xl relative overflow-hidden"
                  >
                    {/* Close Pop Button */}
                    <button
                      onClick={() => setShowAnswerPop(false)}
                      className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors shadow-md"
                    >
                      <X className="w-5 h-5 text-white" />
                    </button>

                    <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-500 text-white flex items-center justify-center shadow-lg border border-white/30">
                      <Send className="w-8 h-8 text-white" />
                    </div>

                    <h3 className="font-heading text-2xl font-bold text-white mb-3 drop-shadow-sm">
                      Jawabanmu Sangat Berarti ✨
                    </h3>

                    <p className="font-body text-base text-indigo-100 font-medium mb-6 leading-relaxed">
                      Kalo kamu mau jawab atau membalas ungkapan tadi, langsung <span className="font-bold text-amber-300 underline underline-offset-4">DM Discord Alip</span> ya! 💬
                    </p>

                    <div className="space-y-3">
                      <button
                        onClick={handleCopyDiscord}
                        className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:scale-105 text-white px-6 py-3.5 rounded-full font-heading font-bold text-sm shadow-lg transition-all border border-white/30"
                      >
                        {copied ? (
                          <>
                            <Check className="w-5 h-5 text-emerald-300" />
                            <span>Username Discord Alip Disalin!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-5 h-5 text-white" />
                            <span>Salin Username Discord Alip ({DISCORD_HANDLE})</span>
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => setShowAnswerPop(false)}
                        className="text-xs text-indigo-200 hover:text-white font-semibold underline transition-colors pt-2"
                      >
                        Kembali
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
