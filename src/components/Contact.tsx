"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Anchor } from "./decorations";

const contacts = [
  { platform: "X / Twitter", handle: "@0xskypots", href: "https://x.com/0xskypots", icon: <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/> },
  { platform: "Telegram", handle: "@tauf_n", href: "https://t.me/tauf_n", icon: <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0h-.056zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.479.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/> },
  { platform: "Discord", handle: "taufn_1748", href: "#", icon: <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/> },
  { platform: "GitHub", handle: "taufnashrul04", href: "https://github.com/taufnashrul04", icon: <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/> },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[radial-gradient(ellipse,rgba(56,189,248,0.06)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[300px] bg-[radial-gradient(ellipse,rgba(45,212,191,0.05)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-5 md:px-8 relative z-10">
        {/* CTA Banner */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="relative glass rounded-2xl p-8 md:p-14 mb-10 overflow-hidden text-center"
        >
          {/* Top accent line */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />
          {/* Glow */}
          <div className="absolute -top-1/2 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[radial-gradient(ellipse,rgba(56,189,248,0.10)_0%,transparent_70%)] pointer-events-none" />

          {/* Anchor decoration */}
          <div className="absolute right-6 md:right-10 top-1/2 -translate-y-1/2 opacity-40 hidden sm:block">
            <Anchor size={140} />
          </div>
          <div className="absolute left-6 md:left-10 top-1/2 -translate-y-1/2 opacity-25 hidden md:block scale-x-[-1]">
            <Anchor size={100} />
          </div>

          <div className="relative z-[1]">
            <p className="font-mono text-[11px] text-accent uppercase tracking-[4px] mb-4">Surface</p>
            <h2 className="font-heading text-3xl md:text-5xl font-[800] tracking-tight leading-[1.05] mb-4">
              Drop me a signal.
            </h2>
            <p className="text-text-secondary text-sm md:text-base max-w-md mx-auto leading-relaxed">
              Open to collaborations, community partnerships, and interesting conversations about navigating decentralized waters.
            </p>
          </div>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {contacts.map((c, i) => (
            <motion.a
              key={c.platform}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              className="group glass glass-hover relative flex items-center gap-3 rounded-xl px-4 py-3.5 hover:-translate-y-0.5 transition-transform duration-200"
            >
              {/* Hover accent line */}
              <span className="absolute top-0 left-3 right-3 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 shrink-0 text-text-tertiary group-hover:text-accent transition-colors">{c.icon}</svg>
              <div className="text-left min-w-0">
                <p className="text-[10px] text-text-tertiary">{c.platform}</p>
                <p className="text-sm font-semibold font-heading truncate">{c.handle}</p>
              </div>
              <span className="ml-auto text-text-tertiary text-xs group-hover:text-accent group-hover:translate-x-0.5 transition-all">→</span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
