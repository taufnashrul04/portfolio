"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const threads = [
  {
    type: "Thread",
    title: "The 2026 Alpha Watchlist · PerpDEX, Aggregators & Cross-chain",
    summary: "Hand-picked infrastructure plays for the next leg of DeFi. Variational, Nado, Cascade, Ostium, Pacifica, Extended, Jumper, Bungee. Where capital efficiency meets airdrop potential.",
    url: "https://x.com/0xskypots/status/2007796586978664836",
    accentColor: "from-accent/30 to-transparent",
    featured: true,
    date: "Jan 2026",
  },
  {
    type: "Article",
    title: "Raiku Pre-Confirmations Just Changed Solana Arbitrage Forever",
    summary: "Why Solana's raw speed never meant certainty, and how Raiku's blockspace booking with cryptographic pre-confirmations finally makes HFT-grade execution viable on Solana.",
    url: "https://x.com/0xskypots/status/2010775845523382669",
    accentColor: "from-aqua/25 to-transparent",
    featured: true,
    date: "Jan 2026",
  },
  {
    type: "Thread",
    title: "SP1 · The Cryptographic Trinity Reshaping Blockchain",
    summary: "How Succinct's SP1 zkVM tackles blockchain's holy trinity (speed, security, decentralization) through chip-level engineering, mathematical proofs, and decentralized networks.",
    url: "https://x.com/0xskypots/status/1933357970517340418",
    accentColor: "from-sky-400/25 to-transparent",
    featured: false,
    date: "Jun 2025",
  },
  {
    type: "Thread",
    title: "SP1 Hypercube · Real-Time Ethereum Proofs",
    summary: "Succinct's SP1 Hypercube proves 93% of Ethereum blocks in under 12 seconds. Not just faster, a paradigm shift toward live ZK verification.",
    url: "https://x.com/0xskypots/status/1929429825837830538",
    accentColor: "from-cyan-400/25 to-transparent",
    featured: false,
    date: "Jun 2025",
  },
  {
    type: "Thread",
    title: "Mapping the Succinct Galaxy · Stage 2.5 Decoded",
    summary: "Reading the breadcrumbs across Succinct Summer, asteroid art, and home prover narratives. What Stage 2.5 actually unlocks for retail provers.",
    url: "https://x.com/0xskypots/status/1933655197479502120",
    accentColor: "from-accent/25 to-transparent",
    featured: false,
    date: "Jun 2025",
  },
  {
    type: "Long Tweet",
    title: "Succinct Network Stage 2.5 Roadmap Decoded",
    summary: "Cross-referencing redacted blog sections with the $PROVE token paper. 'Prove at home and stake with the testnet' as the bridge between testnet contests and mainnet distribution.",
    url: "https://x.com/0xskypots/status/1927202786996850952",
    accentColor: "from-aqua/25 to-transparent",
    featured: false,
    date: "May 2025",
  },
];

const typeIcons: Record<string, React.ReactNode> = {
  Thread: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    </svg>
  ),
  Article: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="16" y1="13" x2="8" y2="13"/>
      <line x1="16" y1="17" x2="8" y2="17"/>
    </svg>
  ),
  "Long Tweet": (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/>
    </svg>
  ),
};

function FeaturedThread({ t, i }: { t: typeof threads[0]; i: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.a
      ref={ref}
      href={t.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: i * 0.08, duration: 0.5 }}
      className="group glass glass-hover spotlight relative rounded-2xl p-6 md:p-7 sm:col-span-3 lg:col-span-2 overflow-hidden"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
      }}
    >
      <div className={`absolute -top-px left-0 right-0 h-px bg-gradient-to-r ${t.accentColor} opacity-100`} />

      <div className="relative z-[1] flex flex-col h-full">
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <span className="inline-flex items-center gap-1.5 text-accent">
            {typeIcons[t.type]}
            <span className="font-mono text-[10px] uppercase tracking-widest">{t.type}</span>
          </span>
          <span className="w-1 h-1 rounded-full bg-text-tertiary" />
          <span className="font-mono text-[10px] text-text-tertiary uppercase tracking-widest">{t.date}</span>
          <span className="ml-auto inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-accent/10 border border-accent/30 rounded-full">
            <span className="w-1 h-1 rounded-full bg-accent animate-pulse" />
            <span className="font-mono text-[9px] text-accent uppercase tracking-[1.5px]">Featured</span>
          </span>
        </div>

        <h3 className="font-heading font-bold text-lg md:text-xl leading-snug mb-3 group-hover:text-accent transition-colors">
          {t.title}
        </h3>
        <p className="text-text-secondary text-sm leading-relaxed mb-4 line-clamp-3">
          {t.summary}
        </p>
        <span className="text-[12px] text-accent inline-flex items-center gap-1.5 mt-auto">
          Read on X
          <span className="group-hover:translate-x-0.5 transition-transform">→</span>
        </span>
      </div>
    </motion.a>
  );
}

function ThreadCard({ t, i }: { t: typeof threads[0]; i: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.a
      ref={ref}
      href={t.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: i * 0.05, duration: 0.4 }}
      className="group glass glass-hover relative rounded-xl overflow-hidden hover:-translate-y-0.5 transition-transform duration-200"
    >
      <div className={`absolute -top-px left-0 right-0 h-px bg-gradient-to-r ${t.accentColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

      <div className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-accent">{typeIcons[t.type]}</span>
          <span className="font-mono text-[10px] text-text-tertiary uppercase tracking-widest">{t.type}</span>
          <span className="ml-auto font-mono text-[9px] text-text-tertiary tracking-widest">{t.date}</span>
        </div>
        <h3 className="font-heading font-semibold text-sm leading-snug mb-2 group-hover:text-accent transition-colors duration-200">{t.title}</h3>
        <p className="text-text-secondary text-xs leading-relaxed line-clamp-2 mb-3">{t.summary}</p>
        <span className="text-[11px] text-text-tertiary group-hover:text-accent transition-colors inline-flex items-center gap-1">
          Read on X <span className="group-hover:translate-x-0.5 transition-transform">→</span>
        </span>
      </div>
    </motion.a>
  );
}

export default function Content() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const featured = threads.filter((t) => t.featured);
  const rest = threads.filter((t) => !t.featured);

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[radial-gradient(ellipse,rgba(56,189,248,0.05)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[400px] h-[300px] bg-[radial-gradient(ellipse,rgba(45,212,191,0.04)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-5 md:px-8 relative z-10">
        <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
          <p className="font-mono text-[11px] text-accent uppercase tracking-[4px] mb-4">Field notes</p>
          <h2 className="font-heading text-3xl md:text-5xl font-[800] tracking-tight leading-[1.05] mb-3 max-w-2xl">
            Things I&apos;ve been writing about lately.
          </h2>
          <p className="text-text-secondary text-sm md:text-base mb-12 max-w-lg">
            Deep-dives, alpha research, and lessons from the trenches. Surfaced on X.
          </p>
        </motion.div>

        {/* Mosaic: 2 featured big cards on top, 4 compact on bottom */}
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {featured.map((t, i) => <FeaturedThread key={i} t={t} i={i} />)}
          {rest.map((t, i) => <ThreadCard key={i} t={t} i={i} />)}
        </div>
      </div>
    </section>
  );
}
