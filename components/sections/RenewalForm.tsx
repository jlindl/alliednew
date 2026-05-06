"use client";

import { useState, type FormEvent } from "react";
import { Eyebrow } from "../primitives/Eyebrow";
import { Reveal } from "../primitives/Reveal";

export function RenewalForm() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="news"
      aria-label="Renewal reminder"
      className="bg-paper py-32 md:py-40 px-6 md:px-12 dot-grid"
    >
      <div className="mx-auto max-w-[540px] text-center">
        <Reveal>
          <div className="inline-block">
            <Eyebrow>06 — Stay Ahead</Eyebrow>
          </div>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="font-display font-light mt-8 text-[clamp(2rem,3.6vw,3.4rem)] leading-[1.05] tracking-[-0.02em] text-ink">
            Get notified about your renewal.
          </h2>
        </Reveal>
        <Reveal delay={2}>
          <p className="mt-6 text-mute text-[17px] leading-[1.6] max-w-[440px] mx-auto">
            Not due for renewal yet? Leave your email and approximate renewal
            date — we&rsquo;ll be in touch when it&rsquo;s time.
          </p>
        </Reveal>

        <Reveal delay={3}>
          {submitted ? (
            <div className="mt-12 border border-hairline bg-paper-pure px-8 py-10">
              <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-gold-deep">
                Thank you
              </div>
              <div className="mt-4 font-display text-[24px] tracking-[-0.01em] text-ink">
                We&rsquo;ll be in touch.
              </div>
              <p className="mt-3 text-[14.5px] text-mute">
                One reminder, when it&rsquo;s time. Nothing else.
              </p>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              className="mt-12 flex flex-col gap-5 text-left"
            >
              <label className="block">
                <span className="font-mono text-[10.5px] tracking-[0.18em] uppercase text-mute">
                  Email
                </span>
                <input
                  type="email"
                  required
                  placeholder="you@company.co.uk"
                  className="mt-2 w-full bg-transparent border-b border-hairline focus:border-gold py-3 outline-none transition-colors text-[16px] text-ink placeholder:text-mute/55"
                />
              </label>
              <label className="block">
                <span className="font-mono text-[10.5px] tracking-[0.18em] uppercase text-mute">
                  Approximate renewal date
                </span>
                <input
                  type="date"
                  className="mt-2 w-full bg-transparent border-b border-hairline focus:border-gold py-3 outline-none transition-colors text-[16px] text-ink"
                />
              </label>
              <button
                type="submit"
                className="mt-6 self-start inline-flex items-center bg-ink text-paper px-7 py-3.5 rounded-full text-[14px] tracking-[0.02em] hover:bg-gold hover:text-ink transition-colors"
              >
                Notify me
              </button>
            </form>
          )}
        </Reveal>
        <Reveal delay={4}>
          <p className="mt-8 font-mono text-[10.5px] tracking-[0.18em] uppercase text-mute/70">
            We send one reminder. Nothing else.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
