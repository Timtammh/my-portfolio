"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef } from "react";

const projects = [
  {
    number: "01",
    title: "René Furterer Packaging Design",
    description:
      "Full packaging design suite for the René Furterer haircare range — combining premium aesthetics with clear product hierarchy across the entire product line.",
    tags: ["Packaging", "Branding", "Print"],
    href: "#",
  },
  {
    number: "02",
    title: "Klorane Campaign Design",
    description:
      "Art direction and campaign visual design for Klorane's seasonal launch — from key visuals to in-store and digital collateral.",
    tags: ["Campaign", "Art Direction", "Graphic Design"],
    href: "#",
  },
  {
    number: "03",
    title: "Exhibition Booth Design (3D)",
    description:
      "Concept and 3D visualisation of exhibition booth environments, integrating spatial design with brand identity for trade show presentations.",
    tags: ["3D", "SketchUp", "Blender", "Exhibition"],
    href: "#",
  },
  {
    number: "04",
    title: "Hoi Tin Tong Branding",
    description:
      "Comprehensive brand refresh for Hoi Tin Tong — covering logo system, brand guidelines, packaging, and retail touchpoints.",
    tags: ["Branding", "Identity", "Packaging"],
    href: "#",
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="pt-32 pb-16 px-8 border-t border-neutral-200">
      <motion.div
        ref={ref}
        initial="hidden"
        animate={inView ? "show" : "hidden"}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
        className="max-w-5xl mx-auto"
      >
        <motion.p variants={fadeUp} className="text-xs tracking-[0.3em] uppercase text-neutral-400 mb-12">
          WORK
        </motion.p>

        <div className="space-y-0">
          {projects.map((project) => (
            <motion.div
              key={project.number}
              variants={fadeUp}
              className="group flex flex-col md:flex-row md:items-start gap-4 md:gap-12 py-10 border-t border-neutral-200 hover:border-neutral-300 transition-all duration-300"
            >
              <span className="text-xs text-neutral-300 font-mono pt-1 min-w-[28px]">
                {project.number}
              </span>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="text-xl font-light text-neutral-700 group-hover:text-neutral-900 transition-colors">
                    {project.title}
                  </h3>
                </div>
                <p className="text-sm text-neutral-500 leading-relaxed max-w-lg font-light">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 md:min-w-[200px] md:justify-end">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-neutral-400 border border-neutral-200 px-2.5 py-1 rounded-sm group-hover:border-neutral-300 group-hover:text-neutral-500 transition-all"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
