const cols = [
  {
    title: "Commercial",
    items: [
      "Contractors & Tradesmen",
      "Manufacturing & Wholesale",
      "Commercial Motor",
      "Professional Services",
      "Healthcare & Life Sciences",
      "Technology & Media",
      "Retail & Hospitality",
      "Real Estate & Property",
      "Transport & Logistics",
      "Energy & Utilities",
    ],
  },
  {
    title: "Personal",
    items: [
      "Motor Insurance",
      "Home Insurance",
      "Travel Insurance",
      "High-Net-Worth",
      "Landlord Cover",
    ],
  },
  {
    title: "Company",
    items: ["About Allied", "The Approach", "News & Insight", "Careers", "Contact"],
  },
];

export function Footer() {
  return (
    <footer id="contact" className="bg-ink text-paper pt-24 pb-10 px-6 md:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 pb-16">
          <div className="md:col-span-3">
            <div className="font-display text-[28px] tracking-[0.18em] flex items-center gap-3">
              ALLIED
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-gold" />
            </div>
            <p className="mt-6 text-paper/55 text-[14px] leading-[1.7] max-w-[260px]">
              Commercial insurance specialists. Tailored coverage, fast claims,
              expert support — based in Wigan, working across the UK.
            </p>
            <div className="mt-8 font-mono text-[11px] tracking-[0.14em] text-paper/40 uppercase">
              Authorised &amp; Regulated
            </div>
            <div className="mt-2 text-[13px] text-paper/70">
              FCA Reference 309497
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title} className="md:col-span-3">
              <div className="font-mono text-[11px] tracking-[0.14em] text-gold uppercase">
                {c.title}
              </div>
              <ul className="mt-6 space-y-3 text-[14.5px] text-paper/75">
                {c.items.map((it) => (
                  <li key={it}>
                    <a href="#" className="hover:text-gold transition-colors">
                      {it}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-paper/10 pt-10 grid grid-cols-1 md:grid-cols-12 gap-8 text-[13px] text-paper/55">
          <div className="md:col-span-4">
            <div className="font-mono text-[11px] tracking-[0.14em] text-paper/40 uppercase">
              Office
            </div>
            <p className="mt-3 leading-[1.7]">
              Allied Insurance Services Ltd<br />
              Wigan, Greater Manchester<br />
              United Kingdom
            </p>
          </div>
          <div className="md:col-span-4">
            <div className="font-mono text-[11px] tracking-[0.14em] text-paper/40 uppercase">
              Contact
            </div>
            <p className="mt-3 leading-[1.7]">
              <a href="tel:01942403370" className="hover:text-gold">01942 403370</a><br />
              <a href="mailto:hello@allied.co.uk" className="hover:text-gold">hello@allied.co.uk</a>
            </p>
          </div>
          <div className="md:col-span-4">
            <div className="font-mono text-[11px] tracking-[0.14em] text-paper/40 uppercase">
              Disclosure
            </div>
            <p className="mt-3 leading-[1.6] text-paper/45">
              Allied Insurance Services Ltd is authorised and regulated by the
              Financial Conduct Authority. Registered in England and Wales.
            </p>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-gold/40 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-[12px] text-paper/45">
          <div>© 2026 Allied Insurance Services Ltd. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-gold">Privacy</a>
            <a href="#" className="hover:text-gold">Terms</a>
            <a href="#" className="hover:text-gold" aria-label="LinkedIn">LinkedIn</a>
            <a href="#" className="hover:text-gold" aria-label="Twitter">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
