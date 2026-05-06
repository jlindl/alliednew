"use client";

import Image from "next/image";
import { cleanerTypes, QUOTE_URL, type CleanerType } from "../../lib/polished";
import { Eyebrow } from "../primitives/Eyebrow";
import { Reveal } from "../primitives/Reveal";

const sizeClasses: Record<CleanerType["size"], string> = {
  L: "md:col-span-12 lg:col-span-6",
  M: "md:col-span-6 lg:col-span-4",
  S: "md:col-span-6 lg:col-span-3",
};

function Card({ item, i }: { item: CleanerType; i: number }) {
  return (
    <a
      href={QUOTE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Get a quote — ${item.title}`}
      style={{ animationDelay: `${i * 60}ms` }}
      className={`card-mount group relative ${sizeClasses[item.size]} h-[440px] md:h-[420px] bg-paper-pure border border-hairline overflow-hidden transition-[transform,box-shadow] duration-500 ease-allied hover:-translate-y-1.5 hover:shadow-[0_22px_44px_-22px_rgba(10,10,10,0.18)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold`}
    >
      <span
        aria-hidden="true"
        className="absolute top-2.5 right-2.5 w-3.5 h-3.5 border-t border-r border-gold transition-all duration-500 ease-allied group-hover:w-5 group-hover:h-5 z-20"
      />
      <span
        aria-hidden="true"
        className="absolute top-3 left-3 font-mono text-[10px] tracking-[0.22em] uppercase text-paper/85 z-20 drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]"
      >
        Spec · {String(i + 1).padStart(2, "0")}
      </span>

      {item.size === "L" ? (
        <div className="flex h-full">
          <div className="relative w-1/2 h-full overflow-hidden bg-ink">
            <Image
              src={item.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover transition-transform duration-700 ease-allied group-hover:scale-[1.045]"
            />
          </div>
          <div className="w-1/2 p-7 lg:p-8 flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-4">
              <div className="font-mono text-[10.5px] tracking-[0.18em] uppercase text-gold-deep">
                {item.eyebrow}
              </div>
              <h3 className="font-display font-light text-[24px] lg:text-[28px] leading-[1.06] tracking-[-0.02em] text-ink">
                {item.title}
              </h3>
              <p className="text-[14px] leading-[1.55] text-mute">{item.short}</p>
              <p className="text-[13px] leading-[1.55] text-mute/80 hidden lg:block">{item.long}</p>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-hairline">
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-mute">
                Get a quote
              </span>
              <span aria-hidden="true" className="text-gold transition-transform duration-300 group-hover:translate-x-1">→</span>
            </div>
          </div>
        </div>
      ) : item.size === "M" ? (
        <div className="flex flex-col h-full">
          <div className="relative w-full overflow-hidden bg-ink" style={{ flex: "1 1 60%" }}>
            <Image
              src={item.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 33vw, 50vw"
              className="object-cover transition-transform duration-700 ease-allied group-hover:scale-[1.045]"
            />
          </div>
          <div className="p-5 lg:p-6 flex flex-col gap-2 justify-between" style={{ flex: "0 0 40%" }}>
            <div className="flex flex-col gap-2">
              <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-gold-deep">
                {item.eyebrow}
              </div>
              <h3 className="font-display font-light text-[20px] lg:text-[22px] leading-[1.1] tracking-[-0.01em] text-ink">
                {item.title}
              </h3>
              <p className="text-[13px] leading-[1.5] text-mute line-clamp-2">{item.short}</p>
            </div>
            <div className="flex items-center justify-between mt-1">
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-mute">Quote</span>
              <span aria-hidden="true" className="text-gold transition-transform duration-300 group-hover:translate-x-1">→</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative h-full overflow-hidden">
          <Image
            src={item.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-cover transition-transform duration-700 ease-allied group-hover:scale-[1.045]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(10,10,10,0.0) 0%, rgba(10,10,10,0.4) 50%, rgba(10,10,10,0.88) 100%)",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 p-5 flex flex-col gap-2.5">
            <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-gold/90">
              {item.eyebrow}
            </div>
            <h3 className="font-display font-light text-[20px] md:text-[22px] leading-[1.1] tracking-[-0.01em] text-paper">
              {item.title}
            </h3>
            <div className="flex items-center justify-between mt-1">
              <span className="font-mono text-[9.5px] tracking-[0.2em] uppercase text-paper/55">Quote</span>
              <span aria-hidden="true" className="text-gold transition-transform duration-300 group-hover:translate-x-1">→</span>
            </div>
          </div>
        </div>
      )}
    </a>
  );
}

export function CleanerTypes() {
  return (
    <section
      id="cover"
      aria-label="Cleaning specialisms"
      className="bg-paper py-32 md:py-40 px-6 md:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mb-14 md:mb-20">
          <div className="md:col-span-7">
            <Reveal>
              <Eyebrow>02 — Who We Cover</Eyebrow>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="font-display font-light mt-8 text-[clamp(2.25rem,4.5vw,4.4rem)] leading-[1.04] tracking-[-0.02em] text-ink">
                Nine cleaning specialisms,
                <br />
                <span className="italic">one underwriter.</span>
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-5 self-end">
            <Reveal delay={2}>
              <p className="text-mute text-[18px] md:text-[20px] leading-[1.55] max-w-[460px]">
                Whatever the surface, the height, or the chemistry — Polished
                writes the right cover, with the right wording, on the same day.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {cleanerTypes.map((it, i) => (
            <Card key={it.slug} item={it} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
