"use client";

import { motion } from "framer-motion";
import { projects, profile } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 md:py-36 border-t border-line">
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
            04 · Featured Work
          </span>
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl md:text-5xl font-medium tracking-tight max-w-xl"
          >
            Research and builds worth a second look.
          </motion.h2>

          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="shrink-0 inline-flex items-center gap-2 font-mono text-sm text-muted hover:text-accent transition-colors"
          >
            View code samples on GitHub ↗
          </motion.a>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative flex flex-col justify-between rounded-2xl border border-line bg-ink-2 p-8 min-h-[280px] overflow-hidden hover:border-accent/50 transition-colors"
            >
              <div
                className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/10 blur-2xl group-hover:bg-accent/20 transition-colors"
                aria-hidden
              />
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-accent-2 mb-4">
                  {p.subtitle}
                </p>
                <h3 className="font-display text-xl md:text-2xl text-paper mb-4 leading-snug">
                  {p.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{p.description}</p>
              </div>
              <p className="mt-8 font-display text-2xl text-accent">{p.metric}</p>
            </motion.div>
          ))}
        </div>

        <motion.a
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="group relative flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between rounded-2xl border border-dashed border-line p-8 hover:border-accent hover:bg-ink-2 transition-all"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted mb-2">
              Full Portfolio
            </p>
            <p className="font-display text-xl md:text-2xl text-paper">
              More case studies landing soon — full write-ups in progress.
            </p>
          </div>
          <span className="font-mono text-sm text-accent break-all group-hover:translate-x-1 transition-transform">
            github.com/NicolasKlaue ↗
          </span>
        </motion.a>
      </div>
    </section>
  );
}
