import { stats, QUOTE_URL } from "../../lib/polished";
import { Reveal } from "../primitives/Reveal";

export function PricingCta() {
  return (
    <section
      id="quote"
      aria-label="Get a Polished quote"
      className="aurora relative overflow-hidden text-paper"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "4px 4px",
        }}
      />
      {/* Specular sheen */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none mix-blend-soft-light opacity-50"
        style={{
          background:
            "linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.18) 50%, transparent 65%)",
          backgroundSize: "240% 100%",
          animation: "btnGoldDrift 16s linear infinite",
        }}
      />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-12 py-32 md:py-44">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-14 items-center">
          <div className="md:col-span-7">
            <Reveal>
              <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-gold/90 eyebrow-rule">
                05 — Get Covered
              </div>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="font-display font-light mt-10 text-[clamp(2.6rem,6.5vw,6rem)] leading-[1.0] tracking-[-0.025em] text-paper">
                Quote, pay, work.
                <br />
                <span className="italic gold-sweep">Same day.</span>
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-8 text-paper/65 text-[18px] md:text-[20px] leading-[1.6] max-w-[520px]">
                Most cleaners are insured before lunch. Get a tailored quote in
                minutes — schedules and certificates issued instantly.
              </p>
            </Reveal>
            <Reveal delay={3}>
              <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <a
                  href={QUOTE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-shimmer inline-flex items-center justify-center px-8 py-4 rounded-full text-[15px] tracking-[0.02em] font-medium"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Get a Quote <span aria-hidden="true">→</span>
                  </span>
                </a>
                <a
                  href="tel:03300568970"
                  className="inline-flex items-center justify-center border border-paper/40 text-paper px-7 py-3.5 rounded-full text-[14px] tracking-[0.02em] hover:bg-paper hover:text-ink transition-colors"
                >
                  Call 0330 056 8970
                </a>
              </div>
            </Reveal>
            <Reveal delay={4}>
              <div className="mt-10 font-mono text-[10.5px] tracking-[0.22em] uppercase text-paper/50">
                hello@polished-insurance.co.uk · Mon–Fri · 9–5
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-5 md:col-start-8">
            <Reveal delay={2}>
              <div className="border border-paper/15 bg-ink/40 backdrop-blur-sm rounded-sm p-8 md:p-10">
                <div className="font-mono text-[10.5px] tracking-[0.22em] uppercase text-gold/85">
                  By the numbers
                </div>
                <ul className="mt-8 space-y-7">
                  {stats.map((s) => (
                    <li
                      key={s.label}
                      className="flex items-baseline justify-between gap-6 border-b border-paper/10 pb-5 last:border-b-0 last:pb-0"
                    >
                      <span className="font-display font-light text-[40px] md:text-[48px] leading-none tracking-[-0.02em] text-paper tabular-nums">
                        {s.value}
                        <span className="text-gold/85">{s.suffix}</span>
                      </span>
                      <span className="font-mono text-[10.5px] tracking-[0.18em] uppercase text-paper/55 text-right max-w-[180px]">
                        {s.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
