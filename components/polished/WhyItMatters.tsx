import { Eyebrow } from "../primitives/Eyebrow";
import { Reveal } from "../primitives/Reveal";

const scenarios = [
  {
    n: "01",
    title: "A cashmere rug, the wrong dwell time.",
    body:
      "Treatment-risk extension covers shrinkage, bleed and discolouration to the very item being worked on — the gap most general policies leave open.",
    tag: "Carpet & upholstery",
  },
  {
    n: "02",
    title: "A keyholder failure on a Tuesday night.",
    body:
      "Failure-to-secure premises and lost-key cover are included as standard. We pay for the locksmith and the first night’s claim.",
    tag: "Domestic & contract",
  },
  {
    n: "03",
    title: "A water-ingress claim, fifth floor.",
    body:
      "Working-at-height endorsements with named-perils for water damage and glass breakage. Your liability stays on the policy, not on you.",
    tag: "Window & at-height",
  },
];

export function WhyItMatters() {
  return (
    <section
      aria-label="Why specialist cover matters"
      className="bg-paper py-32 md:py-40 px-6 md:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-20">
          <div className="md:col-span-7">
            <Reveal>
              <Eyebrow>04 — Why Specialist Matters</Eyebrow>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="font-display font-light mt-8 text-[clamp(2.25rem,4.5vw,4.4rem)] leading-[1.02] tracking-[-0.02em] text-ink max-w-[760px]">
                The claims a generalist <span className="italic">won&rsquo;t</span> pay.
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-5 md:col-start-8 self-end">
            <Reveal delay={2}>
              <p className="text-mute text-[18px] md:text-[20px] leading-[1.6] max-w-[460px]">
                Three real scenarios where a generic liability policy falls
                quietly short — and the wording that makes Polished different.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {scenarios.map((s, i) => (
            <Reveal
              key={s.n}
              delay={((i + 1) as 1 | 2 | 3)}
              as="div"
              className="relative bg-paper-pure border border-hairline p-8 md:p-10 gold-corner h-full flex flex-col"
            >
              <div className="font-mono text-[11px] tracking-[0.22em] uppercase text-gold-deep">
                Scenario {s.n}
              </div>
              <h3 className="font-display font-light mt-6 text-[24px] md:text-[28px] leading-[1.08] tracking-[-0.02em] text-ink">
                {s.title}
              </h3>
              <p className="mt-6 text-mute text-[15px] leading-[1.6] flex-1">
                {s.body}
              </p>
              <div className="mt-8 pt-6 border-t border-hairline font-mono text-[10.5px] tracking-[0.18em] uppercase text-mute">
                {s.tag}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
