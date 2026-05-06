import { Eyebrow } from "../primitives/Eyebrow";
import { Reveal } from "../primitives/Reveal";

export function ClaimsPromise() {
  return (
    <section
      id="claims"
      className="bg-paper py-32 md:py-40 px-6 md:px-12"
      aria-label="Claims promise"
    >
      <div className="mx-auto max-w-[1440px] grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-center">
        <Reveal as="div" className="md:col-span-5 relative">
          <div className="relative w-full aspect-[4/5] gold-corner overflow-hidden bg-ink">
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background: `
                  radial-gradient(70% 50% at 50% 30%, rgba(232,217,176,0.45) 0%, rgba(201,162,75,0.12) 35%, transparent 70%),
                  linear-gradient(170deg,#100d0a 0%,#1d1812 55%,#2c2317 100%)
                `,
              }}
            />
            <svg
              aria-hidden="true"
              className="absolute inset-0 w-full h-full opacity-25 mix-blend-screen"
              viewBox="0 0 200 250"
              preserveAspectRatio="xMidYMid slice"
            >
              <ellipse cx="100" cy="90" rx="38" ry="44" fill="none" stroke="#C9A24B" strokeWidth="0.4" />
              <path d="M 50 250 Q 100 170 150 250" fill="none" stroke="#C9A24B" strokeWidth="0.4" />
              <line x1="0" y1="180" x2="200" y2="170" stroke="#E8D9B0" strokeWidth="0.3" opacity="0.6" />
              <line x1="0" y1="200" x2="200" y2="195" stroke="#E8D9B0" strokeWidth="0.3" opacity="0.4" />
            </svg>
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-paper/55">
              <div className="font-mono text-[10.5px] tracking-[0.2em] uppercase">
                Claims · Wigan office
              </div>
              <div className="font-mono text-[10.5px] tracking-[0.2em] uppercase">
                2025
              </div>
            </div>
          </div>
        </Reveal>

        <div className="md:col-span-6 md:col-start-7">
          <Reveal>
            <Eyebrow>05 — When It Matters</Eyebrow>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="font-display font-light mt-8 text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.02] tracking-[-0.02em] text-ink">
              Claims, handled by humans.
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-8 text-mute text-[19px] md:text-[21px] leading-[1.55] max-w-[520px]">
              When something goes wrong, you&rsquo;ll speak to a broker who knows
              your file. No queues, no scripts — a direct line, the same day.
            </p>
          </Reveal>
          <Reveal delay={3}>
            <div className="mt-10 grid grid-cols-2 gap-y-6 gap-x-8 max-w-[480px]">
              {[
                ["Same-day", "First contact"],
                ["Named broker", "On every file"],
                ["In-house", "Claims team"],
                ["UK only", "No outsourcing"],
              ].map(([h, sub]) => (
                <div key={h}>
                  <div className="font-display text-[20px] tracking-[-0.01em] text-ink">{h}</div>
                  <div className="font-mono text-[10.5px] tracking-[0.18em] uppercase text-mute mt-1">
                    {sub}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={4}>
            <a
              href="#"
              className="mt-12 inline-flex items-center gap-2 text-[15px] tracking-[0.02em] text-ink hover:text-gold-deep group"
            >
              <span className="border-b border-gold pb-0.5">Make a Claim</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
