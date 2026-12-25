import type { CSSProperties } from "react";
import { profile } from "@/lib/data";

export default function Hero({ chat }: { chat: boolean }) {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center overflow-hidden bg-grid"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(255,92,43,0.15),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_40%_at_100%_100%,rgba(110,231,255,0.08),transparent)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />

      <div className="relative mx-auto max-w-6xl w-full px-6 md:px-10 pt-32 pb-20">
        <p
          style={{ "--rise": "12px", animationDuration: "0.6s" } as CSSProperties}
          className="rise font-mono text-xs md:text-sm tracking-[0.3em] uppercase text-accent mb-6"
        >
          {profile.role} · {profile.location}
        </p>

        <h1
          style={{ "--rise": "16px", animationDuration: "0.7s", animationDelay: "0.1s" } as CSSProperties}
          className="rise font-display text-[13vw] leading-[0.95] md:text-[6.5rem] md:leading-[0.95] font-medium tracking-tight text-paper"
        >
          Nicolás
          <br />
          <span className="text-gradient">Klaue Ligués</span>
        </h1>

        <p
          style={{ "--rise": "16px", animationDuration: "0.7s", animationDelay: "0.25s" } as CSSProperties}
          className="rise mt-8 max-w-2xl text-base md:text-lg text-muted leading-relaxed"
        >
          {profile.summary}
        </p>

        <div
          style={{ "--rise": "16px", animationDuration: "0.7s", animationDelay: "0.4s" } as CSSProperties}
          className="rise mt-10 flex flex-wrap items-center gap-4"
        >
          {chat && (
            <a
              href="#twin"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-ink hover:bg-paper transition-colors"
            >
              Chat with my digital twin
            </a>
          )}
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium text-paper hover:border-accent hover:text-accent transition-colors"
          >
            Get in touch
          </a>
          <a
            href={profile.resumeFile}
            download
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium text-paper hover:border-accent hover:text-accent transition-colors"
          >
            Download résumé
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium text-paper hover:border-accent-2 hover:text-accent-2 transition-colors"
          >
            GitHub ↗
          </a>
        </div>

        <div
          style={{ "--rise": "0px", animationDuration: "1s", animationDelay: "0.7s" } as CSSProperties}
          className="rise mt-20 flex flex-wrap gap-x-10 gap-y-4 font-mono text-xs text-muted uppercase tracking-wider"
        >
          <span>4+ Years Experience</span>
          <span className="text-line">/</span>
          <span>Banking · Pharma · Consulting</span>
          <span className="text-line">/</span>
          <span>Data Engineering &amp; ML</span>
        </div>
      </div>

      <div
        style={{ "--rise": "0px", animationDuration: "1s", animationDelay: "1s" } as CSSProperties}
        aria-hidden
        className="rise absolute bottom-8 left-1/2 -translate-x-1/2 hidden [@media(min-width:48rem)_and_(min-height:50rem)]:flex flex-col items-center gap-2 text-muted"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="block h-10 w-px bg-gradient-to-b from-accent to-transparent" />
      </div>
    </section>
  );
}
