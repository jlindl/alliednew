import type { ReactNode } from "react";

export function Eyebrow({
  children,
  tone = "ink",
}: {
  children: ReactNode;
  tone?: "ink" | "paper";
}) {
  return (
    <div
      className={`font-mono-eyebrow eyebrow-rule ${
        tone === "paper" ? "text-paper/70" : "text-mute"
      }`}
    >
      {children}
    </div>
  );
}
