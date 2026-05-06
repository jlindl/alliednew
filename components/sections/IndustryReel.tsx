"use client";

import { useEffect, useRef, useState } from "react";
import { Eyebrow } from "../primitives/Eyebrow";
import { Reveal } from "../primitives/Reveal";
import { TextFall } from "../primitives/TextFall";
import { Typewriter } from "../primitives/Typewriter";

type Industry = {
  name: string;
  description: string;
  bg: string;
  accent: string;
  pattern: "grid" | "lines" | "rings" | "diag";
};

const industries: Industry[] = [
  {
    name: "Contractors & Tradesmen",
    description:
      "Cover and pragmatic risk management for builders, sub-contractors, and trade specialists.",
    bg: "linear-gradient(140deg,#1a1a1a 0%,#2a2520 55%,#3a2c18 100%)",
    accent: "#C9A24B",
    pattern: "lines",
  },
  {
    name: "Manufacturing & Wholesale",
    description:
      "Property, plant, stock, and product liability for industrial operations.",
    bg: "linear-gradient(160deg,#0f1316 0%,#1c252b 60%,#2c3a44 100%)",
    accent: "#C9A24B",
    pattern: "grid",
  },
  {
    name: "Commercial Motor",
    description:
      "Fleet, courtesy, and commercial vehicle programs across all weights.",
    bg: "linear-gradient(160deg,#100c08 0%,#221913 60%,#3a2a1a 100%)",
    accent: "#E8D9B0",
    pattern: "diag",
  },
  {
    name: "Professional Services",
    description:
      "Indemnity for architects, engineers, accountants, and consultancies.",
    bg: "linear-gradient(150deg,#161719 0%,#22252b 55%,#2f3540 100%)",
    accent: "#C9A24B",
    pattern: "rings",
  },
  {
    name: "Healthcare & Life Sciences",
    description:
      "Clinical liability, medical malpractice, and sector-specific risk.",
    bg: "linear-gradient(150deg,#0d1418 0%,#1a2730 55%,#2a3d49 100%)",
    accent: "#E8D9B0",
    pattern: "grid",
  },
  {
    name: "Technology & Media",
    description:
      "Cyber, IP, and professional indemnity for tech and creative firms.",
    bg: "linear-gradient(150deg,#0a0a0a 0%,#161821 55%,#2a2c3d 100%)",
    accent: "#C9A24B",
    pattern: "lines",
  },
  {
    name: "Retail & Hospitality",
    description: "Stock, premises, public liability, and BI cover.",
    bg: "linear-gradient(150deg,#1a1310 0%,#2c1f15 55%,#42301c 100%)",
    accent: "#E8D9B0",
    pattern: "rings",
  },
  {
    name: "Real Estate & Property",
    description: "Portfolios, landlords, and property-owners cover.",
    bg: "linear-gradient(150deg,#14161a 0%,#23272d 55%,#343943 100%)",
    accent: "#C9A24B",
    pattern: "diag",
  },
  {
    name: "Transport & Logistics",
    description: "Goods in transit, fleet, and warehousing risk.",
    bg: "linear-gradient(150deg,#0e0d0c 0%,#1c1a17 55%,#2c2620 100%)",
    accent: "#C9A24B",
    pattern: "grid",
  },
  {
    name: "Energy & Utilities",
    description: "Asset, liability, and operational protection for energy firms.",
    bg: "linear-gradient(150deg,#0a0d10 0%,#161e25 55%,#243341 100%)",
    accent: "#E8D9B0",
    pattern: "lines",
  },
];

function PatternOverlay({ kind, accent }: { kind: Industry["pattern"]; accent: string }) {
  if (kind === "grid") {
    return (
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-20 mix-blend-screen"
        preserveAspectRatio="none"
        viewBox="0 0 200 200"
      >
        <defs>
          <pattern id="g-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke={accent} strokeWidth="0.3" />
          </pattern>
        </defs>
        <rect width="200" height="200" fill="url(#g-grid)" />
      </svg>
    );
  }
  if (kind === "lines") {
    return (
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-25 mix-blend-screen"
        preserveAspectRatio="none"
        viewBox="0 0 200 200"
      >
        {Array.from({ length: 14 }).map((_, i) => (
          <line
            key={i}
            x1={0}
            y1={i * 16 + 4}
            x2={200}
            y2={i * 16 - 12}
            stroke={accent}
            strokeWidth="0.25"
          />
        ))}
      </svg>
    );
  }
  if (kind === "rings") {
    return (
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-25 mix-blend-screen"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 200 200"
      >
        {[20, 40, 60, 80, 100, 120].map((r) => (
          <circle key={r} cx="160" cy="180" r={r} fill="none" stroke={accent} strokeWidth="0.3" />
        ))}
      </svg>
    );
  }
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 w-full h-full opacity-25 mix-blend-screen"
      preserveAspectRatio="none"
      viewBox="0 0 200 200"
    >
      {Array.from({ length: 22 }).map((_, i) => (
        <line
          key={i}
          x1={-50 + i * 16}
          y1={0}
          x2={50 + i * 16}
          y2={200}
          stroke={accent}
          strokeWidth="0.25"
        />
      ))}
    </svg>
  );
}

function IndustryPanel({
  industry,
  index,
  active,
}: {
  industry: Industry;
  index: number;
  active: boolean;
}) {
  const titleDuration = industry.name.length * 32;
  return (
    <article
      className="relative w-screen h-screen flex shrink-0"
      aria-label={industry.name}
    >
      <div className="relative w-1/2 h-full overflow-hidden bg-ink">
        <div
          className="absolute inset-0"
          style={{ background: industry.bg }}
          aria-hidden="true"
        />
        <PatternOverlay kind={industry.pattern} accent={industry.accent} />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(80% 60% at 30% 70%, rgba(201,162,75,0.18) 0%, transparent 60%)",
          }}
        />
        <div className="absolute top-10 left-10 font-mono text-[11px] tracking-[0.2em] text-paper/55 uppercase">
          {String(index + 1).padStart(2, "0")} / 10
        </div>
        <div className="absolute bottom-10 left-10 right-10 flex items-end justify-between text-paper/55">
          <div className="font-mono text-[10.5px] tracking-[0.18em] uppercase">
            Industry
          </div>
          <div className="font-mono text-[10.5px] tracking-[0.18em] uppercase">
            Allied · UK
          </div>
        </div>
      </div>

      <div className="relative w-1/2 h-full bg-paper flex items-center">
        <div className="px-12 lg:px-20 max-w-[640px]">
          <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-mute eyebrow-rule">
            {String(index + 1).padStart(2, "0")} — Specialty
          </div>
          {index === 0 ? (
            <>
              <h3 className="font-display font-light mt-8 text-[clamp(2rem,3.6vw,3.6rem)] leading-[1.02] tracking-[-0.02em] text-ink">
                {industry.name}
              </h3>
              <p className="mt-8 text-[19px] md:text-[20px] leading-[1.55] text-mute max-w-[480px]">
                {industry.description}
              </p>
            </>
          ) : (
            <>
              <Typewriter
                as="h3"
                text={industry.name}
                active={active}
                speedMs={32}
                startDelayMs={150}
                className="font-display font-light mt-8 text-[clamp(2rem,3.6vw,3.6rem)] leading-[1.02] tracking-[-0.02em] text-ink block"
              />
              <Typewriter
                as="p"
                text={industry.description}
                active={active}
                speedMs={14}
                startDelayMs={titleDuration + 250}
                caret={false}
                className="mt-8 text-[19px] md:text-[20px] leading-[1.55] text-mute max-w-[480px] block min-h-[6rem]"
              />
            </>
          )}
          <a
            href="#"
            className="mt-10 inline-flex items-center gap-2 text-[14px] tracking-[0.04em] text-ink hover:text-gold-deep group"
          >
            <span className="border-b border-gold pb-0.5">Learn more</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>
      </div>
    </article>
  );
}

function MobileIndustryPanel({
  industry,
  index,
}: {
  industry: Industry;
  index: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(false);
  const titleDuration = industry.name.length * 32;

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setActive(true);
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "-15% 0px", threshold: 0.1 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="border-t border-hairline first:border-t-0"
    >
      <div
        className="relative h-[60vh] overflow-hidden"
        style={{ background: industry.bg }}
      >
        <PatternOverlay kind={industry.pattern} accent={industry.accent} />
        <div className="absolute top-6 left-6 font-mono text-[11px] tracking-[0.2em] uppercase text-paper/55">
          {String(index + 1).padStart(2, "0")} / 10
        </div>
      </div>
      <div className="px-6 py-12">
        <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-mute eyebrow-rule">
          {String(index + 1).padStart(2, "0")} — Specialty
        </div>
        {index === 0 ? (
          <>
            <h3 className="font-display font-light mt-6 text-[2rem] leading-[1.05] tracking-[-0.02em] text-ink">
              {industry.name}
            </h3>
            <p className="mt-5 text-[17px] leading-[1.6] text-mute">
              {industry.description}
            </p>
          </>
        ) : (
          <>
            <Typewriter
              as="h3"
              text={industry.name}
              active={active}
              speedMs={32}
              className="font-display font-light mt-6 text-[2rem] leading-[1.05] tracking-[-0.02em] text-ink block"
            />
            <Typewriter
              as="p"
              text={industry.description}
              active={active}
              speedMs={14}
              startDelayMs={titleDuration + 250}
              caret={false}
              className="mt-5 text-[17px] leading-[1.6] text-mute block min-h-[5rem]"
            />
          </>
        )}
        <a
          href="#"
          className="mt-7 inline-flex items-center gap-2 text-[14px] tracking-[0.04em] text-ink"
        >
          <span className="border-b border-gold pb-0.5">Learn more</span>
          <span>→</span>
        </a>
      </div>
    </div>
  );
}

export function IndustryReel() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const update = () => setIsDesktop(mq.matches && !reduced);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;
    const onScroll = () => {
      const sec = sectionRef.current;
      if (!sec) return;
      const rect = sec.getBoundingClientRect();
      const total = sec.offsetHeight - window.innerHeight;
      const scrolled = Math.max(0, Math.min(total, -rect.top));
      const p = total > 0 ? scrolled / total : 0;
      setProgress(p);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isDesktop]);

  const N = industries.length;
  const translatePx = isDesktop
    ? `-${progress * (N - 1) * 100}vw`
    : "0";

  return (
    <>
      <section className="bg-paper pt-32 md:pt-40 pb-20" id="industries">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <Reveal>
            <Eyebrow>02 — Industry Expertise</Eyebrow>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-8">
            <TextFall
              as="h2"
              text="Specialised insurance, across ten industries."
              staggerMs={22}
              className="md:col-span-7 font-display font-light text-ink text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.08] tracking-[-0.02em] [&_.fall-word]:align-baseline"
            />
            <Reveal delay={2} as="p" className="md:col-span-5 md:col-start-8 self-end text-mute text-[18px] md:text-[20px] leading-[1.55]">
              Decades of combined experience. Cover written for the specific
              risks and regulatory shape of your sector.
            </Reveal>
          </div>
        </div>
      </section>

      <section
        ref={sectionRef}
        aria-label="Industry reel"
        className="relative bg-paper"
        style={{ height: isDesktop ? `${N * 100}vh` : "auto" }}
      >
        <div
          className={`${
            isDesktop ? "sticky top-0 h-screen overflow-hidden" : "block"
          }`}
        >
          {isDesktop ? (
            <>
              <div
                ref={trackRef}
                className="industry-track h-screen will-change-transform"
                style={{
                  transform: `translate3d(${translatePx}, 0, 0)`,
                  transition: "transform 0.08s linear",
                }}
              >
                {industries.map((it, i) => (
                  <IndustryPanel
                    key={it.name}
                    industry={it}
                    index={i}
                    active={progress * (N - 1) >= i - 0.65}
                  />
                ))}
              </div>
              <div className="absolute left-0 right-0 bottom-0 h-px bg-hairline">
                <div
                  className="h-full bg-gold transition-[width] duration-150 ease-linear"
                  style={{ width: `${progress * 100}%` }}
                />
              </div>
              <div className="absolute left-6 bottom-6 font-mono text-[11px] tracking-[0.2em] uppercase text-mute pointer-events-none">
                {String(Math.min(N, Math.floor(progress * N) + 1)).padStart(2, "0")}
                <span className="text-mute/50"> / {N}</span>
              </div>
            </>
          ) : (
            <div className="flex flex-col">
              {industries.map((it, i) => (
                <MobileIndustryPanel key={it.name} industry={it} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
