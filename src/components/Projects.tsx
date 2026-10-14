"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

type Project = {
  name: string;
  desc: string;
  tags: string[];
  link: string;
  image?: string;
  featured: boolean;
  role: string;
  visual?: "neofi" | "perptracker";
};

const projects: Project[] = [
  {
    name: "Obscura Finance",
    desc: "Privacy-first DeFi protocol on Sui featuring shielded swaps, private vaults, and permissionless liquidity pools. Co-built from the seabed up.",
    tags: ["Sui", "Move", "DeFi", "Privacy"],
    link: "https://obscurafinance.xyz",
    image: "/assets/obscura.png",
    featured: true,
    role: "Co-Builder",
  },
  {
    name: "NeoFi Protocol",
    desc: "Institutional derivatives on Rialo for perpetuals, FX, options, and real-world assets — powered by CBOE market data.",
    tags: ["Rialo", "Perps", "Options", "RWA"],
    link: "https://neofi-shark.vercel.app/",
    featured: true,
    role: "Live Product",
    visual: "neofi",
  },
  {
    name: "PerpTracker",
    desc: "A cross-DEX perpetual funding-rate arbitrage dashboard for delta-neutral opportunities and points calculations.",
    tags: ["Funding Rates", "Arbitrage", "Dashboard"],
    link: "https://perptracker.vercel.app/",
    featured: true,
    role: "Live Tool",
    visual: "perptracker",
  },
  {
    name: "Perpetual & Spot Trader",
    desc: "Active trader across decentralized perpetual exchanges and spot markets. Funding rate capture, momentum plays, and onchain execution edges.",
    tags: ["Perpetuals", "Spot", "Trading"],
    link: "",
    image: "/assets/trading.png",
    featured: false,
    role: "Active",
  },
  {
    name: "Variational Affiliate",
    desc: "Driving user acquisition for Variational Omni, a generalized derivatives protocol with RFQ-based bilateral trading and zero slippage on any asset.",
    tags: ["Affiliate", "Perps", "RFQ"],
    link: "https://omni.variational.io/?ref=OMNISKYPOTS",
    image: "/assets/variational.png",
    featured: false,
    role: "Partner",
  },
  {
    name: "Threads & Research",
    desc: "Long-form content covering protocol deep-dives, onchain alpha, and narrative analysis. Shared with thousands of readers on X.",
    tags: ["Writing", "Research", "X"],
    link: "https://x.com/0xskypots",
    image: "/assets/threads.png",
    featured: false,
    role: "Writer",
  },
];

function ProjectVisual({ project }: { project: Project }) {
  if (project.image) {
    return <Image src={project.image} alt={project.name} fill className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />;
  }

  const isNeoFi = project.visual === "neofi";
  return (
    <div className={`project-visual project-visual-${project.visual} absolute inset-0 overflow-hidden p-6 md:p-8`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(255,255,255,0.18),transparent_22%),radial-gradient(circle_at_82%_80%,rgba(56,189,248,0.22),transparent_35%)]" />
      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[9px] uppercase tracking-[2px] text-white/90">Live build</span>
          <span className="h-2 w-2 rounded-full bg-aqua shadow-[0_0_14px_rgba(45,212,191,1)]" />
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[3px] text-white/60">{isNeoFi ? "Rialo derivatives" : "Market intelligence"}</p>
          <p className="mt-2 font-heading text-3xl font-bold tracking-tight text-white md:text-4xl">{isNeoFi ? "NEOFI" : "PERP\nTRACKER"}</p>
        </div>
      </div>
      <div className="project-visual-grid absolute inset-0" />
    </div>
  );
}

function FeaturedCard({ p }: { p: Project }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group sm:col-span-2 glass glass-hover spotlight rounded-2xl overflow-hidden relative"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
      }}
    >
      {/* Featured ribbon */}
      <div className="absolute top-4 left-4 z-[3] flex items-center gap-2 bg-bg/70 backdrop-blur border border-accent/40 rounded-full px-3 py-1">
        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse shadow-[0_0_8px_rgba(56,189,248,0.7)]" />
        <span className="font-mono text-[9px] text-accent uppercase tracking-[2px]">Featured Catch</span>
      </div>

      <div className="grid md:grid-cols-2 relative z-[1]">
        {/* Image */}
        <div className="relative h-[220px] md:h-full overflow-hidden">
          <ProjectVisual project={p} />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-surface/90 hidden md:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent md:hidden" />
        </div>

        {/* Content */}
        <div className="p-7 md:p-8 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-3">
            <span className="font-mono text-[10px] text-aqua uppercase tracking-widest">{p.role}</span>
          </div>
          <h3 className="font-heading font-bold text-xl md:text-2xl mb-3 group-hover:text-accent transition-colors">{p.name}</h3>
          <p className="text-text-secondary text-sm leading-relaxed mb-5">{p.desc}</p>
          <div className="flex flex-wrap gap-2 mb-5">
            {p.tags.map((t) => (
              <span key={t} className="px-2.5 py-1 bg-accent/5 border border-accent/15 rounded-md text-[11px] text-accent-bright font-mono">
                {t}
              </span>
            ))}
          </div>
          {p.link && (
            <a href={p.link} target="_blank" rel="noopener noreferrer"
              className="text-sm font-semibold text-accent hover:gap-3 inline-flex items-center gap-1.5 transition-all duration-200 w-fit">
              Surface Project <span>→</span>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function Card({ p, i }: { p: Project; i: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group glass glass-hover spotlight rounded-2xl overflow-hidden hover:-translate-y-1 transition-transform duration-300 relative"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
      }}
    >
      {/* Role badge */}
      <div className="absolute top-3 right-3 z-[3] bg-bg/70 backdrop-blur border border-aqua/30 rounded-full px-2.5 py-0.5">
        <span className="font-mono text-[9px] text-aqua uppercase tracking-[1.5px]">{p.role}</span>
      </div>

      {/* Image */}
      <div className="relative h-[170px] overflow-hidden">
        <ProjectVisual project={p} />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-6 relative z-[1]">
        <h3 className="font-heading font-bold text-base mb-2 group-hover:text-accent transition-colors">{p.name}</h3>
        <p className="text-text-secondary text-sm leading-relaxed mb-4 line-clamp-2">{p.desc}</p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {p.tags.map((t) => (
            <span key={t} className="px-2 py-0.5 bg-accent/5 border border-accent/15 rounded text-[10px] text-accent-bright font-mono">
              {t}
            </span>
          ))}
        </div>
        {p.link ? (
          <a href={p.link} target="_blank" rel="noopener noreferrer"
            className="text-sm font-semibold text-accent inline-flex items-center gap-1.5 hover:gap-2.5 transition-all duration-200">
            Surface <span>→</span>
          </a>
        ) : (
          <span className="text-sm text-aqua font-mono inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-aqua animate-pulse" /> In the depths
          </span>
        )}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section-shell relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[400px] bg-[radial-gradient(ellipse,rgba(56,189,248,0.05)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute top-0 left-0 w-[400px] h-[300px] bg-[radial-gradient(ellipse,rgba(45,212,191,0.04)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-5 md:px-8 relative z-10">
        <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
          <p className="section-kicker">Surfaced</p>
          <h2 className="font-heading text-3xl md:text-5xl font-[800] tracking-tight leading-[1.05] mb-3 max-w-2xl">
            Builds, trades, and plays I&apos;ve hauled up from the deep.
          </h2>
          <p className="text-text-secondary text-sm md:text-base mb-12 max-w-md">
            Some are live, some still cooking under pressure.
          </p>
        </motion.div>
        <div className="grid sm:grid-cols-2 gap-5">
          {featured.map((p) => <FeaturedCard key={p.name} p={p} />)}
          {rest.map((p, i) => <Card key={p.name} p={p} i={i} />)}
        </div>
      </div>
    </section>
  );
}
