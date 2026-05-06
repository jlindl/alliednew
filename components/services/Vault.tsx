"use client";

import { useMemo, useState } from "react";
import {
  filterServices,
  countByCategory,
  type ServiceCategory,
} from "../../lib/services";
import { Eyebrow } from "../primitives/Eyebrow";
import { Reveal } from "../primitives/Reveal";
import { FilterBar } from "./FilterBar";
import { ServiceCard } from "./ServiceCard";

type Segment = "all" | "sme" | "corporate";

export function Vault() {
  const [category, setCategory] = useState<ServiceCategory>("commercial");
  const [segment, setSegment] = useState<Segment>("all");
  const [query, setQuery] = useState("");

  const visible = useMemo(
    () => filterServices({ category, segment, query }),
    [category, segment, query],
  );
  const totalForCategory = useMemo(() => countByCategory(category), [category]);

  return (
    <>
      <FilterBar
        category={category}
        onCategoryChange={(c) => {
          setCategory(c);
          setSegment("all");
          setQuery("");
        }}
        segment={segment}
        onSegmentChange={setSegment}
        query={query}
        onQueryChange={setQuery}
        visibleCount={visible.length}
        totalCount={totalForCategory}
      />

      <section
        id="vault"
        aria-label="Service archive"
        className="bg-paper py-20 md:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mb-14 md:mb-20">
            <div className="md:col-span-7">
              <Reveal>
                <Eyebrow>The Archive</Eyebrow>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="font-display font-light mt-8 text-[clamp(2.25rem,4.5vw,4.4rem)] leading-[1.04] tracking-[-0.02em] text-ink">
                  Pick the cover. We&rsquo;ll handle the rest.
                </h2>
              </Reveal>
            </div>
            <div className="md:col-span-5 self-end">
              <Reveal delay={2}>
                <p className="text-mute text-[18px] md:text-[20px] leading-[1.55] max-w-[480px]">
                  Each service is written by a named broker. No call centres,
                  no scripts — just a clear placement and a direct line.
                </p>
              </Reveal>
            </div>
          </div>

          {visible.length === 0 ? (
            <EmptyState query={query} />
          ) : (
            <div
              className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6"
              style={{ gridAutoFlow: "dense" }}
            >
              {visible.map((s, i) => (
                <ServiceCard key={s.slug} service={s} delayMs={i * 35} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function EmptyState({ query }: { query: string }) {
  return (
    <div className="border border-hairline bg-paper-pure px-8 py-20 md:py-28 flex flex-col items-center text-center max-w-[640px] mx-auto">
      <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-gold-deep">
        No matches
      </div>
      <h3 className="font-display font-light mt-6 text-[clamp(1.75rem,3vw,2.6rem)] leading-[1.05] tracking-[-0.01em] text-ink">
        Nothing in the archive — yet.
      </h3>
      <p className="mt-5 text-mute text-[16px] leading-[1.6] max-w-[420px]">
        {query
          ? `We couldn't find a match for "${query}". Allied writes bespoke cover — if it isn't here, ask us anyway.`
          : "Allied writes bespoke cover. If it isn't listed, ask us anyway."}
      </p>
      <a
        href="#contact"
        className="btn-gold-shimmer mt-9 inline-flex items-center justify-center px-7 py-3.5 rounded-full text-[14px] tracking-[0.02em] font-medium"
      >
        <span className="relative z-10 flex items-center gap-2">
          Tell us what you need <span aria-hidden="true">→</span>
        </span>
      </a>
    </div>
  );
}
