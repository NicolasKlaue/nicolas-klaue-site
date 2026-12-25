"use client";

import { motion } from "framer-motion";
import { profile } from "@/lib/data";

export default function Contact({ number }: { number: string }) {
  return (
    <section id="contact" className="relative py-28 md:py-40 border-t border-line overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_100%,rgba(255,92,43,0.12),transparent)]" />
      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="h-px w-10 bg-accent" />
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            {number} · Contact
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-4xl md:text-7xl font-medium tracking-tight leading-[1.02] max-w-3xl mb-10"
        >
          Let&apos;s turn your data into a system worth trusting.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap items-center gap-4 mb-16"
        >
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-4 text-base font-medium text-ink hover:bg-paper transition-colors"
          >
            {profile.email}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line px-7 py-4 text-base font-medium text-paper hover:border-accent-2 hover:text-accent-2 transition-colors"
          >
            LinkedIn ↗
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line px-7 py-4 text-base font-medium text-paper hover:border-accent hover:text-accent transition-colors"
          >
            GitHub ↗
          </a>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-8 pt-10 border-t border-line font-mono text-sm">
          <div>
            <p className="text-muted text-xs uppercase tracking-widest mb-2">Location</p>
            <p className="text-paper">{profile.location}</p>
          </div>
          <div>
            <p className="text-muted text-xs uppercase tracking-widest mb-2">Languages</p>
            <p className="text-paper">{profile.languages.join(" · ")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
