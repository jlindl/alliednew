import { inclusions } from "../../lib/polished";
import { Eyebrow } from "../primitives/Eyebrow";
import { Reveal } from "../primitives/Reveal";

export function WhatsIncluded() {
  return (
    <section
      aria-label="What's included"
      className="bg-ink text-paper py-32 md:py-40 px-6 md:px-12 relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          background:
            "radial-gradient(70% 50% at 80% 20%, rgba(201,162,75,0.18) 0%, transparent 60%), radial-gradient(60% 50% at 10% 80%, rgba(232,217,176,0.10) 0%, transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-20">
          <div className="md:col-span-6">
            <Reveal>
              <Eyebrow tone="paper">03 — What&rsquo;s Included</Eyebrow>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="font-display font-light mt-8 text-[clamp(2.25rem,4.5vw,4.4rem)] leading-[1.04] tracking-[-0.02em] text-paper max-w-[640px]">
                A policy written for how cleaners work.
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-5 md:col-start-8 self-end">
            <Reveal delay={2}>
              <p className="text-paper/65 text-[18px] leading-[1.6] max-w-[460px]">
                Six things every Polished policy includes — without the
                phone call, the up-sell, or the quiet exclusions.
              </p>
            </Reveal>
          </div>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 md:gap-x-14 gap-y-12 border-t border-paper/10 pt-16">
          {inclusions.map((it, i) => (
            <Reveal
              delay={(((i % 3) + 1) as 1 | 2 | 3)}
              as="li"
              key={it.label}
              className="relative pl-12"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-1 font-mono text-[11px] tracking-[0.22em] text-gold tabular-nums"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="font-display font-light text-[26px] md:text-[30px] leading-[1.05] tracking-[-0.02em] text-paper">
                {it.label}
              </div>
              <p className="mt-4 text-paper/60 text-[15px] leading-[1.6] max-w-[320px]">
                {it.body}
              </p>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={4}>
          <div className="mt-20 pt-8 border-t border-gold/30 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="font-mono text-[10.5px] tracking-[0.22em] uppercase text-paper/45">
              All wordings reviewed annually · Aligned to FCA fair-value rules
            </div>
            <a
              href="#quote"
              className="self-start md:self-auto inline-flex items-center gap-2 text-paper hover:text-gold transition-colors text-[14px]"
            >
              <span className="border-b border-gold/70 pb-0.5">View specimen wording</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
