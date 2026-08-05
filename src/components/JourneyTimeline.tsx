"use client";

import { motion } from "framer-motion";
import { Sparkles, Heart, Award, Compass, Gift, Milestone, Calendar } from "lucide-react";
import journeyData from "@/data/journey.json";

export default function JourneyTimeline() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "sparkles":
        return <Sparkles className="w-5 h-5 text-amber-500" />;
      case "heart":
        return <Heart className="w-5 h-5 text-rose-400 fill-rose-300" />;
      case "award":
        return <Award className="w-5 h-5 text-blue-500" />;
      case "compass":
        return <Compass className="w-5 h-5 text-emerald-500" />;
      case "gift":
        return <Gift className="w-5 h-5 text-purple-500" />;
      default:
        return <Sparkles className="w-5 h-5 text-amber-500" />;
    }
  };

  return (
    <section id="timeline" className="scroll-mt-24 py-16 px-4 md:px-8 max-w-4xl mx-auto relative">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#bfe9ff]/60 text-[#416a7d] text-xs font-semibold uppercase tracking-wider mb-3">
          <Milestone className="w-4 h-4" /> {journeyData.sectionTitle}
        </div>
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-[#3b6476] mb-3">
          Jejak Langkah & Perjalanan
        </h2>
        <p className="font-body text-[#41484c] text-base max-w-md mx-auto">
          {journeyData.sectionSubtitle}
        </p>
      </motion.div>

      {/* Vertical Timeline Path Container */}
      <div className="relative">
        {/* Vertical Glowing Line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-200 via-[#bfe9ff] to-amber-200 -translate-x-1/2 shadow-[0_0_12px_rgba(191,233,255,0.8)]" />

        {/* Timeline Items */}
        <div className="space-y-12 relative">
          {journeyData.timeline.map((item, index) => {
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className={`flex flex-col md:flex-row items-center ${
                  isEven ? "md:flex-row-reverse" : ""
                } relative`}
              >
                {/* Timeline Center Node Badge */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full glass-panel-subtle bg-white shadow-md border border-white/80 flex items-center justify-center z-10 hover:scale-110 transition-transform">
                  {getIcon(item.icon)}
                </div>

                {/* Content Card */}
                <div className="w-full md:w-[45%] pl-12 md:pl-0">
                  <div className="glass-card p-6 md:p-7 border border-white/80 shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300 relative group">
                    {/* Header Info: Date & Tag */}
                    <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#bfe9ff]/70 text-[#001f2a] font-heading font-bold text-xs shadow-sm">
                        <Calendar className="w-3.5 h-3.5 text-[#3b6476]" />
                        <span>{item.date || `${item.day} ${item.month} ${item.year}`}</span>
                      </div>
                      <span className="font-heading font-semibold text-xs text-[#71787c]">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="font-heading text-xl font-bold text-[#3b6476] mb-1">
                      {item.title}
                    </h3>
                    <h4 className="font-heading text-xs font-semibold text-amber-700/80 mb-3 uppercase tracking-wide">
                      {item.subtitle}
                    </h4>

                    <p className="font-body text-sm text-[#41484c] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Spacer for 2-column layout */}
                <div className="hidden md:block md:w-[45%]" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
