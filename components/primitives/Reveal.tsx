"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  delay?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  as?: "div" | "span" | "p" | "h1" | "h2" | "h3" | "li" | "section";
  className?: string;
  margin?: string;
};

export function Reveal({
  children,
  delay = 0,
  as: Tag = "div",
  className = "",
  margin = "-12% 0px",
}: Props) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      node.setAttribute("data-reveal", "in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).setAttribute("data-reveal", "in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: margin, threshold: 0.05 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [margin]);

  const TagAny = Tag as React.ElementType;
  const delayAttr = delay ? { "data-reveal-delay": String(delay) } : {};
  return (
    <TagAny
      ref={ref}
      className={className}
      data-reveal="out"
      {...delayAttr}
    >
      {children}
    </TagAny>
  );
}
