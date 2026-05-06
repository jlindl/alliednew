"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "/services", label: "Services" },
  { href: "/polished", label: "Cleaning" },
  { href: "/#claims", label: "Claims" },
  { href: "/#news", label: "News" },
  { href: "/#contact", label: "Contact" },
];

function Logo({ tone = "ink" }: { tone?: "ink" | "paper" }) {
  const color = tone === "paper" ? "#FAFAF7" : "#0A0A0A";
  return (
    <span
      className="font-display inline-flex items-center gap-2 text-[15px] tracking-[0.32em] leading-none select-none"
      style={{ color }}
      aria-label="Allied"
    >
      ALLIED
      <span
        aria-hidden="true"
        className="inline-block w-[5px] h-[5px] rounded-full bg-gold"
      />
    </span>
  );
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const tone: "ink" | "paper" = scrolled ? "ink" : "paper";
  const linkColor = scrolled
    ? "text-ink/85 hover:text-ink"
    : "text-paper/80 hover:text-paper";
  const phoneColor = scrolled
    ? "text-mute hover:text-ink"
    : "text-paper/55 hover:text-paper";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-allied ${
        scrolled
          ? "bg-paper/75 backdrop-blur-xl border-b border-hairline"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 h-[72px] flex items-center justify-between">
        <Link href="/" className="flex items-center" aria-label="Allied home">
          <Logo tone={tone} />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-9 text-[13.5px] tracking-[0.04em]"
        >
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={`nav-link ${linkColor}`}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <a
            href="tel:01942403370"
            className={`hidden lg:inline-block font-mono text-[12px] tracking-[0.08em] ${phoneColor}`}
          >
            01942 403370
          </a>
          <Link
            href="/services#quote"
            className="inline-flex items-center bg-gold text-ink px-5 py-2.5 rounded-full text-[13px] tracking-[0.02em] hover:bg-gold-deep hover:text-paper transition-colors"
          >
            Get a Quote
          </Link>
        </div>
      </div>
    </header>
  );
}
