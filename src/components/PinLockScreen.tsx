"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, Unlock, KeyRound, Sparkles, AlertCircle, HelpCircle } from "lucide-react";
import confetti from "canvas-confetti";

interface PinLockScreenProps {
  onUnlock: () => void;
}

export default function PinLockScreen({ onUnlock }: PinLockScreenProps) {
  const CORRECT_PIN = "1102";
  const [pin, setPin] = useState(["", "", "", ""]);
  const [error, setError] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showHint, setShowHint] = useState(true);

  const inputRefs = [
    useRef<HTMLInputElement | null>(null),
    useRef<HTMLInputElement | null>(null),
    useRef<HTMLInputElement | null>(null),
    useRef<HTMLInputElement | null>(null),
  ];

  useEffect(() => {
    // Focus first input on mount
    inputRefs[0].current?.focus();
  }, []);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newPin = [...pin];
    newPin[index] = value.slice(-1);
    setPin(newPin);
    setError(false);

    // Auto advance to next input
    if (value && index < 3) {
      inputRefs[index + 1].current?.focus();
    }

    // Check PIN when all 4 digits are entered
    const enteredPin = newPin.join("");
    if (enteredPin.length === 4) {
      verifyPin(enteredPin);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !pin[index] && index > 0) {
      inputRefs[index - 1].current?.focus();
    }
  };

  const verifyPin = (enteredPin: string) => {
    if (enteredPin === CORRECT_PIN) {
      setIsUnlocked(true);

      // Celebration Confetti
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#bfe9ff", "#ffdfa2", "#f472b6", "#3b6476"],
      });

      setTimeout(() => {
        onUnlock();
      }, 900);
    } else {
      setError(true);
      setTimeout(() => {
        setPin(["", "", "", ""]);
        inputRefs[0].current?.focus();
      }, 500);
    }
  };

  return (
    <AnimatePresence mode="wait">
      {!isUnlocked ? (
        <motion.div
          key="lock-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-50 bg-[#f9f9fb] flex items-center justify-center p-4 overflow-hidden"
        >
          {/* Ambient Shader background */}
          <div className="absolute inset-0 w-full h-full -z-10 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-100/70 via-slate-50 to-blue-50/50" />
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-200/40 rounded-full blur-3xl -z-10 animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-amber-100/40 rounded-full blur-3xl -z-10" />

          {/* Glassmorphic Lock Card */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="glass-panel p-8 sm:p-12 max-w-md w-full text-center shadow-2xl border border-white/90 relative overflow-hidden"
          >
            {/* Header Icon */}
            <motion.div
              animate={error ? { x: [-10, 10, -10, 10, 0] } : { y: [0, -6, 0] }}
              transition={error ? { duration: 0.4 } : { duration: 4, repeat: Infinity }}
              className={`w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center shadow-md transition-colors ${
                error
                  ? "bg-rose-100 text-rose-600"
                  : "bg-gradient-to-tr from-[#bfe9ff] to-[#a3cce2] text-[#001f2a]"
              }`}
            >
              {error ? (
                <AlertCircle className="w-10 h-10 text-rose-500" />
              ) : (
                <Lock className="w-10 h-10 text-[#001f2a]" />
              )}
            </motion.div>

            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#3b6476] mb-2">
              Aplikasi Terkunci 🔒
            </h2>
            <p className="font-body text-sm text-[#41484c] mb-6">
              Masukkan PIN 4-digit untuk membuka kejutan ulang tahun Chele.
            </p>

            {/* Hint Box */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-200/80 text-amber-800 text-xs font-semibold mb-8 shadow-sm">
              <HelpCircle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Hint: tanggal ultah kamu (1102)</span>
            </div>

            {/* PIN Inputs (4 Digits) */}
            <motion.div
              animate={error ? { x: [-12, 12, -12, 12, 0] } : {}}
              transition={{ duration: 0.4 }}
              className="flex justify-center gap-3 sm:gap-4 mb-6"
            >
              {pin.map((digit, index) => (
                <input
                  key={index}
                  ref={inputRefs[index]}
                  type="password"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className={`w-12 h-14 sm:w-14 sm:h-16 text-center font-heading text-2xl font-bold rounded-2xl bg-white/90 border transition-all shadow-sm outline-none ${
                    error
                      ? "border-rose-400 focus:ring-2 focus:ring-rose-300 text-rose-600"
                      : "border-slate-200 focus:border-[#3b6476] focus:ring-2 focus:ring-[#bfe9ff] text-[#3b6476]"
                  }`}
                />
              ))}
            </motion.div>

            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="font-body text-xs text-rose-500 font-semibold mb-4"
              >
                PIN Salah! Coba masukkan 1102 😊
              </motion.p>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
