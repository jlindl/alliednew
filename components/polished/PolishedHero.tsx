"use client";

import Image from "next/image";
import { Fragment, useEffect, useState } from "react";
import { QUOTE_URL } from "../../lib/polished";

const HEADLINE = ["Specialist", "insurance", "for", "cleaners.", "Polished."];
const ACCENT = "Polished.";

export function PolishedHero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setLoaded(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <section
      data-hero-loaded={loaded ? "true" : "false"}
      className="relative w-full text-paper overflow-hidden"
      style={{ minHeight: "max(92vh, 720px)" }}
      aria-label="Polished Insurance hero"
    >
      <div className="hero-image-wrap absolute inset-0 ken-burns will-change-transform">
        <Image
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2400&q=85"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={90}
          className="object-cover"
        />
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            linear-gradient(255deg,
              rgba(10,10,10,0.85) 0%,
              rgba(10,10,10,0.62) 32%,
              rgba(10,10,10,0.30) 60%,
              rgba(10,10,10,0.55) 100%
            ),
            linear-gradient(180deg,
              rgba(10,10,10,0.45) 0%,
              transparent 22%,
              transparent 70%,
              rgba(10,10,10,0.85) 100%
            )
          `,
        }}
      />
      {/* "Polished" specular sheen — diagonal highlight that drifts */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none mix-blend-soft-light opacity-60"
        style={{
          background:
            "linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.18) 50%, transparent 65%)",
          backgroundSize: "240% 100%",
          animation: "btnGoldDrift 18s linear infinite",
        }}
      />

      <div aria-hidden="true" className="film-grain" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12 min-h-screen flex items-center">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-20 w-full py-32 md:py-40 items-center">
          <div className="md:col-span-8 lg:col-span-8 flex flex-col justify-center">
            <div
              className="hero-fade-x font-mono-eyebrow text-gold"
              data-hero-delay="1"
            >
              <span className="hero-rule" aria-hidden="true" />
              A Specialist Brand by Allied
            </div>

            <h1
              className="font-display font-light mt-8 md:mt-10 text-[clamp(2.5rem,5.4vw,5.6rem)] leading-[1.02] tracking-[-0.025em] text-paper"
              aria-label="Specialist insurance for cleaners. Polished."
            >
              {HEADLINE.map((word, i) => {
                const isAccent = word === ACCENT;
                const delay = 1300 + i * 90;
                return (
                  <Fragment key={`${word}-${i}`}>
                    <span className="hero-word" aria-hidden="true">
                      <span
                        style={{ transitionDelay: `${delay}ms` }}
                        className={isAccent ? "gold-sweep italic" : undefined}
                      >
                        {word}
                      </span>
                    </span>
                    {i < HEADLINE.length - 1 ? " " : null}
                  </Fragment>
                );
              })}
            </h1>

            <p
              className="hero-fade mt-8 md:mt-10 text-paper/72 text-[18px] md:text-[20px] leading-[1.6] max-w-[560px]"
              data-hero-delay="3"
            >
              Polished is Allied&rsquo;s specialist arm for the cleaning trade.
              Treatment risk, keyholder cover and same-day documents — written
              by brokers who&rsquo;ve insured cleaners since 2004.
            </p>

            <div
              className="hero-fade mt-10 flex flex-wrap items-center gap-x-8 gap-y-5"
              data-hero-delay="4"
            >
              <a
                href={QUOTE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-shimmer inline-flex items-center justify-center px-7 py-3.5 rounded-full text-[14px] tracking-[0.02em] font-medium"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Get a Quote <span aria-hidden="true">→</span>
                </span>
              </a>
              <a
                href="#cover"
                className="btn-ghost-shimmer relative text-paper text-[14px] tracking-[0.02em] pb-2 px-1"
              >
                See What&rsquo;s Included
              </a>
            </div>

            <div
              className="hero-fade mt-14 flex items-center gap-6"
              data-hero-delay="5"
            >
              <span className="font-mono text-[10.5px] tracking-[0.22em] uppercase text-paper/55">
                Underwritten by
              </span>
              <span className="font-display italic text-[18px] tracking-[0.02em] text-paper/85">
                Zurich
              </span>
              <span className="w-1 h-1 rounded-full bg-gold/60" />
              <span className="font-mono text-[10.5px] tracking-[0.22em] uppercase text-paper/55">
                Rated Excellent
              </span>
            </div>
          </div>

          <aside className="md:col-span-4 lg:col-span-4 flex flex-col justify-center">
            <div
              className="hero-fade flex flex-col items-start md:items-end text-left md:text-right"
              data-hero-delay="2"
            >
              <div className="font-display text-paper/85 leading-none">
                <div className="text-[36px] md:text-[44px] tracking-[0.04em]">
                  Polished
                </div>
                <div className="mt-3 font-display italic text-[19px] md:text-[22px] tracking-[0.02em] text-gold/90">
                  Insurance
                </div>
              </div>

              <div className="mt-7 flex items-center gap-3 md:flex-row-reverse">
                <span className="inline-block w-10 h-px bg-gold/70" />
                <span className="font-mono text-[10.5px] tracking-[0.24em] uppercase text-paper/45">
                  Est. 2004 · Wigan
                </span>
              </div>

              <div className="mt-12 border border-paper/20 rounded-sm px-6 py-5 backdrop-blur-sm bg-ink/30">
                <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-gold/85">
                  Premiums from
                </div>
                <div className="mt-2 font-display text-[44px] md:text-[52px] leading-none tracking-[-0.02em] text-paper">
                  £120
                </div>
                <div className="mt-2 font-mono text-[10.5px] tracking-[0.18em] uppercase text-paper/55">
                  Per year · Same-day cover
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <div
        className="hero-fade absolute bottom-8 left-6 md:left-12 z-10 flex flex-col items-start"
        data-hero-delay="6"
      >
        <div className="font-mono text-[10px] tracking-[0.28em] uppercase text-paper/55 mb-3">
          Browse
        </div>
        <div className="relative w-px h-14 bg-paper/15 overflow-hidden">
          <div className="scroll-cue-dot absolute left-1/2 -translate-x-1/2 top-0 w-px h-3 bg-gold" />
        </div>
      </div>

      <div
        className="hero-fade absolute bottom-8 right-6 md:right-12 z-10 font-mono text-[10.5px] tracking-[0.22em] uppercase text-paper/55"
        data-hero-delay="6"
      >
        Nine specialisms · One broker
      </div>
    </section>
  );
}
