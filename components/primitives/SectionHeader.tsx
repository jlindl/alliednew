import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

type Props = {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "center";
  tone?: "ink" | "paper";
  className?: string;
};

export function SectionHeader({
  index,
  eyebrow,
  title,
  lede,
  align = "left",
  tone = "ink",
  className = "",
}: Props) {
  const isPaper = tone === "paper";
  const titleColor = isPaper ? "text-paper" : "text-ink";
  const ledeColor = isPaper ? "text-paper/65" : "text-mute";
  const alignment = align === "center" ? "items-center text-center" : "items-start";

  return (
    <div className={`flex flex-col ${alignment} max-w-3xl ${className}`}>
      <Reveal>
        <Eyebrow tone={tone}>
          {index ? `${index} — ` : ""}{eyebrow}
        </Eyebrow>
      </Reveal>
      <Reveal delay={1}>
        <h2
          className={`font-display ${titleColor} mt-6 text-[clamp(2.25rem,4vw,4rem)] leading-[1.05] tracking-[-0.02em] font-light`}
        >
          {title}
        </h2>
      </Reveal>
      {lede && (
        <Reveal delay={2}>
          <p
            className={`${ledeColor} mt-6 text-[19px] md:text-[21px] leading-[1.55] max-w-xl`}
          >
            {lede}
          </p>
        </Reveal>
      )}
    </div>
  );
}
