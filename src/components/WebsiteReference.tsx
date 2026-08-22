"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const sites = [
  {
    name: "EV Project",
    url: "https://evproject-two.vercel.app",
    image: "/images/A.png",
  },
  {
    name: "Travel Website",
    url: "https://timtammh.github.io/assignment1-TAMMANHO11",
    image: "/images/B.png",
  },
  {
    name: "Samson Label Vietnam",
    url: "https://www.samsonlabelvietnam.com",
    image: "/images/C.png",
  },
  {
    name: "SMS Team International",
    url: "https://www.smsteamint.com",
    image: "/images/D.png",
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

export default function WebsiteReference() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="website-reference" className="pt-32 pb-16 px-8 border-t border-neutral-200">
      <motion.div
        ref={ref}
        variants={stagger}
        initial="hidden"
        animate={inView ? "show" : "hidden"}
        className="max-w-5xl mx-auto"
      >
        <motion.p variants={fadeUp} className="text-xs tracking-[0.3em] uppercase text-neutral-400 mb-12">
          Website Reference
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {sites.map((site) => {
            const hostname = new URL(site.url).hostname.replace(/^www\./, "");
            return (
              <motion.div key={site.url} variants={fadeUp} className="group">
                <a
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block aspect-video overflow-hidden border border-neutral-200 group-hover:border-neutral-300 transition-colors bg-neutral-50"
                >
                  <Image
                    src={site.image}
                    alt={`${site.name} website preview`}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </a>
                <a
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex items-center justify-between text-sm text-neutral-500 hover:text-neutral-900 transition-colors"
                >
                  <span className="font-light">{site.name}</span>
                  <span className="text-neutral-400 group-hover:translate-x-0.5 transition-transform">
                    ↗
                  </span>
                </a>
                <p className="text-xs text-neutral-400 font-mono mt-0.5">{hostname}</p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
