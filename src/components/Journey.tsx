"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Jellyfish, Kelp } from "./decorations";

const items = [
  { year: "2021", role: "First Dive Into Web3", org: "Started the descent into decentralized systems", link: "", highlight: true, badge: "Origin" },
  { year: "2024", role: "Inner Circle", org: "Aethereal", link: "https://x.com/aethereal_co", highlight: false, badge: "Past" },
  { year: "2024 / 2025", role: "Community Contributor", org: "Berachain · Succinct", link: "", highlight: false, badge: "Past" },
  { year: "2025", role: "Builder & Learning Web3 Dev", org: "Solidity · Move · Sui", link: "", highlight: true, badge: "Learning" },
  { year: "2026", role: "Co-Builder, Privacy DeFi", org: "Obscura Finance", link: "https://obscurafinance.xyz", highlight: true, badge: "Building" },
  { year: "2026", role: "Affiliate & Perp Trader", org: "Variational", link: "https://omni.variational.io/?ref=OMNISKYPOTS", highlight: false, badge: "Live" },
  { year: "2026", role: "Collabs Manager", org: "Lunatics", link: "https://x.com/0xlunatics", highlight: true, badge: "Active" },
  { year: "2026", role: "Community Manager & Moderator", org: "BanTol DAO", link: "https://x.com/bantoldao_", highlight: false, badge: "Active" },
];

/**
 * One zigzag step. On desktop:
 *   side === "right" → card sits in the right column, connector arcs from
 *     bottom-right of this card down to the start of the next card (left).
 *   side === "left"  → card sits in the left column, connector arcs from
 *     bottom-left down to the next card (right).
 *
 * On mobile: linear stack with a vertical glow rail on the left.
 */
function ZigzagStep({
  item,
  index,
  isLast,
}: {
  item: typeof items[0];
  index: number;
  isLast: boolean;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const side: "left" | "right" = index % 2 === 0 ? "right" : "left";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      <div className="grid md:grid-cols-2 md:gap-12 lg:gap-20">
        {/* Left column (desktop) */}
        <div className={`relative ${side === "left" ? "md:flex md:justify-end" : "hidden md:block"}`}>
          {side === "left" && <Card item={item} side="left" />}
        </div>

        {/* Right column (desktop) */}
        <div className={`relative ${side === "right" ? "" : "hidden md:block"}`}>
          {side === "right" && <Card item={item} side="right" />}
        </div>

        {/* Mobile rendering: single column, always shown for both sides */}
        <div className={`md:hidden`}>
          <Card item={item} side="left" mobile />
        </div>
      </div>

      {/* Zigzag connector: only desktop, only between steps */}
      {!isLast && (
        <ZigzagBridge fromSide={side} />
      )}
    </motion.div>
  );
}

function Card({
  item,
  side,
  mobile = false,
}: {
  item: typeof items[0];
  side: "left" | "right";
  mobile?: boolean;
}) {
  const align = side === "right" ? "md:text-right md:items-end" : "md:text-left md:items-start";
  const linkAlign = side === "right" ? "md:flex-row-reverse" : "";

  return (
    <div
      className={`relative w-full md:max-w-[420px] flex flex-col ${align} ${
        mobile ? "pl-7" : ""
      }`}
    >
      {/* Mobile dot + rail */}
      {mobile && (
        <span
          className={`absolute left-0 top-2 w-3 h-3 rounded-full border-2 border-bg ${
            item.highlight
              ? "bg-accent shadow-[0_0_14px_rgba(56,189,248,0.7)]"
              : "bg-aqua/70"
          }`}
        />
      )}

      <div
        className={`group glass glass-hover relative rounded-2xl px-5 py-4 ${
          item.highlight ? "" : "opacity-95"
        }`}
      >
        {/* Year ribbon */}
        <div className={`flex items-center gap-2 mb-2 ${side === "right" ? "md:justify-end" : ""}`}>
          <span className="font-mono text-[11px] text-accent tracking-[3px] uppercase">{item.year}</span>
          <span className="w-1 h-1 rounded-full bg-aqua/60" />
          <span className="font-mono text-[10px] text-aqua tracking-wider uppercase">{item.badge}</span>
        </div>

        <h3 className="font-heading font-bold text-[15px] md:text-base text-text-primary leading-snug">{item.role}</h3>

        {item.link ? (
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-sm text-text-secondary hover:text-accent transition-colors inline-flex items-center gap-1.5 mt-1 ${linkAlign}`}
          >
            {item.org}
            <span className="text-[10px] inline-block transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
          </a>
        ) : (
          <p className="text-sm text-text-secondary mt-1">{item.org}</p>
        )}

        {/* Bioluminescent corner dot */}
        <span
          className={`absolute ${
            side === "right" ? "left-3" : "right-3"
          } top-3 w-2 h-2 rounded-full ${
            item.highlight
              ? "bg-accent shadow-[0_0_10px_rgba(56,189,248,0.7)]"
              : "bg-aqua/60"
          }`}
        />
      </div>
    </div>
  );
}

/**
 * The arc connector between zigzag rows.
 * `fromSide` is the side of the card you're leaving FROM.
 * Connector exits the bottom of that card and enters the top of the next card on the opposite side.
 */
function ZigzagBridge({ fromSide }: { fromSide: "left" | "right" }) {
  // SVG canvas spans the full grid width; the curve goes from one half to the other.
  // We use a viewBox of 0..1000 wide × 0..120 tall.
  const path =
    fromSide === "right"
      ? // exit bottom-right column, sweep down-left, enter top-left column
        "M 760 0 C 760 60, 240 60, 240 120"
      : // exit bottom-left column, sweep down-right, enter top-right column
        "M 240 0 C 240 60, 760 60, 760 120";

  const id = `zz-${fromSide}`;

  return (
    <div className="hidden md:block relative h-[80px] -my-2">
      <svg
        aria-hidden
        viewBox="0 0 1000 120"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full overflow-visible"
      >
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0.5" />
          </linearGradient>
          <linearGradient id={`${id}-glow`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0" />
          </linearGradient>
          <marker
            id={`${id}-arrow`}
            viewBox="0 0 10 10"
            refX="6"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M0 0 L10 5 L0 10 Z" fill="#2DD4BF" />
          </marker>
        </defs>

        {/* glow underlayer */}
        <path
          d={path}
          stroke={`url(#${id}-glow)`}
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
          opacity="0.5"
        />
        {/* dashed core */}
        <path
          d={path}
          stroke={`url(#${id})`}
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="6 6"
          markerEnd={`url(#${id}-arrow)`}
        />
        {/* small bubbles riding the path */}
        <circle r="2.5" fill="#7DD3FC" opacity="0.85">
          <animateMotion dur="4.5s" repeatCount="indefinite" rotate="auto" path={path} />
        </circle>
        <circle r="1.6" fill="#2DD4BF" opacity="0.7">
          <animateMotion dur="4.5s" begin="-1.5s" repeatCount="indefinite" rotate="auto" path={path} />
        </circle>
        <circle r="1.2" fill="#7DD3FC" opacity="0.5">
          <animateMotion dur="4.5s" begin="-3s" repeatCount="indefinite" rotate="auto" path={path} />
        </circle>
      </svg>
    </div>
  );
}

export default function Journey() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <section id="journey" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background accent blobs */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[500px] bg-[radial-gradient(ellipse,rgba(56,189,248,0.05)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-[300px] h-[400px] bg-[radial-gradient(ellipse,rgba(45,212,191,0.04)_0%,transparent_70%)] pointer-events-none" />

      {/* Decorative kelp on the left edge */}
      <Kelp className="hidden md:block absolute left-2 top-32 w-12 h-64 opacity-40" variant="a" />
      <Kelp className="hidden md:block absolute left-8 top-96 w-10 h-56 opacity-30" variant="b" delay={1.2} />

      {/* Drifting jellyfish */}
      <Jellyfish className="hidden md:block absolute right-6 top-40 opacity-50" size={70} delay={0.3} duration={11} />
      <Jellyfish className="hidden md:block absolute right-24 top-[60%] opacity-40" size={54} delay={2.4} duration={13} />

      {/* Mobile spine: left rail */}
      <div className="md:hidden absolute left-[24px] top-[180px] bottom-12 w-px bg-gradient-to-b from-accent/60 via-aqua/40 to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto px-5 md:px-8 relative z-10">
        <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
          <p className="font-mono text-[11px] text-accent uppercase tracking-[4px] mb-4">Logbook</p>
          <h2 className="font-heading text-3xl md:text-5xl font-[800] tracking-tight leading-[1.05] mb-3 max-w-2xl">
            How I drifted from curious to committed.
          </h2>
          <p className="text-text-secondary text-sm md:text-base mb-12 max-w-md">
            A descent through the years. Every dot marks a deeper layer of the onchain ocean.
          </p>
        </motion.div>

        <div className="relative">
          {items.map((item, i) => (
            <ZigzagStep key={i} item={item} index={i} isLast={i === items.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
