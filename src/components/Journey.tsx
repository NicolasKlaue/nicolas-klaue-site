"use client";

import { motion } from "framer-motion";
import { experience } from "@/lib/data";

export default function Journey() {
  return (
    <section id="journey" className="relative py-28 md:py-36 border-t border-line">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="h-px w-10 bg-accent" />
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            02 · Career Journey
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-3xl md:text-5xl font-medium tracking-tight mb-16 max-w-2xl"
        >
          From banking floors to pharma lines to enterprise consulting.
        </motion.h2>

        <div className="relative">
          <div className="absolute left-[7px] md:left-[9px] top-2 bottom-2 w-px bg-line" />

          <div className="flex flex-col gap-14">
            {experience.map((job, i) => (
              <motion.div
                key={job.company}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                className="relative pl-8 md:pl-10"
              >
                <span className="absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 border-accent bg-ink" />

                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 md:gap-4 mb-3">
                  <h3 className="font-display text-xl md:text-2xl text-paper">
                    {job.role}
                  </h3>
                  <span className="font-mono text-xs text-muted whitespace-nowrap">
                    {job.period}
                  </span>
                </div>

                <p className="text-sm text-accent-2 font-mono mb-4">
                  {job.company} · {job.location}
                </p>

                <ul className="space-y-2 mb-4 max-w-3xl">
                  {job.points.map((p) => (
                    <li key={p} className="text-muted text-sm md:text-base leading-relaxed flex gap-3">
                      <span className="text-accent mt-1.5 shrink-0">▸</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>

                {job.tools && (
                  <p className="font-mono text-xs text-muted/70">
                    Tools — {job.tools}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
