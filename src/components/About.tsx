"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef } from "react";
import {
  SiFigma,
  SiBlender,
  SiSketchup,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiClaude,
  SiReact,
} from "react-icons/si";
import {
  TbBrandAdobePhotoshop,
  TbBrandAdobeIllustrator,
  TbBrandAdobeIndesign,
  TbBrandAdobeXd,
  TbBrandAdobe,
  TbBinaryTree2,
} from "react-icons/tb";

const skills = [
  { name: "HTML",        icon: SiHtml5,                color: "#E44D26" },
  { name: "CSS",         icon: SiCss,                  color: "#1572B6" },
  { name: "JavaScript",  icon: SiJavascript,           color: "#F7DF1E" },
  { name: "React",       icon: SiReact,                color: "#61DAFB" },
  { name: "DOM",         icon: TbBinaryTree2,          color: "#8A8A8A" },
  { name: "Figma",       icon: SiFigma,                color: "#F24E1E" },
  { name: "Adobe XD",    icon: TbBrandAdobeXd,         color: "#FF61F6" },
  { name: "Photoshop",   icon: TbBrandAdobePhotoshop,  color: "#31A8FF" },
  { name: "Illustrator", icon: TbBrandAdobeIllustrator,color: "#FF9A00" },
  { name: "InDesign",    icon: TbBrandAdobeIndesign,   color: "#FF3366" },
  { name: "Premiere",    icon: TbBrandAdobe,           color: "#9999FF" },
  { name: "SketchUp",    icon: SiSketchup,             color: "#005F9E" },
  { name: "Blender",     icon: SiBlender,              color: "#EA7600" },
  { name: "Claude",      icon: SiClaude,               color: "#D4A27F" },
];

const experience = [
  { period: "2022 – 2026", company: "Samson Label Industrial Limited", role: "Senior Designer & Website Developer" },
  { period: "2018 – 2021", company: "Vaste Studio Limited",            role: "Senior Designer & Website Developer" },
  { period: "2014 – 2018", company: "Hoi Tin Tong",                    role: "Senior Designer & Commerce Business Analyst" },
  { period: "2012 – 2014", company: "D.M.P",                           role: "Designer & UI/UX Designer" },
  { period: "2008 – 2012", company: "Job Of Design J.O.D",             role: "Exhibition Design & Graphic Designer" },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 px-8">
      <motion.div
        ref={ref}
        variants={stagger}
        initial="hidden"
        animate={inView ? "show" : "hidden"}
        className="max-w-5xl mx-auto"
      >
        <motion.p variants={fadeUp} className="text-xs tracking-[0.3em] uppercase text-neutral-400 mb-12">
          About
        </motion.p>

        {/* Bio + Skills */}
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 mb-24">
          <div>
            <motion.h2
              variants={fadeUp}
              className="text-3xl md:text-4xl font-light leading-snug text-neutral-900 mb-8"
            >
              Design with purpose,
              <br />
              built to last.
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-neutral-500 leading-relaxed font-light text-sm md:text-base mb-6"
            >
              Senior Graphic &amp; Web Designer with over 10 years of experience
              across Web Design, Graphic Design, Branding, and Packaging Design.
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="text-neutral-500 leading-relaxed font-light text-sm md:text-base mb-6"
            >
              From concept to execution, I connect visual storytelling and
              functional design — crafting identities and experiences that
              resonate. With extensive experience in print production and brand
              auditing, I ensure consistency and quality across both digital and
              physical mediums.
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="text-neutral-500 leading-relaxed font-light text-sm md:text-base"
            >
              Passionate about embracing new challenges, I am immediately
              available and eager to bring creativity and technical proficiency
              to your team.
            </motion.p>
          </div>

          <motion.div variants={fadeUp}>
            <p className="text-xs tracking-[0.25em] uppercase text-neutral-400 mb-6">
              Skills &amp; Tools
            </p>
            <div className="grid grid-cols-2 gap-3">
              {skills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex items-center gap-3 text-sm text-neutral-500 hover:text-neutral-800 transition-colors group"
                >
                  <skill.icon size={16} style={{ color: skill.color, flexShrink: 0 }} />
                  {skill.name}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Experience */}
        <motion.div variants={fadeUp}>
          <p className="text-xs tracking-[0.25em] uppercase text-neutral-400 mb-8">
            Experience
          </p>
          <div className="space-y-0">
            {experience.map((job) => (
              <motion.div
                key={job.company}
                variants={fadeUp}
                className="flex flex-col md:flex-row md:items-start gap-1 md:gap-12 py-5 border-t border-neutral-200"
              >
                <span className="text-xs text-neutral-400 font-mono md:min-w-[110px] pt-0.5 shrink-0">
                  {job.period}
                </span>
                <div>
                  <p className="text-sm text-neutral-700 mb-0.5">{job.company}</p>
                  <p className="text-xs text-neutral-400 font-light">{job.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
