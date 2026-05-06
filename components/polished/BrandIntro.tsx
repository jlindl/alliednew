import { Eyebrow } from "../primitives/Eyebrow";
import { Reveal } from "../primitives/Reveal";

export function BrandIntro() {
  return (
    <section
      aria-label="About Polished Insurance"
      className="bg-paper py-32 md:py-40 px-6 md:px-12 dot-grid"
    >
      <div className="mx-auto max-w-[1440px] grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-start">
        <div className="md:col-span-5">
          <Reveal>
            <Eyebrow>01 — The Brand</Eyebrow>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="font-display font-light mt-8 text-[clamp(2.25rem,4.5vw,4.4rem)] leading-[1.02] tracking-[-0.02em] text-ink">
              Cleaning is a craft.
              <br />
              <span className="italic text-gold-deep">So is the cover.</span>
            </h2>
          </Reveal>
        </div>

        <div className="md:col-span-7 md:col-start-7 lg:col-span-6 lg:col-start-7">
          <Reveal delay={2} as="p" className="text-mute text-[19px] md:text-[21px] leading-[1.6]">
            Generic liability policies don&rsquo;t cover the way cleaners
            actually work. Treatment risk on a cashmere rug. A keyholder
            failure on a Tuesday night. A water-ingress claim on a fifth-floor
            window job.
          </Reveal>
          <Reveal delay={3} as="p" className="mt-6 text-mute text-[17px] md:text-[19px] leading-[1.6]">
            Polished is Allied Insurance&rsquo;s specialist arm for the
            cleaning trade. We&rsquo;ve been writing cover for cleaners since
            2004 — domestic, contract, industrial, at height — backed by
            Zurich and built around how the work is really done.
          </Reveal>
          <Reveal delay={4}>
            <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-y-8 gap-x-6 max-w-[560px]">
              {[
                ["Since 2004", "Cleaner specialism"],
                ["Zurich", "Underwriter"],
                ["Same day", "Documents"],
                ["£10m", "Limits available"],
                ["UK only", "No call centres"],
                ["FCA 309497", "Authorised broker"],
              ].map(([h, sub]) => (
                <div key={h}>
                  <div className="font-display text-[20px] tracking-[-0.01em] text-ink">{h}</div>
                  <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-mute mt-1">
                    {sub}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
