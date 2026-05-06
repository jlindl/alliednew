import { Reveal } from "../primitives/Reveal";

export function ConsultationCta() {
  return (
    <section
      id="quote"
      aria-label="Get in touch"
      className="aurora relative overflow-hidden text-paper"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "4px 4px",
        }}
      />
      <div className="relative mx-auto max-w-[1440px] px-6 md:px-12 py-28 md:py-36 flex flex-col items-center text-center">
        <Reveal>
          <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-gold/90 eyebrow-rule">
            Still deciding?
          </div>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="font-display font-light mt-8 text-[clamp(2.25rem,5.5vw,5rem)] leading-[1.02] tracking-[-0.025em] text-paper max-w-[820px]">
            If you can&rsquo;t see your industry, we still write the cover.
          </h2>
        </Reveal>
        <Reveal delay={2}>
          <p className="mt-7 text-paper/65 text-[18px] md:text-[19px] leading-[1.6] max-w-[560px]">
            Allied negotiates bespoke programmes across the UK market and
            Lloyd&rsquo;s. Tell us what you need — a broker will be in touch
            within one working day.
          </p>
        </Reveal>
        <Reveal delay={3}>
          <div className="mt-10 flex flex-col sm:flex-row items-center gap-5">
            <a
              href="#"
              className="btn-gold-shimmer inline-flex items-center justify-center px-7 py-3.5 rounded-full text-[14px] tracking-[0.02em] font-medium"
            >
              <span className="relative z-10 flex items-center gap-2">
                Get a Quote <span aria-hidden="true">→</span>
              </span>
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center border border-paper/40 text-paper px-7 py-3.5 rounded-full text-[14px] tracking-[0.02em] hover:bg-paper hover:text-ink transition-colors"
            >
              Schedule a Consultation
            </a>
          </div>
        </Reveal>
        <Reveal delay={4}>
          <div className="mt-14 font-mono text-[10.5px] tracking-[0.22em] uppercase text-paper/50">
            01942 403370 · enquiry@alliedinsurance.co.uk
          </div>
        </Reveal>
      </div>
    </section>
  );
}
