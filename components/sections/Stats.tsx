import { Eyebrow } from "../primitives/Eyebrow";
import { Reveal } from "../primitives/Reveal";
import { CountUp } from "../primitives/CountUp";

const stats = [
  {
    value: <CountUp to={48} suffix="hr" className="font-display tabular-nums" />,
    label: "average claims acknowledgement",
  },
  {
    value: <CountUp to={20} suffix="+" className="font-display tabular-nums" />,
    label: "years average broker tenure",
  },
  {
    value: (
      <span className="font-display tabular-nums">
        £<CountUp to={2.4} decimals={1} />bn+
      </span>
    ),
    label: "client assets under cover",
  },
  {
    value: <CountUp to={97} suffix="%" className="font-display tabular-nums" />,
    label: "client retention, year on year",
  },
];

export function Stats() {
  return (
    <section className="bg-ink text-paper py-32 md:py-40 px-6 md:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-20">
          <div className="md:col-span-6">
            <Reveal>
              <Eyebrow tone="paper">04 — Track Record</Eyebrow>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="font-display font-light mt-8 text-[clamp(2.25rem,4.5vw,4.4rem)] leading-[1.02] tracking-[-0.02em] text-paper max-w-[640px]">
                Twenty years of quiet competence, in numbers.
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-5 md:col-start-8 self-end">
            <Reveal delay={2}>
              <p className="text-paper/55 text-[18px] leading-[1.6] max-w-[420px]">
                Reliability shows up over decades, not quarters. The figures
                below are how we keep score.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-14 md:gap-y-0 md:gap-x-8 border-t border-paper/10 pt-16">
          {stats.map((s, i) => (
            <Reveal delay={Math.min(4, i + 1) as 1 | 2 | 3 | 4} key={i}>
              <div className="flex flex-col gap-5">
                <div className="text-gold text-[clamp(2.6rem,5.6vw,5.4rem)] leading-[0.95] tracking-[-0.03em] font-light">
                  {s.value}
                </div>
                <div className="text-paper/65 text-[14px] leading-[1.5] max-w-[200px]">
                  {s.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={4}>
          <div className="mt-20 relative">
            <div className="h-px bg-gold w-full origin-left" />
            <div className="mt-5 flex items-center justify-between font-mono text-[10.5px] tracking-[0.2em] uppercase text-paper/40">
              <span>Source — Allied internal data, 2025</span>
              <span>Audited annually</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
