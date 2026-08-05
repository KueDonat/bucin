"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, X, Camera } from "lucide-react";
import galleryData from "@/data/gallery.json";

interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  colSpan?: string;
  heightClass?: string;
}

export default function MemoryGallery() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  return (
    <section id="gallery" className="scroll-mt-24 py-16 px-4 md:px-8 max-w-6xl mx-auto">
      {/* Section Title Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ffdfa2]/60 text-[#796130] text-xs font-semibold uppercase tracking-wider mb-3">
          <Camera className="w-3.5 h-3.5" /> Kilas Balik Kenangan
        </div>
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-[#3b6476] mb-3">
          {galleryData.sectionTitle}
        </h2>
        <p className="font-body text-[#41484c] text-base max-w-lg mx-auto">
          {galleryData.sectionSubtitle}
        </p>
      </motion.div>

      {/* Bento Grid (9 Images) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {galleryData.items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            onClick={() => setSelectedItem(item)}
            className={`glass-panel overflow-hidden group cursor-pointer relative ${item.colSpan || ""} ${item.heightClass || "min-h-[240px]"} hover:shadow-2xl transition-all duration-500 border border-white/70`}
          >
            {/* Image */}
            <div className="w-full h-full relative overflow-hidden bg-slate-100 flex items-center justify-center">
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Glassmorphic Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#001f2a]/80 via-transparent to-transparent opacity-75 group-hover:opacity-90 transition-opacity duration-300" />

              {/* Hover Icon Badge */}
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full glass-panel-subtle flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md">
                <Maximize2 className="w-4 h-4" />
              </div>

              {/* Card Caption Text */}
              <div className="absolute bottom-0 inset-x-0 p-5 text-white space-y-1 transform group-hover:translate-y-[-4px] transition-transform duration-300">
                <h3 className="font-heading text-base md:text-lg font-bold tracking-wide text-white drop-shadow-sm">
                  {item.title}
                </h3>
                <p className="font-body text-xs md:text-sm text-slate-200 line-clamp-1">
                  {item.subtitle}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md p-4 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel bg-white/95 p-4 md:p-6 max-w-4xl w-full relative overflow-hidden shadow-2xl border border-white/90 rounded-3xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white flex items-center justify-center transition-colors shadow-md"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="rounded-2xl overflow-hidden max-h-[75vh] bg-slate-950 flex items-center justify-center">
                <img
                  src={selectedItem.src}
                  alt={selectedItem.title}
                  className="max-h-[75vh] w-auto object-contain rounded-xl"
                />
              </div>

              <div className="mt-4 px-2">
                <h3 className="font-heading text-xl md:text-2xl font-bold text-[#3b6476]">
                  {selectedItem.title}
                </h3>
                <p className="font-body text-sm md:text-base text-[#41484c] mt-1">
                  {selectedItem.subtitle}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
