"use client";

import { useEffect, useRef } from "react";

type Props = {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  accentWord?: string;
  accentClass?: string;
  startDelay?: number;
  trigger?: "mount" | "view";
  staggerMs?: number;
};

export function SplitText({
  text,
  className = "",
  as: Tag = "h1",
  accentWord,
  accentClass = "",
  startDelay = 80,
  trigger = "mount",
  staggerMs = 70,
}: Props) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      node.setAttribute("data-split", "in");
      return;
    }
    if (trigger === "mount") {
      const t = window.setTimeout(
        () => node.setAttribute("data-split", "in"),
        startDelay,
      );
      return () => window.clearTimeout(t);
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).setAttribute("data-split", "in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "-10% 0px" },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [startDelay, trigger]);

  const words = text.split(" ");
  const TagAny = Tag as React.ElementType;

  return (
    <TagAny
      ref={ref}
      className={className}
      data-split="out"
      aria-label={text}
    >
      {words.map((w, i) => {
        const isAccent =
          accentWord && w.replace(/[^A-Za-z]/g, "") === accentWord;
        return (
          <span key={`${w}-${i}`} className="split-word" aria-hidden="true">
            <span
              style={{ transitionDelay: `${i * staggerMs}ms` }}
              className={isAccent ? `gold-sweep ${accentClass}` : undefined}
            >
              {w}
            </span>
          </span>
        );
      })}
    </TagAny>
  );
}
