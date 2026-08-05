"use client";

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";

interface CountdownSectionProps {
  targetDate?: Date;
}

export default function CountdownSection({ targetDate }: CountdownSectionProps) {
  // Stable target timestamp calculation
  const targetTimestamp = useMemo(() => {
    return targetDate
      ? targetDate.getTime()
      : Date.now() + 365 * 24 * 60 * 60 * 1000;
  }, [targetDate]);

  const [timeLeft, setTimeLeft] = useState({
    days: 365,
    hours: 12,
    minutes: 45,
    seconds: 30,
  });

  useEffect(() => {
    const calculateTime = () => {
      const difference = targetTimestamp - new Date().getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTime();
    const timer = setInterval(calculateTime, 1000);
    return () => clearInterval(timer);
  }, [targetTimestamp]);

  const timeUnits = [
    { label: "Hari", value: timeLeft.days },
    { label: "Jam", value: timeLeft.hours },
    { label: "Menit", value: timeLeft.minutes },
    { label: "Detik", value: timeLeft.seconds },
  ];

  return (
    <section className="py-12 px-4 md:px-8 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-panel p-8 md:p-10 text-center relative overflow-hidden"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#bfe9ff]/60 text-[#416a7d] text-xs font-semibold uppercase tracking-wider mb-4">
          <Clock className="w-3.5 h-3.5" /> Momen Perayaan
        </div>

        <h3 className="font-heading text-2xl md:text-3xl font-bold text-[#3b6476] mb-2">
          Menghitung Momen Bahagia
        </h3>
        <p className="font-body text-[#41484c] text-sm md:text-base max-w-md mx-auto mb-8">
          Setiap detik adalah kenangan berharga yang layak dirayakan bersama.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
          {timeUnits.map((unit, index) => (
            <motion.div
              key={unit.label}
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="glass-card p-4 flex flex-col items-center justify-center border border-white/60 shadow-sm hover:scale-105 transition-transform"
            >
              <span className="font-heading text-3xl md:text-4xl font-bold text-[#3b6476] tracking-tight">
                {String(unit.value).padStart(2, "0")}
              </span>
              <span className="font-body text-xs md:text-sm font-medium text-[#41484c] mt-1">
                {unit.label}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
