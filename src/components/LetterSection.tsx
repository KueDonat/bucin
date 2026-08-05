"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Mail, Lock, HeartHandshake, Flower2 } from "lucide-react";
import confetti from "canvas-confetti";

interface LetterSectionProps {
  recipient?: string;
  sender?: string;
}

export default function LetterSection({
  recipient = "Chele",
  sender = "Salam Hangat & Doa Terbaik",
}: LetterSectionProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenLetter = () => {
    setIsOpen(true);
    confetti({
      particleCount: 140,
      spread: 75,
      origin: { y: 0.6 },
      colors: ["#bfe9ff", "#ffdfa2", "#ffffff", "#3b6476", "#f472b6"],
    });
  };

  return (
    <section id="letter" className="scroll-mt-24 relative py-16 px-4 md:px-8">
      {/* Background Subtle Floating Icons */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-10 left-10 w-20 h-20 bg-blue-100/50 rounded-full blur-xl animate-float" />
        <div className="absolute bottom-10 right-10 w-24 h-24 bg-amber-100/50 rounded-full blur-2xl animate-float-delayed" />
      </div>

      <div className="max-w-3xl mx-auto">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            /* Closed Interactive Envelope */
            <motion.div
              key="closed-envelope"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ duration: 0.5 }}
              onClick={handleOpenLetter}
              className="glass-panel p-8 md:p-12 text-center cursor-pointer hover:shadow-2xl hover:scale-[1.02] transition-all duration-500 border border-white/80 group relative overflow-hidden"
            >
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-tr from-[#bfe9ff] via-[#a3cce2] to-pink-100 rounded-full flex items-center justify-center shadow-md group-hover:rotate-12 transition-transform duration-300">
                <Mail className="w-10 h-10 text-[#001f2a]" />
              </div>

              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100/80 text-amber-800 text-xs font-semibold uppercase tracking-wider mb-3">
                <Lock className="w-3.5 h-3.5" /> Surat Spesial Untuk Chele
              </span>

              <h2 className="font-heading text-2xl md:text-3xl font-bold text-[#3b6476] mb-3">
                Sebuah Pesan Hangat Untuk {recipient}
              </h2>

              <p className="font-body text-[#41484c] text-base max-w-md mx-auto mb-6">
                Meskipun kisah kita telah menjadi bagian dari masa lalu, ada kenangan manis dan doa tulus yang selalu tersimpan. Klik untuk membuka surat ini.
              </p>

              <button className="inline-flex items-center gap-2 bg-[#3b6476] hover:bg-[#214c5d] text-white px-6 py-3 rounded-full font-heading font-medium shadow-md transition-all duration-300 group-hover:scale-105">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Buka Surat Kenangan Chele</span>
              </button>
            </motion.div>
          ) : (
            /* Opened Letter Container */
            <motion.div
              key="opened-letter"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel p-8 md:p-12 relative shadow-2xl border border-white/90"
            >
              {/* Header Icon */}
              <div className="text-center mb-8">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-pink-100/80 text-pink-600 mb-4 shadow-sm"
                >
                  <Flower2 className="w-8 h-8 text-pink-500" />
                </motion.div>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#3b6476]">
                  Selamat Ulang Tahun, {recipient} ✨
                </h2>
                <div className="w-16 h-1 bg-[#bfe9ff] mx-auto mt-3 rounded-full" />
              </div>

              {/* Letter Content tailored specifically for Chele */}
              <div className="space-y-5 font-body text-base md:text-lg text-[#41484c] leading-relaxed text-center md:text-left max-w-2xl mx-auto">
                <p className="first-letter:text-4xl first-letter:font-bold first-letter:text-[#3b6476] first-letter:mr-1">
                  Hai Chele, selamat ulang tahun ya. Di hari yang spesial ini, aku ingin menyampaikan ucapan dan doa yang paling tulus untukmu.
                </p>

                <p>
                  Meskipun jalan hidup kini membawa kita pada arah yang berbeda, aku selalu bersyukur pernah mengenalmu dan melewati momen-momen indah bersama. Kamu adalah perempuan yang kuat, hangat, dan selalu membawa keceriaan bagi orang-orang di sekitarmu.
                </p>

                <p>
                  Terima kasih untuk setiap senyuman, kebaikan, dan pelajaran berharga yang pernah kamu hadirkan dalam hidupku. Segala cerita yang pernah ada akan selalu kupandang dengan rasa hormat dan senyuman manis.
                </p>

                <p>
                  Semoga di usiamu yang baru ini, kamu selalu diberikan kesehatan, kedamaian hati, kebahagiaan sejati, dan tercapai setiap impian besar yang sedang kamu perjuangkan.
                </p>

                <div className="pt-6 text-center border-t border-slate-200/60 mt-8">
                  <p className="font-heading text-lg md:text-xl font-bold text-[#3b6476] italic">
                    {sender}, <br />
                    <span className="font-normal text-sm text-[#71787c]">
                      Dari seseorang yang selalu mendoakan yang terbaik untuk Chele. ✨
                    </span>
                  </p>
                </div>
              </div>

              {/* Interactive Action Bar */}
              <div className="mt-8 text-center flex justify-center gap-3">
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-xs text-[#71787c] hover:text-[#3b6476] underline transition-colors"
                >
                  Lipat Kembali Surat
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
