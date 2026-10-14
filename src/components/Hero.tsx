"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Jellyfish, Kelp, WaveDivider } from "./decorations";

const roles = ["Builder", "Collabs Manager", "Trader", "Community Lead"];

function Typewriter() {
  const [text, setText] = useState("");
  const [idx, setIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = roles[idx];
    const timer = setTimeout(() => {
      if (!deleting) {
        setText(word.slice(0, text.length + 1));
        if (text.length + 1 === word.length) setTimeout(() => setDeleting(true), 2000);
      } else {
        setText(word.slice(0, text.length - 1));
        if (text.length - 1 === 0) { setDeleting(false); setIdx((i) => (i + 1) % roles.length); }
      }
    }, deleting ? 40 : 80);
    return () => clearTimeout(timer);
  }, [text, deleting, idx]);

  return (
    <span className="inline-flex min-w-[18ch] items-center justify-center font-mono text-sm text-accent md:text-base">
      {text}<span className="ml-1 inline-block h-[1.1em] w-[2px] animate-pulse bg-accent align-text-bottom" />
    </span>
  );
}

/**
 * Bubbles + faint connecting filaments. Plankton drifting in deep water.
 * Bubbles slowly rise and wrap; nearby ones draw a soft cyan filament.
 */
function BubbleCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let raf: number;
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 28 : 55;
    let w = 0, h = 0;
    type B = { x: number; y: number; vx: number; vy: number; r: number; opacity: number; hue: number };
    let bubbles: B[] = [];

    function spawn(): B {
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.15,
        vy: -(Math.random() * 0.35 + 0.08), // always rising
        r: Math.random() * 2.4 + 0.4,
        opacity: Math.random() * 0.5 + 0.15,
        hue: Math.random() < 0.7 ? 195 : 175, // cyan or aqua
      };
    }

    function resize() {
      w = canvas!.width = canvas!.offsetWidth;
      h = canvas!.height = canvas!.offsetHeight;
      bubbles = Array.from({ length: count }, spawn);
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < bubbles.length; i++) {
        const b = bubbles[i];
        b.x += b.vx;
        b.y += b.vy;
        // slight horizontal sway
        b.vx += (Math.random() - 0.5) * 0.01;
        b.vx = Math.max(-0.3, Math.min(0.3, b.vx));

        // wrap
        if (b.y < -10) { b.y = h + 10; b.x = Math.random() * w; }
        if (b.x < -10) b.x = w + 10;
        if (b.x > w + 10) b.x = -10;

        // soft glow halo
        const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * 4);
        grad.addColorStop(0, `hsla(${b.hue}, 90%, 70%, ${b.opacity * 0.7})`);
        grad.addColorStop(1, `hsla(${b.hue}, 90%, 70%, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(b.x, b.y, b.r * 4, 0, Math.PI * 2); ctx.fill();

        // bubble core
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${b.hue}, 95%, 75%, ${b.opacity})`;
        ctx.fill();

        // filaments to nearby bubbles
        for (let j = i + 1; j < bubbles.length; j++) {
          const b2 = bubbles[j];
          const d = Math.hypot(b.x - b2.x, b.y - b2.y);
          if (d < 130) {
            ctx.beginPath();
            ctx.moveTo(b.x, b.y);
            ctx.lineTo(b2.x, b2.y);
            ctx.strokeStyle = `hsla(195, 90%, 65%, ${0.07 * (1 - d / 130)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    }

    resize(); draw();
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none opacity-70" />;
}

const socials = [
  { href: "https://x.com/0xskypots", label: "X", icon: <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/> },
  { href: "https://github.com/taufnashrul04", label: "GitHub", icon: <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/> },
  { href: "https://t.me/tauf_n", label: "Telegram", icon: <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0h-.056zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.479.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/> },
];

const currentSignals = [
  { label: "NeoFi Protocol", meta: "Live project", href: "https://neofi-shark.vercel.app/" },
  { label: "PerpTracker", meta: "Live tool", href: "https://perptracker.vercel.app/" },
  { label: "Variational", meta: "Affiliate", href: "https://omni.variational.io/?ref=OMNISKYPOTS" },
  { label: "Lunatics", meta: "Collabs manager", href: "https://x.com/0xlunatics" },
  { label: "BanTol DAO", meta: "Community manager", href: "https://x.com/bantoldao_" },
];

export default function Hero() {
  return (
    <section id="hero" className="relative flex min-h-[760px] items-center justify-center overflow-hidden px-0 py-28 text-center md:min-h-[820px] md:py-32">
      {/* Sun-shaft light from above. Drifting god rays */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-40 left-[15%] w-[140px] h-[120vh] bg-gradient-to-b from-cyan-200/20 via-cyan-300/5 to-transparent blur-2xl"
          style={{ animation: "shaft-drift 14s ease-in-out infinite" }}
        />
        <div
          className="absolute -top-40 left-[55%] w-[180px] h-[120vh] bg-gradient-to-b from-cyan-100/15 via-cyan-200/5 to-transparent blur-2xl"
          style={{ animation: "shaft-drift 18s ease-in-out infinite -3s" }}
        />
        <div
          className="absolute -top-40 left-[80%] w-[120px] h-[120vh] bg-gradient-to-b from-sky-200/15 via-sky-300/5 to-transparent blur-2xl"
          style={{ animation: "shaft-drift 16s ease-in-out infinite -7s" }}
        />
      </div>

      {/* Backdrop halos */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="hero-aura absolute top-1/3 left-1/2 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse,rgba(56,189,248,0.10)_0%,transparent_70%)]" />
        <div className="hero-orb absolute left-[20%] top-[28%] h-2 w-2 rounded-full bg-aqua/70 shadow-[0_0_18px_rgba(45,212,191,0.85)]" />
        <div className="hero-orb hero-orb-delayed absolute right-[18%] top-[58%] h-1.5 w-1.5 rounded-full bg-accent/80 shadow-[0_0_16px_rgba(56,189,248,0.85)]" />
        <div className="absolute bottom-0 left-0 right-0 h-[260px] bg-gradient-to-t from-bg via-bg/60 to-transparent" />
      </div>

      <BubbleCanvas />

      {/* Drifting jellyfish, quiet ambient life */}
      <Jellyfish className="hidden md:block absolute top-[18%] left-[8%] opacity-50 z-[2]" size={70} delay={0} duration={11} />
      <Jellyfish className="hidden md:block absolute top-[28%] right-[10%] opacity-40 z-[2]" size={56} delay={2.5} duration={13} />
      <Jellyfish className="hidden md:block absolute bottom-[26%] left-[14%] opacity-35 z-[2]" size={44} delay={1.2} duration={9} />

      {/* Kelp silhouettes anchoring the bottom corners */}
      <Kelp className="absolute bottom-0 left-2 w-10 md:w-14 h-48 md:h-72 opacity-50 z-[3]" variant="a" />
      <Kelp className="absolute bottom-0 left-12 w-8 md:w-12 h-40 md:h-60 opacity-35 z-[3]" variant="b" delay={0.8} />
      <Kelp className="absolute bottom-0 right-3 w-10 md:w-14 h-44 md:h-64 opacity-45 z-[3]" variant="c" delay={1.6} />
      <Kelp className="absolute bottom-0 right-14 w-8 md:w-10 h-36 md:h-52 opacity-30 z-[3]" variant="a" delay={2.4} />

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center gap-4 px-5 md:gap-5">
        {/* PFP with sonar ping rings */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative hero-avatar"
        >
          {/* sonar ping rings */}
          <div className="sonar absolute inset-0 rounded-full pointer-events-none" />
          <div className="absolute -inset-2 rounded-full bg-gradient-to-br from-accent via-aqua to-transparent opacity-30 blur-md" />
          <Image src="/assets/pfp.png" alt="skypots" width={150} height={150} priority
            className="relative rounded-full border-2 border-accent/50 w-[120px] h-[120px] md:w-[140px] md:h-[140px] object-cover shadow-[0_0_40px_rgba(56,189,248,0.25)]" />
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-5xl md:text-7xl font-heading font-[800] tracking-tight leading-none"
        >
          sky<span className="text-gradient-cyan">pots</span>
        </motion.h1>

        {/* mini coordinates / handle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="font-mono text-[10px] text-text-tertiary tracking-[3px] uppercase flex items-center gap-2"
        >
          <span className="w-1 h-1 rounded-full bg-accent animate-pulse" />
          0xskypots · onchain since 2021
          <span className="w-1 h-1 rounded-full bg-aqua animate-pulse" />
        </motion.div>

        {/* Typewriter role badge */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-bg/40 px-3.5 py-1.5 backdrop-blur-sm"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(56,189,248,0.9)]" />
          <span className="font-mono text-[9px] uppercase tracking-[2px] text-text-tertiary">Role</span>
          <Typewriter />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.5 }}
          className="text-text-secondary text-sm md:text-base max-w-md leading-relaxed"
        >
          Onchain since 2021. I ship products, grow communities, and create the right connections across the ecosystem.
        </motion.p>

        {/* Live project and collaboration ticker */}
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.45 }}
          className="current-signal mt-2 w-[min(100%,390px)] rounded-2xl border border-aqua/25 bg-aqua/5 px-4 py-3 text-left transition-all duration-200 hover:border-aqua/60 hover:bg-aqua/10 hover:shadow-[0_8px_24px_rgba(45,212,191,0.12)]"
        >
          <div className="mb-2 flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-aqua opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-aqua" />
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[2px] text-aqua">Current signals</span>
            <span className="ml-auto font-mono text-[8px] uppercase tracking-[1.5px] text-text-tertiary">live feed</span>
          </div>
          <div className="current-signal-viewport">
            <div className="signal-track">
              {[...currentSignals, ...currentSignals].map((signal, index) => (
                <a
                  key={`${signal.label}-${index}`}
                  href={signal.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-hidden={index >= currentSignals.length}
                  tabIndex={index >= currentSignals.length ? -1 : undefined}
                  className="signal-item"
                >
                  <span className="signal-item-dot" />
                  <span className="font-semibold text-text-primary">{signal.label}</span>
                  <span className="text-text-tertiary">{signal.meta}</span>
                  <span className="text-aqua">↗</span>
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Socials */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex gap-3 mt-1"
        >
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
              className="w-10 h-10 rounded-full bg-surface/70 backdrop-blur border border-surface-border flex items-center justify-center text-text-secondary hover:border-accent/60 hover:text-accent hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(56,189,248,0.25)] transition-all duration-200">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">{s.icon}</svg>
            </a>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.a href="#projects"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.65, duration: 0.5 }}
          className="cta-wave group mt-2 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-aqua px-7 py-3 font-heading text-sm font-semibold text-[#04111f] transition-all duration-200 hover:-translate-y-0.5 hover:from-accent-bright hover:to-aqua hover:shadow-[0_8px_30px_rgba(56,189,248,0.35)]"
        >
          Dive Into My Work <span aria-hidden className="transition-transform duration-200 group-hover:translate-y-0.5">↓</span>
        </motion.a>

        {/* Scroll indicator. Sinking pearl */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-5 h-8 rounded-full border border-accent/40 flex items-start justify-center p-1.5" style={{ animation: 'gentle-bounce 2s ease-in-out infinite' }}>
            <div className="w-1 h-1.5 rounded-full bg-accent shadow-[0_0_8px_rgba(56,189,248,0.6)]" />
          </div>
        </motion.div>
      </div>

      {/* Wave at bottom: soft transition into the next section */}
      <WaveDivider className="absolute bottom-0 left-0 w-full h-[80px] md:h-[120px] z-[5]" />
    </section>
  );
}
