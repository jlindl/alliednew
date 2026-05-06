"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef, useState } from "react";
import LineWaves from "./herobg";
const HEADLINE = ["Protecting", "your", "business", "with", "confidence", "and", "clarity."];
const ACCENT = "confidence";

function LocalTime() {
  const [label, setLabel] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const time = now.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      const day = now
        .toLocaleDateString("en-GB", { weekday: "short" })
        .toUpperCase()
        .replace(".", "");
      setLabel(`${time} GMT · ${day}`);
    };
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="font-mono text-[10.5px] tracking-[0.22em] uppercase text-paper/55 tabular-nums">
      {label || "—"}
    </span>
  );
}

export function Hero() {
  const [loaded, setLoaded] = useState(false);
  const leftRef = useRef<HTMLDivElement | null>(null);
  const rightRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setLoaded(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let raf = 0;
    const apply = () => {
      raf = 0;
      const y = window.scrollY;
      const vh = window.innerHeight || 1;
      const p = Math.min(1, Math.max(0, y / (vh * 0.7)));
      const eased = p * p;
      const dx = eased * 110;
      const opacity = 1 - eased;
      if (leftRef.current) {
        leftRef.current.style.transform = `translate3d(-${dx}%, 0, 0)`;
        leftRef.current.style.opacity = String(opacity);
      }
      if (rightRef.current) {
        rightRef.current.style.transform = `translate3d(${dx}%, 0, 0)`;
        rightRef.current.style.opacity = String(opacity);
      }
    };

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="top"
      data-hero-loaded={loaded ? "true" : "false"}
      className="sticky top-0 left-0 right-0 h-screen w-full text-paper overflow-hidden z-0 bg-ink"
      aria-label="Hero"
    >
      <div className="hero-image-wrap absolute inset-0 will-change-transform">
        <LineWaves
          speed={0.1}
          innerLineCount={40}
          outerLineCount={40}
          warpIntensity={1}
          rotation={149}
          edgeFadeWidth={0.6}
          colorCycleSpeed={1}
          brightness={0.12}
          color1="#EAB308"
          color2="#EAB308"
          color3="#000000"
          enableMouseInteraction
          mouseInfluence={2}
        />
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            linear-gradient(255deg,
              rgba(10,10,10,0.55) 0%,
              rgba(10,10,10,0.30) 32%,
              rgba(10,10,10,0.12) 62%,
              rgba(10,10,10,0.30) 100%
            ),
            linear-gradient(180deg,
              rgba(10,10,10,0.35) 0%,
              transparent 22%,
              transparent 68%,
              rgba(10,10,10,0.85) 100%
            )
          `,
        }}
      />

      <div aria-hidden="true" className="film-grain" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12 h-full flex items-center">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-20 w-full py-32 md:py-40 items-center">
          {/* Left column: editorial copy */}
          <div
            ref={leftRef}
            className="md:col-span-7 lg:col-span-7 flex flex-col justify-center order-2 md:order-1 will-change-transform"
          >
            <div
              className="hero-fade-x font-mono-eyebrow text-gold"
              data-hero-delay="1"
            >
              <span className="hero-rule" aria-hidden="true" />
              01 — Commercial Insurance Specialists
            </div>

            <h1
              className="font-display font-light mt-8 md:mt-10 text-[clamp(2.25rem,4.6vw,4.6rem)] leading-[1.06] tracking-[-0.025em] text-paper"
              aria-label="Protecting your business with confidence and clarity."
            >
              {HEADLINE.map((word, i) => {
                const isAccent = word.replace(/[^a-z]/gi, "").toLowerCase() === ACCENT;
                const delay = 1500 + i * 80;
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
              className="hero-fade mt-8 md:mt-10 text-paper/72 text-[17px] md:text-[19px] leading-[1.6] max-w-[480px]"
              data-hero-delay="3"
            >
              Tailored coverage. Fast claims. A direct line to a broker who
              knows your file.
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
                  Get a Quote
                  <span aria-hidden="true">→</span>
                </span>
              </a>
              <a
                href="#services"
                className="btn-ghost-shimmer relative text-paper text-[14px] tracking-[0.02em] pb-2 px-1"
              >
                Explore Services
              </a>
            </div>
          </div>

          {/* Right column: identity / logo */}
          <aside
            ref={rightRef}
            className="md:col-span-5 lg:col-span-4 lg:col-start-9 flex flex-col justify-center order-1 md:order-2 will-change-transform"
          >
            <div
              className="hero-fade flex flex-col items-start md:items-end text-left md:text-right"
              data-hero-delay="2"
            >
              <div className="relative w-[110px] h-[110px] md:w-[140px] md:h-[140px]">
                <Image
                  src="/logo.png"
                  alt="Allied Insurance Services"
                  fill
                  priority
                  sizes="140px"
                  className="object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
                />
              </div>

              <div className="mt-8 font-display text-[44px] md:text-[56px] leading-[0.95] tracking-[0.04em] text-paper/85">
                Allied
              </div>
              <div className="mt-2 font-display italic text-[18px] md:text-[20px] tracking-[0.02em] text-gold/85">
                Insurance Services
              </div>
              <div className="mt-5 flex items-center gap-3 md:flex-row-reverse">
                <span className="inline-block w-8 h-px bg-gold/70" />
                <span className="font-mono text-[10.5px] tracking-[0.24em] uppercase text-paper/45">
                  Est. Wigan · UK
                </span>
              </div>
            </div>

            <div
              className="hero-fade hidden md:flex flex-col items-end gap-2 mt-10 text-right"
              data-hero-delay="5"
            >
              <div className="font-mono text-[10.5px] tracking-[0.24em] uppercase text-paper/35">
                Authorised &amp; Regulated
              </div>
              <div className="font-mono text-[10.5px] tracking-[0.18em] uppercase text-paper/55">
                FCA Reference 309497
              </div>
              <div className="font-mono text-[10.5px] tracking-[0.18em] uppercase text-paper/35">
                Lloyd&rsquo;s Broker · BIBA Member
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
          Scroll
        </div>
        <div className="relative w-px h-14 bg-paper/15 overflow-hidden">
          <div className="scroll-cue-dot absolute left-1/2 -translate-x-1/2 top-0 w-px h-3 bg-gold" />
        </div>
      </div>

      <div
        className="hero-fade absolute bottom-8 right-6 md:right-12 z-10"
        data-hero-delay="6"
      >
        <LocalTime />
      </div>
    </section>
  );
}
