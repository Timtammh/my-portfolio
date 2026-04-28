"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const images = Array.from({ length: 16 }, (_, i) => ({
  src: `/images/gallery-${String(i + 1).padStart(2, "0")}.jpg`,
  alt: `Gallery image ${i + 1}`,
}));

export default function ImageGallery() {
  const [selected, setSelected] = useState<number | null>(null);

  const close = useCallback(() => setSelected(null), []);

  const prev = useCallback(() => {
    setSelected((i) => (i === null ? null : (i - 1 + images.length) % images.length));
  }, []);

  const next = useCallback(() => {
    setSelected((i) => (i === null ? null : (i + 1) % images.length));
  }, []);

  useEffect(() => {
    if (selected === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [selected, close, prev, next]);

  useEffect(() => {
    document.body.style.overflow = selected !== null ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [selected]);

  return (
    <section className="px-6 py-20 max-w-5xl mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-1">
        {images.map((img, idx) => (
          <div
            key={img.src}
            className="aspect-square overflow-hidden cursor-pointer"
            onClick={() => setSelected(idx)}
          >
            <div className="relative w-full h-full transition-transform duration-300 hover:scale-105">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
            onClick={close}
          >
            {/* Close */}
            <button
              className="absolute top-4 right-5 text-white text-3xl leading-none hover:opacity-70 transition-opacity z-10"
              onClick={close}
              aria-label="Close"
            >
              ×
            </button>

            {/* Prev */}
            <button
              className="absolute left-4 text-white text-4xl leading-none hover:opacity-70 transition-opacity z-10 select-none"
              onClick={(e) => { e.stopPropagation(); prev(); }}
              aria-label="Previous"
            >
              ‹
            </button>

            {/* Image */}
            <motion.div
              key={selected}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-[90vw] max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={images[selected].src}
                alt={images[selected].alt}
                width={1200}
                height={900}
                className="object-contain max-h-[90vh] w-auto"
                priority
              />
            </motion.div>

            {/* Next */}
            <button
              className="absolute right-4 text-white text-4xl leading-none hover:opacity-70 transition-opacity z-10 select-none"
              onClick={(e) => { e.stopPropagation(); next(); }}
              aria-label="Next"
            >
              ›
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
