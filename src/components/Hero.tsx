"use client";

import { motion, type Variants } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

export default function Hero() {
  const gridSlowRef = useRef<HTMLDivElement>(null);
  const gridFastRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    if (typeof window === "undefined") return;

    const handleScroll = () => {
      if (typeof window === "undefined") return;
      const y = window.scrollY;
      if (gridSlowRef.current) {
        gridSlowRef.current.style.transform = `translateY(${-y * 0.3}px)`;
      }
      if (gridFastRef.current) {
        gridFastRef.current.style.transform = `translateY(${-y * 0.6}px)`;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("scroll", handleScroll);
      }
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-8 overflow-hidden"
    >
      {/* Layer 1 — large grid, slow (0.3x) */}
      <div
        ref={gridSlowRef}
        aria-hidden="true"
        className="absolute inset-x-0 top-0 pointer-events-none will-change-transform"
        style={{
          height: "160%",
          backgroundImage:
            "linear-gradient(#e5e5e5 1px, transparent 1px), linear-gradient(90deg, #e5e5e5 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, black 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, black 30%, transparent 100%)",
          opacity: 0.8,
        }}
      />

      {/* Layer 2 — small grid, fast (0.6x) */}
      <div
        ref={gridFastRef}
        aria-hidden="true"
        className="absolute inset-x-0 top-0 pointer-events-none will-change-transform"
        style={{
          height: "160%",
          backgroundImage:
            "linear-gradient(#e5e5e5 1px, transparent 1px), linear-gradient(90deg, #e5e5e5 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage:
            "radial-gradient(ellipse 60% 55% at 50% 35%, black 20%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 55% at 50% 35%, black 20%, transparent 100%)",
          opacity: 0.5,
        }}
      />

      {mounted ? (
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative max-w-4xl mx-auto z-10 text-center"
        >
          <motion.p
            variants={item}
            className="text-xs tracking-[0.3em] uppercase text-neutral-400 mb-6"
          >
            Senior Designer &amp; Full-Stack Developer
          </motion.p>

          <motion.h1
            variants={item}
            className="font-[family-name:var(--font-playfair)] text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight text-neutral-900 mb-8"
          >
            Timothy TAM
          </motion.h1>

          <motion.p
            variants={item}
            className="text-lg md:text-xl text-neutral-500 max-w-xl mx-auto leading-relaxed font-light"
          >
            10+ years shaping brands, interfaces, and digital products. Design-driven. Detail-obsessed.
          </motion.p>

          <motion.div variants={item} className="flex gap-6 mt-12 justify-center">
            <button
              onClick={() =>
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
              }
              className="text-sm tracking-widest uppercase border border-neutral-300 text-neutral-600 hover:text-neutral-900 hover:border-neutral-700 px-6 py-3 transition-all duration-300"
            >
              View Work
            </button>
            <button
              onClick={() =>
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
              }
              className="text-sm tracking-widest uppercase text-neutral-400 hover:text-neutral-700 px-2 py-3 transition-colors duration-300"
            >
              Contact →
            </button>
          </motion.div>
        </motion.div>
      ) : (
        <div className="relative max-w-4xl mx-auto z-10 opacity-0 text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-neutral-400 mb-6">
            Senior Designer &amp; Full-Stack Developer
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light leading-[1.05] tracking-tight text-neutral-900 mb-8">
            Timothy TAM
          </h1>
          <p className="text-lg md:text-xl text-neutral-500 max-w-xl mx-auto leading-relaxed font-light">
            10+ years shaping brands, interfaces, and digital products. Design-driven. Detail-obsessed.
          </p>
          <div className="flex gap-6 mt-12 justify-center">
            <button className="text-sm tracking-widest uppercase border border-neutral-300 text-neutral-600 px-6 py-3">
              View Work
            </button>
            <button className="text-sm tracking-widest uppercase text-neutral-400 px-2 py-3">
              Contact →
            </button>
          </div>
        </div>
      )}

      {mounted && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-px h-12 bg-gradient-to-b from-neutral-900/0 via-neutral-400 to-neutral-900/0"
          />
        </motion.div>
      )}
    </section>
  );
}
