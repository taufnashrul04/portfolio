"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const heroStats = [
  { label: "Followers", value: "1.8", suffix: "K" },
  { label: "Impressions", value: "3.7", suffix: "M" },
  { label: "Engagements", value: "44.7", suffix: "K" },
];

const secondaryStats = [
  { label: "Engagement Rate", value: "1.2", suffix: "%" },
  { label: "Profile Visits", value: "14", suffix: "K" },
  { label: "Replies", value: "6", suffix: "K" },
  { label: "Likes", value: "11.5", suffix: "K" },
  { label: "Reposts", value: "347", suffix: "" },
  { label: "Bookmarks", value: "181", suffix: "" },
  { label: "Shares", value: "57", suffix: "" },
];

function CountUp({ target, suffix }: { target: string; suffix: string }) {
  const [display, setDisplay] = useState("0");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });

  useEffect(() => {
    if (!inView) return;
    const num = parseFloat(target);
    const isDecimal = target.includes(".");
    const duration = 1500;
    const start = performance.now();
    function tick(now: number) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = num * eased;
      setDisplay(isDecimal ? val.toFixed(1) : Math.floor(val).toLocaleString());
      if (p < 1) requestAnimationFrame(tick);
      else setDisplay(target);
    }
    requestAnimationFrame(tick);
  }, [inView, target]);

  return <span ref={ref}>{display}{suffix}</span>;
}

function HeroStat({ s, i }: { s: typeof heroStats[0]; i: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: i * 0.1, duration: 0.5 }}
      className="relative rounded-2xl px-6 py-7 md:px-8 md:py-9 border border-surface-border/70 bg-bg-elevated/50 hover:border-accent/30 transition-colors"
    >
      <p className="font-mono text-[10px] text-text-tertiary uppercase tracking-[3px] mb-3">{s.label}</p>
      <p className="text-4xl md:text-5xl font-heading font-[800] text-text-primary tracking-tight leading-none">
        <CountUp target={s.value} suffix={s.suffix} />
      </p>
      {/* Subtle bottom accent line */}
      <div className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
    </motion.div>
  );
}

function SecondaryStat({ s, i }: { s: typeof secondaryStats[0]; i: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay: i * 0.04, duration: 0.4 }}
      className="rounded-xl px-4 py-3.5 border border-surface-border/60 hover:border-accent/25 transition-colors"
    >
      <p className="font-mono text-[9px] text-text-tertiary uppercase tracking-[3px] mb-1.5">{s.label}</p>
      <p className="text-lg md:text-xl font-heading font-bold text-text-primary tabular-nums">
        <CountUp target={s.value} suffix={s.suffix} />
      </p>
    </motion.div>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <section id="stats" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-1/3 right-0 w-[500px] h-[400px] bg-[radial-gradient(ellipse,rgba(56,189,248,0.04)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[300px] bg-[radial-gradient(ellipse,rgba(45,212,191,0.03)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-5 md:px-8 relative z-10">
        <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }} className="mb-12">
          <p className="font-mono text-[11px] text-accent uppercase tracking-[4px] mb-4">Sonar readings</p>
          <div className="flex items-baseline gap-3 flex-wrap">
            <h2 className="font-heading text-3xl md:text-5xl font-[800] tracking-tight leading-[1.05]">
              Numbers from the surface.
            </h2>
            <span className="font-mono text-[10px] text-text-tertiary uppercase tracking-[3px] inline-flex items-center gap-1.5">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
              X analytics
            </span>
          </div>
        </motion.div>

        {/* Hero stats: 3 big cards */}
        <div className="grid grid-cols-3 gap-3 md:gap-4 mb-3">
          {heroStats.map((s, i) => <HeroStat key={s.label} s={s} i={i} />)}
        </div>

        {/* Secondary stats: smaller grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {secondaryStats.map((s, i) => <SecondaryStat key={s.label} s={s} i={i} />)}
        </div>
      </div>
    </section>
  );
}

