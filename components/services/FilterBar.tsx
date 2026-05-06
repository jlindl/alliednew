"use client";

import { useEffect, useRef, useState } from "react";
import type { ServiceCategory } from "../../lib/services";

type Segment = "all" | "sme" | "corporate";

type Props = {
  category: ServiceCategory;
  onCategoryChange: (c: ServiceCategory) => void;
  segment: Segment;
  onSegmentChange: (s: Segment) => void;
  query: string;
  onQueryChange: (q: string) => void;
  visibleCount: number;
  totalCount: number;
};

const tabs: { id: ServiceCategory; label: string }[] = [
  { id: "commercial", label: "Commercial" },
  { id: "personal", label: "Personal" },
];

const chips: { id: Segment; label: string }[] = [
  { id: "all", label: "All" },
  { id: "sme", label: "SME" },
  { id: "corporate", label: "Corporate" },
];

export function FilterBar({
  category,
  onCategoryChange,
  segment,
  onSegmentChange,
  query,
  onQueryChange,
  visibleCount,
  totalCount,
}: Props) {
  const [pinned, setPinned] = useState(false);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node) return;
    const io = new IntersectionObserver(
      ([e]) => setPinned(!e.isIntersecting),
      { rootMargin: "-72px 0px 0px 0px", threshold: 1 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div ref={sentinelRef} aria-hidden="true" />
      <div
        className={`sticky top-[72px] z-40 transition-all duration-300 ease-allied ${
          pinned
            ? "bg-paper/85 backdrop-blur-xl shadow-[0_1px_0_var(--color-hairline),0_8px_24px_rgba(10,10,10,0.04)]"
            : "bg-paper border-b border-hairline"
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 py-5 flex flex-col md:flex-row md:items-center gap-5 md:gap-10">
          <div className="flex items-center gap-8">
            {tabs.map((t) => {
              const active = t.id === category;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onCategoryChange(t.id)}
                  className={`relative font-display text-[22px] md:text-[26px] tracking-[-0.01em] pb-1 transition-colors duration-300 ease-allied ${
                    active ? "text-ink" : "text-mute hover:text-ink/70"
                  }`}
                >
                  {t.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-px h-px bg-gold origin-left transition-transform duration-500 ease-allied ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {category === "commercial" ? (
            <div className="flex items-center gap-2 flex-wrap">
              {chips.map((c) => {
                const active = c.id === segment;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onSegmentChange(c.id)}
                    className={`font-mono text-[10.5px] tracking-[0.18em] uppercase rounded-full px-4 h-8 border transition-all duration-200 ${
                      active
                        ? "bg-ink text-paper border-ink"
                        : "border-hairline text-mute hover:text-ink hover:border-ink/40"
                    }`}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>
          ) : null}

          <div className="md:ml-auto flex items-center gap-5 flex-1 md:flex-initial">
            <label className="relative flex-1 md:flex-initial md:w-[260px]">
              <span className="sr-only">Search services</span>
              <input
                type="search"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder={`Search ${totalCount} ${category} services…`}
                className="w-full bg-transparent border-b border-hairline focus:border-gold py-2 outline-none transition-colors text-[14px] text-ink placeholder:text-mute/55 font-sans"
              />
            </label>
            <div className="font-mono text-[10.5px] tracking-[0.18em] uppercase text-mute whitespace-nowrap tabular-nums">
              {String(visibleCount).padStart(2, "0")}{" "}
              <span className="text-mute/55">of {String(totalCount).padStart(2, "0")} visible</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
