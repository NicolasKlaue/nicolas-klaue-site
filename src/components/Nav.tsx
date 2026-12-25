"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/data";

const allLinks = [
  { href: "#about", label: "About" },
  { href: "#journey", label: "Journey" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#twin", label: "Chat" },
  { href: "#contact", label: "Contact" },
];

export default function Nav({ chat }: { chat: boolean }) {
  const links = allLinks.filter((l) => chat || l.href !== "#twin");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-ink/85 backdrop-blur-md border-b border-line" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-6xl px-6 md:px-10 h-16 flex items-center justify-between">
        <a
          href="#top"
          className="font-display text-sm tracking-[0.2em] uppercase text-paper hover:text-accent transition-colors"
        >
          N. Klaue
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-muted hover:text-paper transition-colors font-mono"
              >
                <span className="text-accent">/</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={profile.resumeFile}
          download
          className="hidden md:inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-mono uppercase tracking-wider text-paper hover:border-accent hover:text-accent transition-colors"
        >
          Résumé ↓
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden -mr-3 p-3 text-paper text-sm font-mono"
          aria-expanded={open}
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-line bg-ink/95 backdrop-blur-md">
          <ul className="flex flex-col px-6 py-4 gap-4">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-sm text-muted hover:text-paper transition-colors font-mono"
                >
                  <span className="text-accent">/</span>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={profile.resumeFile}
                download
                className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-mono uppercase tracking-wider text-paper"
              >
                Résumé ↓
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
