"use client";

import { useEffect, useRef } from "react";

type Props = {
  to: number;
  durationMs?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
};

const fmt = (v: number, decimals: number, prefix: string, suffix: string) =>
  `${prefix}${v.toFixed(decimals)}${suffix}`;

export function CountUp({
  to,
  durationMs = 1800,
  prefix = "",
  suffix = "",
  decimals = 0,
  className = "",
}: Props) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      node.textContent = fmt(to, decimals, prefix, suffix);
      return;
    }
    node.textContent = fmt(0, decimals, prefix, suffix);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          io.unobserve(e.target);
          const start = performance.now();
          const tick = (t: number) => {
            const p = Math.min(1, (t - start) / durationMs);
            const eased = 1 - Math.pow(1 - p, 3);
            node.textContent = fmt(to * eased, decimals, prefix, suffix);
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { rootMargin: "-15% 0px", threshold: 0.1 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [to, durationMs, prefix, suffix, decimals]);

  return (
    <span ref={ref} className={className}>
      {fmt(to, decimals, prefix, suffix)}
    </span>
  );
}
