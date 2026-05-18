"use client";
import { WaveSilhouette, Coral } from "./decorations";

export default function Footer() {
  return (
    <footer className="relative pt-24 pb-12 overflow-hidden border-t border-surface-border/40">
      {/* Wave silhouette tucked at the top */}
      <div className="absolute top-0 left-0 right-0 -translate-y-1/2 pointer-events-none">
        <WaveSilhouette className="h-12 opacity-40" />
      </div>

      {/* Coral cluster at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none opacity-50">
        <Coral className="absolute bottom-0 left-0 w-1/2 h-20" />
        <Coral className="absolute bottom-0 right-0 w-1/2 h-20 scale-x-[-1]" />
      </div>

      {/* Top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-[radial-gradient(ellipse,rgba(56,189,248,0.06),transparent_70%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-5 md:px-8 relative z-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-8">
          <div className="text-center sm:text-left">
            <p className="font-heading font-bold text-lg mb-1">
              <span className="text-gradient-cyan">skypots</span>
            </p>
            <p className="text-text-tertiary text-xs font-mono">
              Crafted from the deep · 2026
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a href="#hero" className="text-text-tertiary text-xs hover:text-accent transition-colors font-mono">
              Home
            </a>
            <a href="#projects" className="text-text-tertiary text-xs hover:text-accent transition-colors font-mono">
              Projects
            </a>
            <a href="#contact" className="text-text-tertiary text-xs hover:text-accent transition-colors font-mono">
              Contact
            </a>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-text-tertiary text-xs hover:text-accent transition-colors inline-flex items-center gap-1.5 font-mono"
            >
              Surface ↑
            </button>
          </div>
        </div>

        <div className="border-t border-surface-border/40 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-text-tertiary text-[11px] font-mono inline-flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-accent animate-pulse" />
            Built with Next.js · Tailwind · Framer Motion
          </p>
          <p className="text-text-tertiary text-[11px] font-mono opacity-60">
            ⌬ Onchain since 2021
          </p>
        </div>
      </div>
    </footer>
  );
}
