"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Custom cursor: a dim core dot with a trailing soft halo + click ripple.
 * Hidden on touch devices and respects prefers-reduced-motion.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const idRef = useRef(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isTouch = window.matchMedia("(hover: none)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || reduced) return;

    const enableCursor = requestAnimationFrame(() => {
      setEnabled(true);
      document.documentElement.classList.add("has-cursor");
    });

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let hx = mx;
    let hy = my;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      }
    };

    const tick = () => {
      // soft trailing halo follows with easing
      hx += (mx - hx) * 0.18;
      hy += (my - hy) * 0.18;
      if (haloRef.current) {
        haloRef.current.style.transform = `translate3d(${hx}px, ${hy}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(tick);
    };

    const onEnter = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t) return;
      const interactive =
        t.closest("a, button, [role=button], input, textarea, select, [data-cursor=hover]");
      if (interactive) document.documentElement.classList.add("cursor-hover");
    };
    const onLeave = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t) return;
      const interactive =
        t.closest("a, button, [role=button], input, textarea, select, [data-cursor=hover]");
      if (interactive) document.documentElement.classList.remove("cursor-hover");
    };

    const onDown = (e: MouseEvent) => {
      document.documentElement.classList.add("cursor-down");
      const id = ++idRef.current;
      setRipples((r) => [...r, { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setRipples((r) => r.filter((it) => it.id !== id));
      }, 700);
    };
    const onUp = () => document.documentElement.classList.remove("cursor-down");

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onEnter, true);
    window.addEventListener("mouseout", onLeave, true);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(enableCursor);
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onEnter, true);
      window.removeEventListener("mouseout", onLeave, true);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.classList.remove("has-cursor", "cursor-hover", "cursor-down");
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div ref={haloRef} aria-hidden className="cursor-halo" />
      <div ref={dotRef} aria-hidden className="cursor-dot" />
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden
          className="cursor-ripple"
          style={{ left: r.x, top: r.y }}
        />
      ))}
    </>
  );
}
