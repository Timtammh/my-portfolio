"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Footer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.footer
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 1 }}
      className="border-t border-neutral-200 px-8 py-8"
    >
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="text-xs text-neutral-400 tracking-widest uppercase">TH</span>
        <span className="text-xs text-neutral-400">
          © {new Date().getFullYear()} TimothyTAM. All rights reserved.
        </span>
        <span className="text-xs text-neutral-400">
          Built with Next.js &amp; Framer Motion
        </span>
      </div>
    </motion.footer>
  );
}
