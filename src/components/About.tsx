"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Compass, Fish } from "./decorations";

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className={className}>
      {children}
    </motion.div>
  );
}

const tags = [
  { label: "Web3 Builder", featured: true },
  { label: "DeFi", featured: false },
  { label: "Perp Trading", featured: false },
  { label: "Community", featured: false },
  { label: "Collabs Manager", featured: true },
  { label: "Content Creator", featured: false },
  { label: "Onchain", featured: true },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background accent blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[400px] bg-[radial-gradient(ellipse,rgba(56,189,248,0.05)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[300px] bg-[radial-gradient(ellipse,rgba(45,212,191,0.04)_0%,transparent_70%)] pointer-events-none" />

      {/* Decorative compass top-right */}
      <div className="hidden lg:block absolute top-32 right-12 opacity-40">
        <Compass size={140} />
      </div>

      {/* Decorative fish swimming through */}
      <Fish className="hidden md:block absolute top-[40%] left-[2%] opacity-25" size={32} />
      <Fish className="hidden md:block absolute top-[60%] right-[6%] opacity-20 -scale-x-100" size={28} />

      <div className="max-w-5xl mx-auto px-5 md:px-8 relative z-10">
        <FadeIn>
          <p className="font-mono text-[11px] text-accent uppercase tracking-[4px] mb-4">Captain&apos;s log</p>
          <h2 className="font-heading text-3xl md:text-5xl font-[800] tracking-tight leading-[1.05] mb-3 max-w-2xl">
            Five years deep, still surfacing new layers of the onchain ocean.
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-12 gap-10 md:gap-16 mt-12">
          <FadeIn delay={0.1} className="md:col-span-7">
            <div className="space-y-5 text-text-secondary text-[15px] md:text-base leading-[1.85] max-w-prose">
              <p>I dove into the decentralized world in <span className="text-accent font-semibold">2021</span> and never came up for air. What started as curiosity turned into a full commitment. Shipping products, growing communities, and writing about the things I surface along the way.</p>
              <p>Today I split my time between <span className="text-accent font-semibold">building onchain products</span>, managing collaborations at <a href="https://x.com/0xlunatics" target="_blank" rel="noopener noreferrer" className="font-semibold text-aqua hover:text-accent transition-colors">Lunatics</a>, captaining communities for DAOs and protocols, and trading perpetuals across multiple platforms. I believe Web3 is best understood by diving in, not just watching from shore.</p>
              <p>If it lives onchain, I&apos;m probably exploring it, breaking it, or writing a thread about it.</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.2} className="md:col-span-5 md:pt-2">
            <p className="font-mono text-[10px] text-text-tertiary uppercase tracking-[3px] mb-4">Currents I ride</p>
            <div className="flex flex-wrap gap-2">
              {tags.map((t, i) => (
                <motion.span
                  key={t.label}
                  initial={{ opacity: 0, y: 6 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.05, duration: 0.3 }}
                  className={`inline-flex items-center px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors duration-200 cursor-default ${
                    t.featured
                      ? "bg-accent/10 border border-accent/35 text-accent"
                      : "border border-surface-border text-text-secondary hover:text-text-primary hover:border-accent/25"
                  }`}
                >
                  {t.label}
                </motion.span>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-surface-border/60">
              <p className="font-mono text-[10px] text-text-tertiary uppercase tracking-[3px] mb-2">Coordinates</p>
              <p className="font-mono text-xs text-text-secondary leading-relaxed">
                lat: <span className="text-accent">37.7°N</span> &nbsp; lon: <span className="text-accent">122.4°W</span><br />
                depth: <span className="text-aqua">5y · 0m</span> from shore
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

