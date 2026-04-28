"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef, useState } from "react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

const socials = [
  { label: "GitHub", href: "https://github.com/Timtammh" },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://formspree.io/f/xyklqnad", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("sent");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-32 px-8 border-t border-neutral-200">
      <motion.div
        ref={ref}
        variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        initial="hidden"
        animate={inView ? "show" : "hidden"}
        className="max-w-5xl mx-auto"
      >
        <motion.p variants={fadeUp} className="text-xs tracking-[0.3em] uppercase text-neutral-400 mb-12">
          Contact
        </motion.p>

        <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <motion.h2
              variants={fadeUp}
              className="text-3xl md:text-4xl font-light leading-snug text-neutral-900 mb-6"
            >
              Let&apos;s build something
              <br />
              worth remembering.
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-sm text-neutral-500 leading-relaxed font-light mb-10"
            >
              Open to freelance projects, full-time roles, and interesting
              conversations. Drop a message and I&apos;ll get back within 24 hours.
            </motion.p>
            <motion.div variants={fadeUp} className="flex gap-6">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs tracking-widest uppercase text-neutral-400 hover:text-neutral-900 transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </motion.div>
          </div>

          <motion.form
            variants={fadeUp}
            onSubmit={handleSubmit}
            className="flex flex-col gap-5"
          >
            {status === "sent" ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-12 text-center"
              >
                <p className="text-neutral-600 text-sm">Message sent! I&apos;ll get back to you within 24 hours.</p>
              </motion.div>
            ) : (
              <>
                <input
                  required
                  type="text"
                  placeholder="Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="bg-transparent border border-neutral-200 focus:border-neutral-500 outline-none px-4 py-3 text-sm text-neutral-900 placeholder-neutral-300 transition-colors"
                />
                <input
                  required
                  type="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="bg-transparent border border-neutral-200 focus:border-neutral-500 outline-none px-4 py-3 text-sm text-neutral-900 placeholder-neutral-300 transition-colors"
                />
                <textarea
                  required
                  rows={5}
                  placeholder="Message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="bg-transparent border border-neutral-200 focus:border-neutral-500 outline-none px-4 py-3 text-sm text-neutral-900 placeholder-neutral-300 transition-colors resize-none"
                />
                {status === "error" && (
                  <p className="text-xs text-red-400">
                    Something went wrong. Please email me directly at ttimo.tmh@gmail.com
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="self-start text-sm tracking-widest uppercase border border-neutral-300 text-neutral-600 hover:text-neutral-900 hover:border-neutral-700 px-6 py-3 transition-all duration-300 disabled:opacity-40"
                >
                  {status === "sending" ? "Sending..." : "Send Message"}
                </button>
              </>
            )}
          </motion.form>
        </div>
      </motion.div>
    </section>
  );
}
