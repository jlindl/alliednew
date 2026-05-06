"use client";

import { Fragment, useEffect, useRef } from "react";

type Props = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  staggerMs?: number;
  margin?: string;
};

export function TextFall({
  text,
  as: Tag = "h2",
  className = "",
  staggerMs = 22,
  margin = "-12% 0px",
}: Props) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      node.setAttribute("data-fall", "in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).setAttribute("data-fall", "in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: margin, threshold: 0.05 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [margin]);

  const words = text.split(" ");
  let charCounter = 0;
  const TagAny = Tag as React.ElementType;

  return (
    <TagAny
      ref={ref}
      className={className}
      data-fall="out"
      aria-label={text}
    >
      {words.map((word, wi) => (
        <Fragment key={`${word}-${wi}`}>
          <span className="fall-word" aria-hidden="true">
            {[...word].map((char, ci) => {
              const idx = charCounter++;
              return (
                <span
                  key={ci}
                  className="fall-char"
                  style={{ transitionDelay: `${idx * staggerMs}ms` }}
                >
                  {char}
                </span>
              );
            })}
          </span>
          {wi < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </TagAny>
  );
}
