"use client";

import { useEffect, useRef } from "react";

type Props = {
  text: string;
  active: boolean;
  speedMs?: number;
  startDelayMs?: number;
  className?: string;
  caret?: boolean;
  as?: "span" | "p" | "h2" | "h3" | "h4" | "div";
};

export function Typewriter({
  text,
  active,
  speedMs = 26,
  startDelayMs = 80,
  className = "",
  caret = true,
  as: Tag = "span",
}: Props) {
  const textRef = useRef<HTMLSpanElement | null>(null);
  const caretRef = useRef<HTMLSpanElement | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!active) return;
    if (startedRef.current) return;
    const textNode = textRef.current;
    if (!textNode) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      startedRef.current = true;
      textNode.textContent = text;
      if (caretRef.current) caretRef.current.style.display = "none";
      return;
    }

    startedRef.current = true;
    textNode.textContent = "";

    const startAt = performance.now() + startDelayMs;
    let cancelled = false;

    const tick = (t: number) => {
      if (cancelled) return;
      const elapsed = Math.max(0, t - startAt);
      const c = Math.min(text.length, Math.floor(elapsed / speedMs));
      textNode.textContent = text.slice(0, c);
      if (c < text.length) {
        requestAnimationFrame(tick);
      } else if (caretRef.current) {
        const node = caretRef.current;
        window.setTimeout(() => {
          node.style.animation = "none";
          node.style.opacity = "0";
        }, 450);
      }
    };
    requestAnimationFrame(tick);

    return () => {
      cancelled = true;
    };
  }, [active, text, speedMs, startDelayMs]);

  const TagAny = Tag as React.ElementType;

  return (
    <TagAny className={className}>
      <span className="sr-only">{text}</span>
      <span ref={textRef} aria-hidden="true" />
      {caret && <span ref={caretRef} aria-hidden="true" className="typewriter-caret" />}
    </TagAny>
  );
}
