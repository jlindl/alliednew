import type { ComponentProps, ReactNode } from "react";

type Variant = "gold" | "outline" | "underline";

type Props = {
  variant?: Variant;
  children: ReactNode;
  className?: string;
} & ComponentProps<"a">;

const base =
  "inline-flex items-center justify-center text-[14px] tracking-[0.02em] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]";

const variants: Record<Variant, string> = {
  gold:
    "bg-gold text-ink px-7 py-3.5 rounded-full hover:bg-gold-deep hover:text-paper",
  outline:
    "border border-ink/80 text-ink px-7 py-3.5 rounded-full hover:bg-ink hover:text-paper",
  underline:
    "text-ink relative pb-1 after:absolute after:left-0 after:right-0 after:bottom-0 after:h-px after:bg-ink hover:after:bg-gold hover:text-gold-deep",
};

export function Button({
  variant = "gold",
  children,
  className = "",
  ...rest
}: Props) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
      {variant === "underline" && (
        <span aria-hidden className="ml-1.5">→</span>
      )}
    </a>
  );
}
