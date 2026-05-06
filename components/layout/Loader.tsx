"use client";

import { useEffect, useRef, useState } from "react";

export function Loader() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const seen = window.sessionStorage.getItem("allied:loaded") === "1";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduced) {
      node.style.display = "none";
      return;
    }
    document.body.style.overflow = "hidden";
    const t1 = window.setTimeout(() => setHidden(true), 1100);
    const t2 = window.setTimeout(() => {
      document.body.style.overflow = "";
      window.sessionStorage.setItem("allied:loaded", "1");
      if (node) node.style.display = "none";
    }, 1700);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={`fixed inset-0 z-[200] bg-ink flex items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <svg
        width="280"
        height="60"
        viewBox="0 0 280 60"
        fill="none"
        className="loader-wordmark"
      >
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily="var(--font-fraunces), serif"
          fontSize="34"
          letterSpacing="0.42em"
          fill="none"
          stroke="#C9A24B"
          strokeWidth="0.6"
        >
          ALLIED
        </text>
      </svg>
    </div>
  );
}
