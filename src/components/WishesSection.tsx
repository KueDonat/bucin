"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Sparkles, MessageCircle, User, HeartHandshake } from "lucide-react";
import confetti from "canvas-confetti";

interface WishItem {
  id: string;
  name: string;
  message: string;
  date: string;
  colorBg: string;
}

export default function WishesSection() {
  const [wishes, setWishes] = useState<WishItem[]>([
    {
      id: "1",
      name: "Seseorang dari Masa Lalu",
      message: "Selamat ulang tahun Alex! Semoga di usia yang baru ini kamu selalu sehat, bahagia, dan menemukan semua hal indah yang kamu impikan. ✨",
      date: "Hari ini",
      colorBg: "from-blue-50/80 to-sky-100/80",
    },
    {
      id: "2",
      name: "Teman Baik",
      message: "Happy Birthday! Terima kasih atas kenangan baik yang pernah ada. Semoga karir dan perjalanan barumu makin sukses! 💙",
      date: "Hari ini",
      colorBg: "from-amber-50/80 to-yellow-100/80",
    },
    {
      id: "3",
      name: "Sahabat",
      message: "Selamat ulang tahun! Tetaplah jadi sosok yang hangat dan menginspirasi banyak orang. 🥂",
      date: "Kemarin",
      colorBg: "from-[#bfe9ff]/40 to-slate-100/80",
    },
  ]);

  const [inputName, setInputName] = useState("");
  const [inputMessage, setInputMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showBalloon, setShowBalloon] = useState(false);

  const handleSubmitWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputName.trim() || !inputMessage.trim()) return;

    setIsSubmitting(true);

    const newWish: WishItem = {
      id: Date.now().toString(),
      name: inputName.trim(),
      message: inputMessage.trim(),
      date: "Baru saja",
      colorBg: "from-[#bfe9ff]/60 to-white/90",
    };

    setTimeout(() => {
      setWishes([newWish, ...wishes]);
      setInputName("");
      setInputMessage("");
      setIsSubmitting(false);
      setShowBalloon(true);

      // Confetti effect
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ["#bfe9ff", "#ffdfa2", "#725b2a", "#3b6476"],
      });

      // Hide floating balloon after animation
      setTimeout(() => setShowBalloon(false), 4000);
    }, 400);
  };

  return (
    <section id="wishes" className="scroll-mt-24 py-16 px-4 md:px-8 max-w-5xl mx-auto relative">
      {/* Animated Floating Virtual Balloon Notification */}
      <AnimatePresence>
        {showBalloon && (
          <motion.div
            initial={{ y: 200, opacity: 0, scale: 0.5 }}
            animate={{ y: -300, opacity: [0, 1, 1, 0], scale: 1.1 }}
            transition={{ duration: 3.5, ease: "easeInOut" }}
            className="fixed bottom-10 right-10 z-50 pointer-events-none"
          >
            <div className="flex flex-col items-center">
              <div className="bg-gradient-to-tr from-[#bfe9ff] to-[#a3cce2] px-6 py-4 rounded-full shadow-2xl border border-white flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-[#3b6476]" />
                <span className="font-heading font-bold text-[#001f2a] text-sm">
                  Doamu Diterbangkan ke Udara! 🎈
                </span>
              </div>
              <div className="w-0.5 h-16 bg-sky-300/60" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#bfe9ff]/60 text-[#416a7d] text-xs font-semibold uppercase tracking-wider mb-3">
          <MessageCircle className="w-3.5 h-3.5" /> Dinding Doa & Harapan
        </div>
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-[#3b6476] mb-3">
          Kirimkan Doa & Harapan Baik
        </h2>
        <p className="font-body text-[#41484c] text-base max-w-md mx-auto">
          Tuliskan doa tulus untuk menyertai perjalanan barunya.
        </p>
      </motion.div>

      {/* Input Form */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-panel p-6 md:p-8 mb-12 shadow-xl border border-white/80 max-w-2xl mx-auto"
      >
        <form onSubmit={handleSubmitWish} className="space-y-4">
          <div>
            <label className="block font-heading text-xs font-semibold text-[#3b6476] uppercase tracking-wider mb-2">
              Namamu
            </label>
            <div className="relative">
              <User className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={inputName}
                onChange={(e) => setInputName(e.target.value)}
                placeholder="Contoh: Teman Lama"
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/80 border border-slate-200 focus:border-[#3b6476] focus:ring-2 focus:ring-[#bfe9ff] outline-none font-body text-sm text-[#1a1c1d] transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block font-heading text-xs font-semibold text-[#3b6476] uppercase tracking-wider mb-2">
              Pesan & Doa Ulang Tahun
            </label>
            <textarea
              required
              rows={3}
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Tuliskan pesan atau doa terbaikmu..."
              className="w-full p-4 rounded-xl bg-white/80 border border-slate-200 focus:border-[#3b6476] focus:ring-2 focus:ring-[#bfe9ff] outline-none font-body text-sm text-[#1a1c1d] transition-all resize-none"
            />
          </div>

          <div className="text-right">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 bg-[#3b6476] hover:bg-[#214c5d] text-white px-7 py-3 rounded-full font-heading font-medium text-sm shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 disabled:opacity-50"
            >
              <Send className="w-4 h-4 text-amber-300" />
              <span>{isSubmitting ? "Mengirim..." : "Kirim Ucapan"}</span>
            </button>
          </div>
        </form>
      </motion.div>

      {/* Wishes Wall Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {wishes.map((wish, index) => (
          <motion.div
            key={wish.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="glass-card p-6 border border-white/70 shadow-sm relative flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#bfe9ff] text-[#001f2a] flex items-center justify-center font-heading font-bold text-xs">
                    {wish.name.charAt(0)}
                  </div>
                  <h4 className="font-heading font-bold text-sm text-[#3b6476]">
                    {wish.name}
                  </h4>
                </div>
                <HeartHandshake className="w-4 h-4 text-amber-600/80" />
              </div>
              <p className="font-body text-sm text-[#41484c] leading-relaxed italic">
                "{wish.message}"
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 text-right">
              <span className="font-body text-[11px] text-slate-400 font-medium">
                {wish.date}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
