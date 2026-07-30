"use client";

import { motion } from "framer-motion";
import { education, certifications, profile } from "@/lib/data";

const stats = [
  { value: "4+", label: "Years of experience" },
  { value: "3", label: "Industries — banking, pharma, consulting" },
  { value: "9.8/10", label: "Thesis grade, Cum Laude" },
  { value: "15+", label: "Systems modernized at Cleeven" },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-36 border-t border-line">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-10"
        >
          <span className="h-px w-10 bg-accent" />
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            01 · About
          </span>
        </motion.div>

        <div className="grid md:grid-cols-12 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-7"
          >
            <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight leading-tight mb-6">
              Dual-honors engineer who builds the pipeline{" "}
              <span className="text-muted">and</span> reads the insight.
            </h2>
            <p className="text-muted leading-relaxed text-base md:text-lg mb-6">
              I hold two Bachelor&apos;s degrees — Computer Engineering and Business
              Analytics with a Data Science mention, Cum Laude — from Universidad
              Francisco de Vitoria. That combination shapes how I work: I&apos;m as
              comfortable engineering a scalable ETL pipeline as I am sitting with
              stakeholders to translate a dataset into a decision.
            </p>
            <p className="text-muted leading-relaxed text-base md:text-lg">
              Over the past four years I&apos;ve taken that approach from a banking
              trading floor to pharmaceutical packaging lines to enterprise process
              mining — always chasing the same outcome: messy operational data
              turned into reliable systems and clear, decision-ready insight.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              {profile.languages.map((lang) => (
                <span
                  key={lang}
                  className="rounded-full border border-line px-4 py-1.5 text-xs font-mono text-muted"
                >
                  {lang}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-5 flex flex-col gap-6"
          >
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-line bg-ink-2 p-5 hover:border-accent/50 transition-colors"
                >
                  <div className="font-display text-3xl text-accent mb-1">{s.value}</div>
                  <div className="text-xs text-muted leading-snug">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-line bg-ink-2 p-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-muted mb-4">
                Education
              </h3>
              <ul className="space-y-4 mb-6">
                {education.map((e) => (
                  <li key={e.degree}>
                    <p className="text-sm text-paper font-medium">{e.degree}</p>
                    <p className="text-xs text-muted mt-0.5">
                      {e.school} · {e.period}
                    </p>
                  </li>
                ))}
              </ul>
              <h3 className="font-mono text-xs uppercase tracking-widest text-muted mb-4">
                Certifications
              </h3>
              <ul className="space-y-2">
                {certifications.map((c) => (
                  <li key={c.name} className="text-sm text-paper">
                    {c.name}
                    <span className="text-muted"> — {c.year}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
