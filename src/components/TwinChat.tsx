"use client";

import { motion } from "framer-motion";
import Chat from "./Chat";

export default function TwinChat({ model }: { model: string }) {
  return (
    <section id="twin" className="relative py-28 md:py-36 border-t border-line bg-ink-2/40">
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
            05 · Digital Twin
          </span>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-5"
          >
            <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight leading-tight mb-6">
              Skip the form. <span className="text-muted">Just ask.</span>
            </h2>
            <p className="text-muted leading-relaxed text-base md:text-lg mb-6">
              I built an AI version of myself, working from my actual career
              background — the roles, the projects, the metrics. Ask it about
              my experience at Celonis, the KNN thesis, or what tools I reach
              for on a data pipeline. It answers as me, in real time.
            </p>
            <p className="text-sm text-muted leading-relaxed mb-6">
              It&apos;s an AI, so it can get things wrong. Messages go to OpenRouter and
              the provider of the model: please don&apos;t send anything private.
            </p>
            <p className="text-xs font-mono text-muted uppercase tracking-wider break-words">
              Powered by {model}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-7"
          >
            <Chat />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
