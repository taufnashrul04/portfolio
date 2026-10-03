"use client";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "#hero", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#journey", label: "Journey" },
  { href: "#projects", label: "Projects" },
  { href: "#stats", label: "Stats" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#hero");

  const updateActive = useCallback(() => {
    const sections = links.map((l) => document.querySelector(l.href)).filter(Boolean) as HTMLElement[];
    const scrollY = window.scrollY + 120;
    for (let i = sections.length - 1; i >= 0; i--) {
      if (sections[i].offsetTop <= scrollY) {
        setActive(links[i].href);
        return;
      }
    }
    setActive("#hero");
  }, []);

  useEffect(() => {
    const handler = () => {
      setScrolled(window.scrollY > 50);
      updateActive();
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [updateActive]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleClick = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleMenu = () => {
    setOpen((isOpen) => !isOpen);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-5 py-2 rounded-full border transition-all duration-300 ${
          scrolled
            ? "bg-bg/85 border-accent/20 shadow-[0_8px_32px_rgba(4,17,31,0.6),0_0_24px_rgba(56,189,248,0.08)] backdrop-blur-xl"
            : "bg-bg/50 border-surface-border/40 backdrop-blur-xl"
        }`}
      >
        <button onClick={() => handleClick("#hero")} className="font-heading font-bold mr-3 text-sm tracking-tight bg-gradient-to-r from-accent to-aqua bg-clip-text text-transparent" aria-label="Back to top">skypots.</button>
        <div className="hidden md:flex gap-0.5">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => handleClick(l.href)}
              className={`relative text-[13px] font-medium px-3 py-1.5 rounded-full transition-all duration-200 ${
                active === l.href
                  ? "bg-accent/10 text-accent"
                  : "text-text-secondary hover:text-text-primary"
              }`}
            >
              {l.label}
              {active === l.href && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent shadow-[0_0_8px_rgba(56,189,248,0.7)]"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
        <button onClick={toggleMenu} className="md:hidden flex flex-col gap-[5px] p-2" aria-label="Menu">
          <span className={`w-[20px] h-[1.5px] bg-text-primary rounded transition-all duration-300 ${open ? "rotate-45 translate-y-[6.5px]" : ""}`} />
          <span className={`w-[20px] h-[1.5px] bg-text-primary rounded transition-all duration-300 ${open ? "opacity-0" : ""}`} />
          <span className={`w-[20px] h-[1.5px] bg-text-primary rounded transition-all duration-300 ${open ? "-rotate-45 -translate-y-[6.5px]" : ""}`} />
        </button>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-bg/96 backdrop-blur-xl flex flex-col items-center justify-center gap-5"
          >
            {links.map((l, i) => (
              <motion.button
                key={l.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.3 }}
                onClick={() => handleClick(l.href)}
                className={`text-xl font-heading font-semibold px-8 py-3 rounded-xl transition-all ${
                  active === l.href ? "text-accent" : "text-text-primary hover:text-accent"
                }`}
              >
                {l.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
