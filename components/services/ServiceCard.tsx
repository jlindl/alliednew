"use client";

import Image from "next/image";
import Link from "next/link";
import type { Service } from "../../lib/services";

const sizeClasses: Record<Service["size"], string> = {
  L: "md:col-span-12 lg:col-span-6",
  M: "md:col-span-6 lg:col-span-4",
  S: "md:col-span-6 lg:col-span-3",
};

const heightClass = "h-[440px] md:h-[420px]";

export function ServiceCard({
  service,
  delayMs = 0,
}: {
  service: Service;
  delayMs?: number;
}) {
  const sz = service.size;

  return (
    <Link
      href={`/services/${service.slug}`}
      style={{ animationDelay: `${delayMs}ms` }}
      className={`card-mount group relative ${sizeClasses[sz]} ${heightClass} bg-paper-pure border border-hairline overflow-hidden transition-[transform,box-shadow,opacity] duration-500 ease-allied hover:-translate-y-1.5 hover:shadow-[0_22px_44px_-22px_rgba(10,10,10,0.18),0_2px_0_var(--color-hairline)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold`}
      aria-label={`${service.title} — ${service.shortDescription}`}
    >
      <span
        aria-hidden="true"
        className="absolute top-2.5 right-2.5 w-3.5 h-3.5 border-t border-r border-gold transition-all duration-500 ease-allied group-hover:w-5 group-hover:h-5 z-20"
      />
      <span
        aria-hidden="true"
        className="absolute top-3 left-3 font-mono text-[10px] tracking-[0.22em] uppercase text-paper/85 z-20 drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]"
      >
        {String(service.index).padStart(2, "0")} / 18
      </span>

      {sz === "L" ? (
        <div className="flex h-full">
          <div className="relative w-1/2 h-full overflow-hidden bg-ink">
            <Image
              src={service.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover transition-transform duration-700 ease-allied group-hover:scale-[1.045]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(120deg, rgba(10,10,10,0.0) 0%, rgba(10,10,10,0.0) 60%, rgba(10,10,10,0.35) 100%)",
              }}
            />
          </div>
          <div className="w-1/2 p-7 lg:p-8 flex flex-col gap-4 justify-between">
            <div className="flex flex-col gap-4">
              <div className="font-mono text-[10.5px] tracking-[0.18em] uppercase text-gold-deep">
                {service.eyebrow}
              </div>
              <h3 className="font-display font-light text-[22px] lg:text-[26px] leading-[1.08] tracking-[-0.02em] text-ink">
                <span className="relative inline-block">
                  {service.title}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 -bottom-1 h-px bg-gold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-allied w-12"
                  />
                </span>
              </h3>
              <p className="text-[14px] leading-[1.55] text-mute">
                {service.shortDescription}
              </p>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-hairline">
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-mute pt-3">
                Read more
              </span>
              <span
                aria-hidden="true"
                className="text-gold transition-transform duration-300 group-hover:translate-x-1 pt-3"
              >
                →
              </span>
            </div>
          </div>
        </div>
      ) : sz === "M" ? (
        <div className="flex flex-col h-full">
          <div className="relative w-full overflow-hidden bg-ink" style={{ flex: "1 1 60%" }}>
            <Image
              src={service.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 33vw, 50vw"
              className="object-cover transition-transform duration-700 ease-allied group-hover:scale-[1.045]"
            />
          </div>
          <div className="p-5 lg:p-6 flex flex-col gap-2 justify-between" style={{ flex: "0 0 40%" }}>
            <div className="flex flex-col gap-2">
              <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-gold-deep">
                {service.eyebrow}
              </div>
              <h3 className="font-display font-light text-[19px] lg:text-[22px] leading-[1.1] tracking-[-0.01em] text-ink">
                {service.title}
              </h3>
              <p className="text-[13px] leading-[1.5] text-mute line-clamp-2">
                {service.shortDescription}
              </p>
            </div>
            <div className="flex items-center justify-between mt-1">
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-mute">
                Read more
              </span>
              <span
                aria-hidden="true"
                className="text-gold transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative h-full overflow-hidden">
          <Image
            src={service.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-cover transition-transform duration-700 ease-allied group-hover:scale-[1.045]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(10,10,10,0.0) 0%, rgba(10,10,10,0.35) 50%, rgba(10,10,10,0.85) 100%)",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 p-5 flex flex-col gap-2.5">
            <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-gold/90">
              {service.eyebrow}
            </div>
            <h3 className="font-display font-light text-[19px] md:text-[21px] leading-[1.12] tracking-[-0.01em] text-paper">
              {service.title}
            </h3>
            <div className="flex items-center justify-between mt-1">
              <span className="font-mono text-[9.5px] tracking-[0.2em] uppercase text-paper/55">
                Read more
              </span>
              <span
                aria-hidden="true"
                className="text-gold transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </div>
          </div>
        </div>
      )}
    </Link>
  );
}
