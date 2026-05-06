"use client";

import { useEffect, useRef, useState } from "react";
import { Eyebrow } from "../primitives/Eyebrow";

const steps = [
  {
    n: "01",
    title: "Listen",
    body:
      "We start with your operations. Your sector, your contracts, your exposure — mapped before we mention a premium.",
  },
  {
    n: "02",
    title: "Place",
    body:
      "Access to the full UK commercial market and Lloyd's. We negotiate terms, not just prices.",
  },
  {
    n: "03",
    title: "Stand by",
    body:
      "Claims handled in-house. A direct line to a named broker. Renewals reviewed annually as standard.",
  },
];

const cardBg = [
  "linear-gradient(140deg,#1a1612 0%,#2d2418 60%,#3a2c18 100%)",
  "linear-gradient(140deg,#0e1216 0%,#1c252e 60%,#2c3946 100%)",
  "linear-gradient(140deg,#161312 0%,#22201d 60%,#2e2823 100%)",
];

export function Approach() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const sec = sectionRef.current;
      if (!sec) return;
      const rect = sec.getBoundingClientRect();
      const total = sec.offsetHeight - window.innerHeight;
      const scrolled = Math.max(0, Math.min(total, -rect.top));
      const p = total > 0 ? scrolled / total : 0;
      const i = Math.min(steps.length - 1, Math.floor(p * steps.length));
      setActive(i);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-label="The Allied approach"
      className="relative bg-paper"
      style={{ minHeight: "240vh" }}
    >
      <div className="sticky top-0 h-screen flex items-center">
        <div className="mx-auto max-w-[1440px] w-full px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-6">
            <Eyebrow>03 — How We Work</Eyebrow>
            <h2 className="font-display font-light mt-8 text-[clamp(2.25rem,4.5vw,4.4rem)] leading-[1.02] tracking-[-0.02em] text-ink max-w-[600px]">
              A practiced method, not a sales process.
            </h2>

            <ol className="mt-14 space-y-10 max-w-[520px]">
              {steps.map((s, i) => {
                const isActive = i === active;
                return (
                  <li key={s.n} className="relative">
                    <div className="flex items-baseline gap-6">
                      <span
                        className={`font-mono text-[12px] tracking-[0.18em] transition-colors duration-500 ${
                          isActive ? "text-gold" : "text-mute/60"
                        }`}
                      >
                        {s.n}
                      </span>
                      <div className="flex-1">
                        <h3
                          className={`font-display text-[24px] md:text-[28px] tracking-[-0.01em] transition-colors duration-500 ${
                            isActive ? "text-ink" : "text-ink/45"
                          }`}
                        >
                          <span className="relative inline-block">
                            {s.title}
                            <span
                              className={`absolute left-0 -bottom-1 h-px bg-gold transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                isActive ? "w-full" : "w-0"
                              }`}
                            />
                          </span>
                        </h3>
                        <p
                          className={`mt-3 text-[16px] leading-[1.6] transition-colors duration-500 ${
                            isActive ? "text-mute" : "text-mute/45"
                          }`}
                        >
                          {s.body}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="md:col-span-6 relative h-[460px] md:h-[560px]">
            <div className="relative w-full h-full">
              {steps.map((s, i) => {
                const offset = i - active;
                const z = steps.length - Math.abs(offset);
                const visible = offset >= 0 && offset <= 2;
                const translate = offset * 24;
                const scale = 1 - offset * 0.04;
                const opacity = visible ? 1 - offset * 0.08 : 0;
                return (
                  <div
                    key={s.n}
                    className="absolute inset-0 rounded-[2px] overflow-hidden border border-hairline shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)] gold-corner"
                    style={{
                      transform: `translate3d(${translate}px, ${translate}px, 0) scale(${scale})`,
                      opacity,
                      zIndex: z,
                      transition:
                        "transform 0.9s cubic-bezier(0.22,1,0.36,1), opacity 0.7s ease",
                      background: cardBg[i],
                    }}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background:
                          "radial-gradient(70% 60% at 70% 30%, rgba(232,217,176,0.18) 0%, transparent 60%)",
                      }}
                    />
                    <svg
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full opacity-25 mix-blend-screen"
                      viewBox="0 0 200 200"
                      preserveAspectRatio="none"
                    >
                      <defs>
                        <pattern
                          id={`approach-${i}`}
                          width="22"
                          height="22"
                          patternUnits="userSpaceOnUse"
                        >
                          <path
                            d="M 22 0 L 0 0 0 22"
                            fill="none"
                            stroke="#C9A24B"
                            strokeWidth="0.25"
                          />
                        </pattern>
                      </defs>
                      <rect width="200" height="200" fill={`url(#approach-${i})`} />
                    </svg>
                    <div className="absolute top-8 left-8 font-mono text-[11px] tracking-[0.2em] uppercase text-paper/65">
                      Step {s.n}
                    </div>
                    <div className="absolute bottom-10 left-8 right-8">
                      <div className="font-display text-paper text-[42px] md:text-[60px] leading-[0.95] tracking-[-0.02em]">
                        {s.title}.
                      </div>
                      <div className="mt-4 font-mono text-[10.5px] tracking-[0.2em] uppercase text-paper/55">
                        Allied Method
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="absolute -right-2 top-2 font-mono text-[10.5px] tracking-[0.2em] uppercase text-mute">
              {String(active + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
