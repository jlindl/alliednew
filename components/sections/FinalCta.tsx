import { Reveal } from "../primitives/Reveal";
import { Button } from "../primitives/Button";

export function FinalCta() {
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
      <div className="relative mx-auto max-w-[1440px] px-6 md:px-12 py-32 md:py-44 flex flex-col items-center text-center">
        <Reveal>
          <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-gold/90 eyebrow-rule">
            07 — Get In Touch
          </div>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="font-display font-light mt-10 text-[clamp(2.6rem,7vw,6.4rem)] leading-[0.98] tracking-[-0.03em] text-paper max-w-[1000px]">
            Let&rsquo;s talk about <span className="italic gold-sweep">your</span> cover.
          </h2>
        </Reveal>
        <Reveal delay={2}>
          <p className="mt-8 text-paper/65 text-[18px] md:text-[20px] leading-[1.55] max-w-[520px]">
            Twenty minutes with a broker, a clear picture of your exposure,
            and a quote you can actually compare.
          </p>
        </Reveal>
        <Reveal delay={3}>
          <div className="mt-12 flex flex-col sm:flex-row items-center gap-5">
            <Button href="#contact" variant="gold">
              Get a Quote
            </Button>
            <a
              href="#"
              className="inline-flex items-center justify-center border border-paper/40 text-paper px-7 py-3.5 rounded-full text-[14px] tracking-[0.02em] hover:bg-paper hover:text-ink transition-colors"
            >
              Schedule a Consultation
            </a>
          </div>
        </Reveal>
        <Reveal delay={4}>
          <div className="mt-20 flex items-center gap-6 font-mono text-[10.5px] tracking-[0.2em] uppercase text-paper/40">
            <span>FCA 309497</span>
            <span className="w-1 h-1 rounded-full bg-gold/70" />
            <span>Lloyd&rsquo;s Broker</span>
            <span className="w-1 h-1 rounded-full bg-gold/70" />
            <span>BIBA Member</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
