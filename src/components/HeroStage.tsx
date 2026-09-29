"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";

/**
 * Hero wrapper. On desktop it sets CSS variables that make a soft purple spotlight
 * and the photo frame follow the mouse. Disabled on touch devices and when the
 * visitor prefers reduced motion.
 */
export default function HeroStage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  const enabled = (): boolean =>
    window.matchMedia("(hover: hover)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const onMove = (e: MouseEvent<HTMLElement>): void => {
    const el = ref.current;
    if (!el || !enabled()) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    el.style.setProperty("--ry", `${(x / r.width - 0.5) * 8}deg`);
    el.style.setProperty("--rx", `${-(y / r.height - 0.5) * 8}deg`);
  };

  const onLeave = (): void => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <section ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className="hero-stage border-b border-gray-200">
      {children}
    </section>
  );
}
