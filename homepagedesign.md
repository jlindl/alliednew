# Allied Insurance — Homepage Design Specification

> **Purpose:** A blueprint for Claude Code to implement the new Allied Insurance homepage in an existing Next.js (App Router, TypeScript, Tailwind v4) project. The brief is to build the most visually aesthetic insurance site on the internet — professional, minimal, cinematic — with a white / gold / black palette and a scroll experience that feels like a journey.

---

## 1. Brand Foundation

### Who Allied Is
Allied Insurance Services Ltd is a UK commercial insurance specialist (FCA reference 309497, est. since 04319831 registration) headquartered in Wigan. Their proposition: **tailored coverage, fast claims, expert support** for businesses across ten core industries, plus high-value personal lines (motor, home, travel).

### Voice
- Confident, calm, exact. Not loud.
- Speaks to business owners and operations directors — busy people who care about precision.
- Minimal jargon. Sentences that do one job each.

### Tagline (hero)
> **Protecting Your Business With Confidence and Clarity**
> Allied delivers tailored coverage, fast claims, and expert support — so you can focus on what matters.

---

## 2. Visual Language

### Palette
Strict three-color system. No off-brand colors anywhere except imagery.

| Token | Hex | Usage |
|---|---|---|
| `--ink` | `#0A0A0A` | Body text, primary surfaces in dark sections, footer |
| `--paper` | `#FAFAF7` | Default page background — warm white, never pure `#FFF` |
| `--paper-pure` | `#FFFFFF` | Cards on tinted backgrounds only |
| `--gold` | `#C9A24B` | Primary accent — CTAs, underlines, dividers, micro-detail |
| `--gold-soft` | `#E8D9B0` | Hover states, gradient stops, subtle washes |
| `--gold-deep` | `#8C6E2A` | Hover-pressed, deep accents on light backgrounds |
| `--mute` | `#6B6B66` | Secondary text, captions |
| `--hairline` | `#E8E6DF` | Dividers, borders |

Use gold as a **jewel**, not a fill. The eye should land on it once per viewport.

### Typography
Pair a high-contrast editorial serif with a clean geometric sans. Both via `next/font`.

- **Display serif** — `Fraunces` (variable, opt-in optical size) or `Playfair Display`. Use for H1–H2, statement numbers, pull quotes.
- **Body sans** — `Inter` (variable). Body, UI, labels.
- **Mono accent** (optional, for section eyebrows) — `JetBrains Mono` at 12px uppercase tracked +0.12em.

Type scale (Tailwind tokens):
- Hero H1: `clamp(3.5rem, 7vw, 7rem)` / line-height 0.95 / letter-spacing -0.03em
- Section H2: `clamp(2.25rem, 4vw, 4rem)` / line-height 1.05 / letter-spacing -0.02em
- Eyebrow: 12px uppercase tracked
- Body: 17px / line-height 1.6
- Lede: 21–24px / line-height 1.5

### Spacing & Grid
- 12-column grid, 80px gutters at desktop, 24px on mobile.
- Section vertical rhythm: `py-32` desktop, `py-20` mobile. The space *is* the design.
- Max content width: `1440px`. Editorial hero allows full-bleed.

### Iconography & Detail
- No emoji, no clipart. Lucide outline icons at 1.25px stroke when needed.
- Hairline gold dividers: 1px, 32px wide, beneath eyebrow labels.
- Number sequencing for sections (`01 — Industries`, `02 — Approach`) in mono.

---

## 3. Imagery Direction

**Heavy use of photography is core to the brief.** Images carry the emotional weight; copy stays minimal.

### Sourcing
Curate 12–18 hero-grade photographs. Tone: cinematic, slightly desaturated, warm shadows, single source of light. Reference: FT Weekend, Aesop, Hermès editorial.

### Required image set (placeholders in `/public/images/`)
| Slot | Subject | Treatment |
|---|---|---|
| `hero-primary.jpg` | Industrial skyline at golden hour, or contractor on site at dawn | 16:9, dark crush in shadows, gold highlight retained |
| `industry-construction.jpg` | Architectural site, scaffold geometry | Tight crop |
| `industry-manufacturing.jpg` | Factory floor, controlled light | Long exposure feel |
| `industry-logistics.jpg` | Container yard from above | Symmetrical |
| `industry-professional.jpg` | Glass office, soft reflection | Cool but warm-tinted |
| `industry-healthcare.jpg` | Hospital corridor, depth | Quiet |
| `industry-tech.jpg` | Server hall or studio | Geometric |
| `industry-retail.jpg` | Boutique interior at twilight | Warm |
| `industry-realestate.jpg` | Building facade, low-angle | Strong line |
| `industry-energy.jpg` | Wind turbine or refinery, dusk | Wide |
| `industry-transport.jpg` | Fleet vehicle in motion | Motion blur |
| `claims-portrait.jpg` | Allied team member, half-light portrait | Editorial |
| `texture-paper.jpg` | Paper / linen macro for section transitions | Subtle |

All images should have a `.webp` variant. Use `next/image` with `priority` only on the hero. Add a 1px gold border or 4px gold corner mark on hover for cards.

---

## 4. Animation Philosophy — "The Scroll Is the Story"

The page should feel like turning the pages of an editorial magazine. Every section should reward the scroll.

### Libraries to install
```bash
npm install motion lenis @studio-freight/hamo gsap
```

- **Motion (Framer Motion v11+)** — entrance animations, layout transitions, gestures.
- **Lenis** — smooth scroll wrapper at the root. Slightly damped (`lerp: 0.08`).
- **GSAP + ScrollTrigger** — pinned sections, scrubbed reveals, parallax.

### Global rules
1. **Never animate on every scroll** — animate once, on enter. Use `whileInView={{ once: true }}` and `viewport={{ margin: "-15%" }}`.
2. **Easing:** custom cubic-bezier `[0.22, 1, 0.36, 1]` (a refined ease-out). Define as `ease-allied` in Tailwind.
3. **Durations:** 0.6–1.2s for content reveals. Anything shorter feels janky in editorial pacing.
4. **Stagger:** `0.06s` between sibling items. Never more than `0.12s`.
5. **Respect `prefers-reduced-motion`** — fall back to opacity-only fade. Wrap motion components in a custom `<Motion>` that reads the media query.

### React Bits components to source from `reactbits.dev`
Reference the site for code; copy into `/components/reactbits/`. Recommended picks:

| React Bits component | Where it goes | Why |
|---|---|---|
| **SplitText** (Text Animations) | Hero H1 | Word-by-word reveal, gold underline draws on the final word |
| **GradientText** | Hero accent word ("Confidence") | Subtle gold sweep |
| **BlurText** | Section H2s | Letters defocus → focus on enter |
| **ScrollFloat** or **ScrollReveal** | Body paragraphs | Editorial drift-up |
| **CircularGallery** | Industries showcase (alternative layout) | Cinematic carousel |
| **CardSwap** | "Our Approach" three-step | Layered depth |
| **Marquee** / **InfiniteScroll** | Trust bar (insurer partners, FCA badge) | Calm horizontal motion |
| **CountUp** | Stats section ("£2.4bn assets covered", "48hr claims response") | Anchors trust |
| **Magnet** or **TiltedCard** | Industry cards | Subtle hover gravity |
| **Aurora** or **Silk** background | Footer or CTA section | Animated gold haze |
| **DotGrid** background | Hero or "Approach" section | Editorial texture |

Do not stack more than two React Bits components per section. Restraint is the brand.

---

## 5. Page Structure — Section by Section

The homepage is a **nine-act sequence**. Each section has one purpose and a single visual idea.

---

### 00 — Loader (0.8s, only on first visit)
Black screen. Gold word-mark `ALLIED` draws in via SVG stroke. Curtain wipes upward to reveal hero.
*Component:* custom, GSAP timeline.
*Skip:* `sessionStorage` check so it doesn't repeat within the session.

---

### 01 — Navigation (sticky, glass)
- Left: `ALLIED` wordmark (custom SVG, gold + ink).
- Center: `Services` · `Industries` · `Claims` · `News` · `Contact`.
- Right: `01942 403370` (mono, small) · **Get a Quote** (gold pill button).
- Background: blurred paper at `rgba(250,250,247,0.7)` with `backdrop-blur-xl` once scrolled. Transparent at top.
- A 1px gold underline animates across the active link on hover (left→right, 300ms).

---

### 02 — Hero
**Layout:** Full-viewport, two-row split.

- **Top 60%** — Cinematic hero image (`hero-primary.jpg`) with a vertical gradient from transparent to `--ink` at the bottom 30%. Gentle Ken-Burns zoom (1.0 → 1.05 over 14s, infinite).
- **Bottom 40%** — Paper background. Eyebrow `01 — COMMERCIAL INSURANCE SPECIALISTS`. Headline (SplitText, serif, ink color):

  > Protecting Your Business With **Confidence**\* and Clarity.

  *(\*the word "Confidence" uses GradientText with gold sweep.)*

- **Lede** (sans, mute): "Allied delivers tailored coverage, fast claims, and expert support — so you can focus on what matters."
- **CTAs:** primary `Get a Quote` (gold fill, ink text) · secondary `Explore Services` (ink underline).
- **Scroll cue** at bottom-center: thin gold vertical line (1px × 40px) with a slow gold dot descending inside it on a 2.4s loop.

**Animation:** SplitText runs on mount. Image appears via 800ms scale-in from 1.08 to 1.0 with opacity 0 → 1.

---

### 03 — Trust Bar
A quiet horizontal strip directly beneath the hero — `py-10` only.
- Left label (mono): `AUTHORISED & REGULATED`
- Center: FCA badge · Lloyd's broker badge · BIBA membership · ISO 9001 (logos in `--mute`, hover restores full color).
- A slow Marquee at low opacity (0.5) — never seizes attention.

---

### 04 — Industry Reel ("Specialised Insurance Solutions")
**The keystone visual moment.**

- **Eyebrow:** `02 — INDUSTRY EXPERTISE`
- **H2 (BlurText):** "Specialised insurance, across ten industries."
- **Lede:** "Decades of combined experience. Cover written for the specific risks and regulatory shape of your sector."

**Layout:** A pinned, horizontally-scrolling reel. As the user scrolls vertically, ten full-bleed industry panels slide horizontally. Each panel:
- Left: industry photograph (full height of section).
- Right: industry name (serif, large), one-sentence description, gold `Learn more →` link.
- Tiny mono index in the corner: `01 / 10`, `02 / 10`...

**The ten industries** (copy adapted from the current site):
1. **Contractors & Tradesmen** — Cover and pragmatic risk management for builders, sub-contractors, and trade specialists.
2. **Manufacturing & Wholesale** — Property, plant, stock, and product liability for industrial operations.
3. **Commercial Motor** — Fleet, courtesy, and commercial vehicle programs across all weights.
4. **Professional Services** — Indemnity for architects, engineers, accountants, and consultancies.
5. **Healthcare & Life Sciences** — Clinical liability, medical malpractice, and sector-specific risk.
6. **Technology & Media** — Cyber, IP, and professional indemnity for tech and creative firms.
7. **Retail & Hospitality** — Stock, premises, public liability, and BI cover.
8. **Real Estate & Property** — Portfolios, landlords, and property-owners cover.
9. **Transport & Logistics** — Goods in transit, fleet, and warehousing risk.
10. **Energy & Utilities** — Asset, liability, and operational protection for energy firms.

**Animation:** GSAP ScrollTrigger pin. A 1px gold progress line at the bottom of the section fills as the reel advances (0% → 100%). Each panel's image has a subtle parallax (translateX at 0.85x scroll speed).

**Mobile fallback:** vertical stack of full-width industry cards, each with image at top and copy below, using the same parallax on `y` axis.

---

### 05 — The Allied Approach (three-step, CardSwap)
- **Eyebrow:** `03 — HOW WE WORK`
- **H2:** "A practiced method, not a sales process."
- **Layout:** Right column holds a CardSwap stack of three cards (image-led). Left column holds the three numbered steps that scroll-tie to the active card.

| Step | Title | Body |
|---|---|---|
| 01 | **Listen** | We start with your operations. Your sector, your contracts, your exposure — mapped before we mention a premium. |
| 02 | **Place** | Access to the full UK commercial market and Lloyd's. We negotiate terms, not just prices. |
| 03 | **Stand by** | Claims handled in-house. A direct line to a named broker. Renewals reviewed annually as standard. |

**Animation:** Active step's number animates from `--mute` to `--gold`; a gold underline draws beneath the active title. CardSwap cycles in time with scroll position via `useScroll` from Motion.

---

### 06 — Stats / Proof
A breath-out section. Black background (`--ink`), white type, gold numbers.

Four CountUp stats in a 4-col grid (2-col on mobile):
- **48hr** average claims acknowledgement
- **20+** years average broker tenure
- **£2.4bn+** of client assets under cover
- **97%** client retention, year on year

Below: a small mono label `SOURCE: ALLIED INTERNAL DATA, 2025`. (If exact figures are unavailable, leave as TODO comments — do not invent numbers in production.)

**Animation:** Numbers count once on enter. A thin gold horizontal line draws across the section width below the grid (1.2s, eased).

---

### 07 — Claims Promise (editorial portrait)
- **Layout:** 50/50 split. Left: portrait image (`claims-portrait.jpg`) with 4:5 aspect, soft gold corner mark. Right: editorial copy.
- **Eyebrow:** `04 — WHEN IT MATTERS`
- **H2 (serif, large):** "Claims, handled by humans."
- **Body:** "When something goes wrong, you'll speak to a broker who knows your file. No queues, no scripts — a direct line, the same day."
- **CTA:** `Make a Claim →` (gold underline link, no button).

**Animation:** Image fades in with a slight upward drift (`y: 40 → 0` over 1s). Copy uses ScrollReveal stagger.

---

### 08 — Renewal Reminder (utility moment)
A small, calm form section — paper background, single column, max-width 540px, centered.
- **Eyebrow:** `05 — STAY AHEAD`
- **H2:** "Get notified about your renewal."
- **Body:** "Not due for renewal yet? Leave your email and approximate renewal date — we'll be in touch when it's time."
- **Form fields:** email (required) · renewal date (optional date picker, gold accent on focus). Submit button: `Notify me`.
- **Microcopy below:** "We send one reminder. Nothing else."

---

### 09 — Final CTA + Footer
**CTA block (full-bleed, animated background):**
- Aurora or Silk background in muted gold/black, animating slowly (10s+ loop, opacity ≤ 0.4).
- Large serif H2 (centered): "Let's talk about your cover."
- Two CTAs: `Get a Quote` (gold) · `Schedule a Consultation` (outline).

**Footer:**
- 4-column grid: Commercial · Personal · Company · Contact.
- Copy lifted directly from current site footer (Commercial Products list, Personal Products list, FCA disclosure, registered address, telephone, email).
- Bottom row: copyright `© 2026 Allied Insurance Services` · privacy link · social icons (LinkedIn primary, Twitter, Facebook in `--mute`).
- A final 1px gold hairline above the bottom row.

---

## 6. Technical Implementation Notes

### File structure
```
app/
  layout.tsx              # fonts, Lenis provider, metadata
  page.tsx                # composes sections
  globals.css             # Tailwind v4 @theme tokens, base resets
components/
  layout/
    Nav.tsx
    Footer.tsx
    SmoothScroll.tsx      # Lenis wrapper
    Loader.tsx
  sections/
    Hero.tsx
    TrustBar.tsx
    IndustryReel.tsx      # GSAP pinned horizontal scroll
    Approach.tsx
    Stats.tsx
    ClaimsPromise.tsx
    RenewalForm.tsx
    FinalCta.tsx
  reactbits/              # copied from reactbits.dev
    SplitText.tsx
    GradientText.tsx
    BlurText.tsx
    CardSwap.tsx
    CountUp.tsx
    Marquee.tsx
    Aurora.tsx
  primitives/
    Button.tsx            # gold + outline variants
    Eyebrow.tsx            # mono uppercase label with gold rule
    SectionHeader.tsx
lib/
  motion.ts               # shared variants, easing constants
  cn.ts
public/
  images/                 # all hero + industry photography
  fonts/                  # if self-hosting
```

### Tailwind v4 setup (in `globals.css`)
```css
@import "tailwindcss";

@theme {
  --color-ink: #0A0A0A;
  --color-paper: #FAFAF7;
  --color-paper-pure: #FFFFFF;
  --color-gold: #C9A24B;
  --color-gold-soft: #E8D9B0;
  --color-gold-deep: #8C6E2A;
  --color-mute: #6B6B66;
  --color-hairline: #E8E6DF;

  --font-display: "Fraunces", ui-serif, Georgia, serif;
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;

  --ease-allied: cubic-bezier(0.22, 1, 0.36, 1);
}
```

### Performance budget
- LCP < 2.0s. Hero image must be `priority`, served as AVIF/WebP, max 200KB at 1920w.
- Lenis only on `(pointer: fine)` — disable on touch to preserve native scroll.
- Lazy-load every section below the fold via dynamic imports with `{ ssr: true }`.
- GSAP ScrollTrigger registered in a single `useGSAP` hook per component, cleaned up on unmount.

### Accessibility (non-negotiable)
- Color contrast: all body text passes WCAG AA on paper. Gold-on-paper used for ≥18px text only.
- Every animation respects `prefers-reduced-motion` — collapse to opacity fades.
- IndustryReel must have a non-pinned `<details>`-style fallback that exposes all ten industries to keyboard and screen reader users without scroll-jacking.
- Form fields have visible labels. Date picker keyboard-navigable.
- Skip-to-content link at the top.

### SEO
- Metadata in `layout.tsx`: title `Allied Insurance — Commercial Insurance Specialists`, description from current site (`Specialist insurance and risk solutions by Allied Insurance.`).
- Open Graph image: a 1200×630 export of the hero composition.
- Schema.org `InsuranceAgency` JSON-LD with FCA reference, registered address, phone.
- Real anchors and headings — animated text must still be semantic HTML, not divs.

---

## 7. Build Order (recommended for Claude Code)

1. Tokens, fonts, globals, Lenis wrapper, Nav, Footer.
2. Hero (static first, then SplitText + GradientText).
3. Section primitives (`Eyebrow`, `SectionHeader`, `Button`).
4. Stats and ClaimsPromise — simpler scroll reveals to validate the motion system.
5. Approach (CardSwap).
6. IndustryReel — last, because it's the most complex. Build the mobile vertical version first, then layer the desktop pinned horizontal scroll.
7. RenewalForm + FinalCta + Loader.
8. Pass: accessibility, reduced-motion, Lighthouse, image optimization.

---

## 8. What Success Looks Like

- A first-time visitor scrolls the whole page without thinking about it — and at the end, remembers a feeling, not a feature list.
- Gold appears maybe nine times across the entire page. Never twice in the same viewport.
- Every section has white space you could swim in.
- A competitor screenshotting the page should not be able to tell which CMS or framework built it.
- Lighthouse ≥ 95 across the board, even with the animation work.

---

*End of spec. Build with restraint — the brief is "expensive, not loud."*