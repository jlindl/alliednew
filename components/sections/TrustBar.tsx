const badges = [
  "FCA Authorised",
  "Lloyd's Broker",
  "BIBA Member",
  "ISO 9001",
  "Cyber Essentials",
  "Chartered Insurer",
];

export function TrustBar() {
  return (
    <section
      aria-label="Authorised and regulated"
      className="border-y border-hairline bg-paper"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 py-10 flex flex-col md:flex-row md:items-center gap-8 md:gap-16">
        <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-mute shrink-0">
          Authorised &amp; Regulated
        </div>
        <div className="relative flex-1 overflow-hidden mask-fade">
          <div className="marquee opacity-60 hover:opacity-95 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]">
            {[...badges, ...badges].map((b, i) => (
              <div
                key={`${b}-${i}`}
                className="flex items-center gap-3 px-10 shrink-0"
              >
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-gold" />
                <span className="font-display text-[18px] tracking-[0.04em] text-ink/70">
                  {b}
                </span>
              </div>
            ))}
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-paper to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-paper to-transparent"
          />
        </div>
      </div>
    </section>
  );
}
