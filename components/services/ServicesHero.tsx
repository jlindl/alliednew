"use client";

import Image from "next/image";
import { Fragment, useEffect, useState } from "react";

const HEADLINE = ["Eighteen", "specialisms.", "One", "broker."];
const ACCENT = "One";

export function ServicesHero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setLoaded(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <section
      data-hero-loaded={loaded ? "true" : "false"}
      className="relative w-full text-paper overflow-hidden"
      style={{ minHeight: "62vh" }}
      aria-label="Services hero"
    >
      <div className="hero-image-wrap absolute inset-0 ken-burns will-change-transform">
        <Image
          src="https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=2400&q=85"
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
              rgba(10,10,10,0.80) 0%,
              rgba(10,10,10,0.55) 35%,
              rgba(10,10,10,0.30) 65%,
              rgba(10,10,10,0.55) 100%
            ),
            linear-gradient(180deg,
              rgba(10,10,10,0.55) 0%,
              transparent 30%,
              transparent 70%,
              rgba(10,10,10,0.85) 100%
            )
          `,
        }}
      />

      <div aria-hidden="true" className="film-grain" />

      <div
        className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12 flex items-center"
        style={{ minHeight: "62vh" }}
      >
        <div className="w-full max-w-[860px] py-32 md:py-36">
          <div className="hero-fade-x font-mono-eyebrow text-gold" data-hero-delay="1">
            <span className="hero-rule" aria-hidden="true" />
            02 — Insurance Services
          </div>

          <h1
            className="font-display font-light mt-8 md:mt-10 text-[clamp(2.5rem,5.4vw,5.4rem)] leading-[1.04] tracking-[-0.025em] text-paper"
            aria-label="Eighteen specialisms. One broker."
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
            className="hero-fade mt-8 md:mt-10 text-paper/70 text-[17px] md:text-[19px] leading-[1.6] max-w-[540px]"
            data-hero-delay="3"
          >
            From a self-employed sub-contractor to a corporate energy firm —
            Allied writes cover for the specific shape of your business.
            Browse the full archive.
          </p>

          <div
            className="hero-fade mt-10 flex flex-wrap items-center gap-x-8 gap-y-5"
            data-hero-delay="4"
          >
            <a
              href="#quote"
              className="btn-gold-shimmer inline-flex items-center justify-center px-7 py-3.5 rounded-full text-[14px] tracking-[0.02em] font-medium"
            >
              <span className="relative z-10 flex items-center gap-2">
                Request a Quote <span aria-hidden="true">→</span>
              </span>
            </a>
            <a
              href="#contact"
              className="btn-ghost-shimmer relative text-paper text-[14px] tracking-[0.02em] pb-2 px-1"
            >
              Speak to a Broker
            </a>
          </div>
        </div>
      </div>

      <div
        className="hero-fade absolute top-[96px] right-6 md:right-12 z-10 text-right space-y-1"
        data-hero-delay="5"
      >
        <div className="font-mono text-[10.5px] tracking-[0.22em] uppercase text-paper/55">
          Est. Wigan
        </div>
        <div className="font-mono text-[10.5px] tracking-[0.22em] uppercase text-paper/55">
          United Kingdom
        </div>
        <div className="font-mono text-[10.5px] tracking-[0.22em] uppercase text-paper/40">
          FCA · 309497
        </div>
      </div>

      <div
        className="hero-fade absolute bottom-8 right-6 md:right-12 z-10"
        data-hero-delay="6"
      >
        <span className="font-mono text-[10.5px] tracking-[0.22em] uppercase text-paper/55">
          18 Services · Updated 2026
        </span>
      </div>
    </section>
  );
}
