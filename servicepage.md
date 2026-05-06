# Allied Insurance — Services Page Design Specification

> **Route:** `/services`
> **Goal:** Lead-gen. Every service ends in a quote CTA.
> **Structural concept:** A living grid that breathes, filters, and reorganizes — Commercial / Personal split with tabs.
> **The brief:** Make a list of 17 services feel like a curated exhibition, not a sitemap.

---

## 1. The Big Idea — "The Vault"

Insurance broker services pages are universally awful. They're either a bullet list or a wall of identical icon-cards. We're doing the opposite.

Picture a private archive — a curator's wall of ledger cards, each one a service Allied writes cover for. The cards are alive: they breathe at rest, react to your cursor, and fluidly reorganize when you filter. There's no scroll-jank, no forced storytelling — the user is in control, but every interaction is rewarded with a small piece of cinema.

The page has **three states** that flow into each other:

1. **At rest** — A masonry-style asymmetric grid. Cards have varying sizes (1×1, 2×1, 1×2). Each holds a photograph, a service name, and a hairline gold detail. The grid quietly breathes — micro-parallax on mouse move, a faint ambient drift.
2. **Filtering** — When the user picks a tab or filter, cards animate to new positions using FLIP. Filtered-out cards drift up and fade. Filtered-in cards land into place. The grid never "snaps" — everything is on a 600ms eased curve.
3. **Hovering / Focused** — A card under the cursor lifts, dims its neighbors, reveals an expanded preview with a secondary image, a one-line description, and a `Get a Quote →` link. ESC or click-outside collapses it.

---

## 2. Page Structure — Four Acts

```
┌──────────────────────────────────────────┐
│  01  HERO                                │  full-bleed editorial moment
├──────────────────────────────────────────┤
│  02  TABS + FILTER BAR (sticky)          │  Commercial · Personal · search
├──────────────────────────────────────────┤
│  03  THE VAULT (living grid)             │  the keystone
├──────────────────────────────────────────┤
│  04  CONSULTATION CTA + FOOTER           │  page-level conversion
└──────────────────────────────────────────┘
```

---

### 01 — Hero

A shorter hero than the homepage (60vh, not 100vh) — this page exists to convert, not to introduce.

**Layout:** Full-bleed dark composition. Single layered scene, identical photographic treatment to homepage hero (cinematic, gold-toned, dark left → bright right gradient overlay, film grain at 0.04 opacity).

**Subject of hero image:** A library, archive, or vault interior at golden hour. Long shadows, brass detail, leather. Suggests "curated, considered, kept safe." Reference: Reform Club library, V&A National Art Library, or simply a wall of ledger drawers in low light.

**Content (left-aligned, vertically centered):**

- Eyebrow: `02 — INSURANCE SERVICES` in mono gold with the 24px gold rule.
- H1 (serif, white):
  > Seventeen specialisms. **One** broker.
  - The word "One" uses the gold gradient sweep.
  - `clamp(2.75rem, 5.5vw, 5.5rem)`.
- Lede (white at 72% opacity, max-width 540px, 19px / 1.55):
  > From a self-employed sub-contractor to a corporate energy firm — Allied writes cover for the specific shape of your business. Browse the full archive.
- CTA row: `Request a Quote →` (gold pill) · `Speak to a Broker` (ghost link with animated underline).

**Corner details (the expensive cues, identical pattern to homepage):**
- Top-right: `EST. WIGAN · UNITED KINGDOM · FCA 309497`
- Bottom-left: scroll cue (mono "BROWSE", 1px × 56px gold line, descending dot loop).
- Bottom-right: live count `17 SERVICES · UPDATED MAY 2026` (mono, white at 50%).

**Load sequence:** Same four-beat choreography as homepage hero. Total 2.0s (slightly faster — this is a return visitor's page).

---

### 02 — Tabs + Filter Bar (sticky)

A discreet but powerful control row that becomes sticky once the user scrolls past the hero. Sits at the top of the viewport with a 1px gold hairline beneath it.

**Layout (single row, max-width 1440px, paper background, py-6):**

```
[ COMMERCIAL ·  PERSONAL ]                [ Search services... ]    [ 14 of 17 visible ]
```

**Left — primary tabs:**
- Two tabs: `Commercial` (default active) · `Personal`.
- Active tab: serif, ink color, with a 1px gold underline (animates in on switch — `scaleX(0) → scaleX(1)` from left, 400ms ease-allied).
- Inactive tab: mute color, no underline. Hovering an inactive tab lifts it slightly (`y: -2`).
- The underline morphs between tabs using Motion's `layoutId` — it slides smoothly from one tab to the other rather than disappearing and reappearing.
- Below the tabs, a tiny mono indicator: `14 SERVICES` / `3 SERVICES` — the count animates as a CountUp when the tab changes.

**Center — secondary chips (Commercial tab only, contextual):**
A row of small filter chips that appear ONLY on the Commercial tab. Pill-shaped, 32px tall, hairline border, mono uppercase 11px:

`ALL` · `SME` · `CORPORATE` · `BY INDUSTRY ▾`

The `BY INDUSTRY ▾` opens a dropdown with the ten industry verticals (Construction, Manufacturing, Logistics, Professional Services, Healthcare, Tech & Media, Retail & Hospitality, Real Estate, Energy & Utilities, Transport).

Active chip: ink fill, paper text. Inactive: hairline border, ink text. Transitions are 200ms.

**Right — search field:**
- Inline text input, no button — debounced fuzzy search.
- 280px wide. Hairline border, gold border on focus (`outline-none ring-1 ring-gold`).
- Placeholder: `Search 17 services...` Updates dynamically (`Search 14 commercial services...`).
- A small `⌘K` chip on the right edge of the field — opens the same search as a Cmd-K modal for power users. (Optional but adds polish.)

**Right edge — count indicator:**
Mono caption `14 OF 17 VISIBLE` that animates whenever the filter changes (CountUp on the visible number).

**Sticky behavior:**
- The bar pins to the top of the viewport once it would otherwise scroll out.
- When pinned, paper background gets `backdrop-blur-xl` and `rgba(250,250,247,0.85)` so content scrolls beneath it.
- Add a subtle drop shadow only when pinned (`shadow-[0_1px_0_var(--hairline),0_8px_24px_rgba(10,10,10,0.04)]`).

---

### 03 — The Vault (the living grid) ⭐

This is the page. Everything else supports it.

**Container:**
- Max-width 1440px, paper background, `py-20`.
- Section eyebrow: `THE ARCHIVE` (mono, gold, with rule).
- Section H2 (serif, ink, large): "Pick the cover. We'll handle the rest."
- A single line of body copy beneath: "Each service is written by a named broker. No call centres, no scripts."

#### 3.1 — Grid layout

**Asymmetric masonry.** Not a uniform 3-column. Card sizes vary based on a service's "weight" (how flagship it is for Allied).

Three card sizes:
- **L (2×2)** — flagship services. Larger photo, larger title, the eyebrow shows. ~3 of these per tab.
- **M (2×1, wide)** — secondary services. Photo on left half, copy on right.
- **S (1×1)** — long-tail services. Compact, photo dominates, title overlaid bottom-left.

Layout uses CSS Grid with explicit `grid-template-areas` for desktop (12 columns) and a single column on mobile. Use a library like `react-stack-grid` or implement with CSS Grid + `grid-auto-flow: dense` so smaller cards fill gaps left by larger ones.

**Recommended desktop layout for Commercial tab (14 services, default order):**

```
┌─────────────┬─────────────┬───────────┐
│   L (4col)  │   L (4col)  │  S (4col) │
│  Contractors│  Corporate  │  Public   │
│             │  Insurance  │  Liability│
├─────────────┴─────┬───────┴───────────┤
│   M (6col)        │   M (6col)        │
│   Manufacturing   │   Tradespeople    │
├───────────────────┴───────────────────┤
│   S (3col) │ S (3col) │ S (3col)│ S (3col)│
│   Retail   │ Logistics│ Healthcare│ Tech &│
│            │          │           │ Media │
├──────────────────────────┬─────────────┤
│   M (6col) Real Estate    │ S (3col)   │
│                           │ Prof.      │
│                           │ Indemnity  │
├───────────────────────────┴────┬───────┤
│   M (6col) Energy & Utilities  │  S    │
│                                │ Self- │
│                                │ Empl. │
└────────────────────────────────┴───────┘
```

The exact layout is a curatorial choice — Claude Code should treat the L/M/S assignments as data and let the grid place them naturally with `grid-auto-flow: dense`.

#### 3.2 — Card anatomy

Every card is a `<Link>` element (full card clickable, routes to `/services/[slug]`).

**At rest:**
- Background: paper-pure (`#FFFFFF`).
- 1px hairline border (`var(--hairline)`).
- A 12px gold corner mark in the top-right (just an L-shaped bracket, 1px stroke, gold).
- Photographic image fills the top portion (L: 60% of card height, M: full left half, S: full background with overlay).
- Eyebrow (mono mute): the service category, e.g. `LIABILITY · SME` or `CORPORATE · MANUFACTURING`.
- Title (serif, ink): the service name. Size scales with card size.
- For L cards only: a one-sentence description in mute body.
- Bottom-right: a small `→` arrow icon (gold), 16px, with a 24px gold underline beneath the title that draws on hover (`scaleX(0) → scaleX(1)` from left, 400ms).
- The card's index number in mono, top-left: `04 / 17`.

**At hover (a card on the grid):**
- The hovered card lifts: `y: -6`, scale `1.0 → 1.015`, shadow grows from `0 1px 0` to `0 12px 32px rgba(10,10,10,0.08)`.
- Other cards in the same row dim slightly: `opacity: 1.0 → 0.6` over 300ms.
- The hovered card's image performs a subtle zoom: `scale(1.0) → scale(1.05)` over 600ms.
- The gold corner bracket extends: `12px → 20px` legs.
- Cursor inside the card becomes a custom cursor: a small gold disc with `VIEW` in mono inside.

**On click (or focus + Enter):**
The card transitions to an **expanded inline preview** rather than navigating immediately. Use Motion's `layoutId` so the card morphs in place — it grows, content fades in, and a backdrop dims the rest of the page.

Expanded preview content:
- Hero image (the same photo, larger, with parallax on mouse move).
- Full eyebrow + service title.
- A 2-3 sentence description of the cover.
- Three bullet "what's included" lines (icon + label).
- Two CTAs: **`Get a Quote →`** (gold pill, primary) · `Read Full Page →` (ghost, navigates to `/services/[slug]`).
- A close `✕` in the top-right.
- ESC, click-outside, or close-button dismisses with the reverse animation.

This pattern is critical: it keeps the user on the grid (preserving filter/scroll state) while delivering the lead-gen CTA without a full route change. Power users can still navigate to the full page.

#### 3.3 — The breathing animation (subtle, ambient)

When idle for >2s with no user input, cards have a barely-there ambient motion:
- Each card oscillates `y: 0 → -1.5px → 0` on a 4–6s loop, **offset by random delays** so the grid undulates rather than pulsing in unison.
- This stops the moment the cursor enters the grid.
- Disabled with `prefers-reduced-motion`.

#### 3.4 — Filter transitions (FLIP)

When the user changes tab, chip, or search query:

1. Compute the next set of visible cards and their target positions.
2. Cards being removed: `opacity: 1 → 0`, `y: 0 → -16`, 400ms. Stagger 30ms.
3. Cards staying: animate to new positions using Motion's `layout` prop — Motion's auto-FLIP handles this. 600ms with `ease-allied`.
4. Cards being added: appear at their new position with `opacity: 0 → 1`, `y: 16 → 0`, 500ms. Stagger 40ms, starts 200ms after stays begin.

The whole transition feels like a hand reorganizing tarot cards on a velvet table — fluid, deliberate, never abrupt.

#### 3.5 — The "vault index" detail

To the right of the grid (only on screens wider than 1280px), a thin vertical rail in mono:

```
01  CONTRACTORS & TRADESMEN
02  PROFESSIONAL INDEMNITY
03  PUBLIC LIABILITY
04  RETAIL & SHOPS
05  TRADESPEOPLE
06  CORPORATE INSURANCE
07  CORPORATE MANUFACTURING
...
```

Each line is 11px mono, mute color, hairline divider between lines. As the user scrolls, the line corresponding to the card most centered in the viewport highlights to gold. Click a line — the grid scrolls to and briefly outlines that card.

This rail is the "table of contents" of the archive. It gives the page a sense of completeness ("you can see all 17 here") while adding a navigational shortcut. Hidden on smaller screens.

#### 3.6 — The empty state (search returns nothing)

If a search query has zero matches, the grid clears and shows a centered editorial moment:
- A serif H3: "Nothing in the archive — yet."
- Mute body: "Allied writes bespoke cover. If it's not here, ask us anyway."
- A gold pill button: `Tell us what you need →`
- Behind it, a faint full-grid SVG illustration (a stylized empty filing drawer pulled out, gold line art on paper).

This converts a dead-end into a lead.

---

## 3.7 — Service data structure

Define services in `lib/services.ts` as a typed array. Claude Code can populate copy from the existing site:

```ts
type Service = {
  slug: string;
  title: string;
  eyebrow: string;          // category, e.g. "LIABILITY · SME"
  category: 'commercial' | 'personal';
  segment: 'sme' | 'corporate' | 'personal';
  industry?: Industry;      // optional, for industry filter
  size: 'L' | 'M' | 'S';
  image: { src: string; alt: string };
  imageAlt?: { src: string; alt: string }; // shown in expanded preview
  shortDescription: string;  // one line, for cards
  description: string;       // 2-3 sentences, for expanded preview
  inclusions: string[];      // 3 bullet items
  index: number;             // 1-17, the archive number
};
```

**The seventeen services** (copy lifted and tightened from current site):

| # | Title | Cat | Segment | Size |
|---|---|---|---|---|
| 01 | Builders & Building Contractors | Commercial | SME | L |
| 02 | Self‑Employed Contractors & Sub‑Contractors | Commercial | SME | S |
| 03 | Professional Indemnity | Commercial | SME | M |
| 04 | Public Liability for Small Businesses | Commercial | SME | S |
| 05 | Retail & Shops | Commercial | SME | M |
| 06 | Tradespeople | Commercial | SME | M |
| 07 | Corporate Insurance & Risk Management | Commercial | Corporate | L |
| 08 | Corporate Manufacturing | Commercial | Corporate | M |
| 09 | Corporate Retail | Commercial | Corporate | S |
| 10 | Corporate Logistics & Transport | Commercial | Corporate | S |
| 11 | Corporate Real Estate & Property | Commercial | Corporate | M |
| 12 | Corporate Financial & Professional Services | Commercial | Corporate | S |
| 13 | Corporate Healthcare & Life Sciences | Commercial | Corporate | S |
| 14 | Corporate Energy & Utilities | Commercial | Corporate | M |
| 15 | Corporate Technology & Media | Commercial | Corporate | S |
| 16 | Motor (High Value) | Personal | Personal | M |
| 17 | Home (High Value) | Personal | Personal | M |
| 18 | Travel | Personal | Personal | S |

(That's actually 18 — count was off in the brief. Update the count text in the UI accordingly: "EIGHTEEN SPECIALISMS" in the hero, etc.)

---

### 04 — Consultation CTA Block

Sits below the grid, before the footer. Full-bleed, dark (`--ink`), with the Aurora/Silk animated gold haze background from the homepage.

**Content (centered, max-width 720px):**
- Eyebrow (mono, gold): `STILL DECIDING?`
- H2 (serif, white): "If you can't see your industry, we still write the cover."
- Lede (white at 70%): "Allied negotiates bespoke programs across the UK market and Lloyd's. Tell us what you need — a broker will be in touch within one working day."
- Two CTAs: `Get a Quote →` (gold pill) · `Schedule a Consultation` (white outline).
- Below: a tiny mono detail `01942 403370 · ENQUIRY@ALLIEDINSURANCE.CO.UK` — tactile, inviting.

---

## 4. Animation Recipe (specifics)

Reuse the global motion language from the homepage spec:
- Easing: `ease-allied` = `cubic-bezier(0.22, 1, 0.36, 1)`
- Card hover: 300ms
- Card filter transitions (FLIP): 600ms, 30–40ms stagger
- Tab switch: 400ms underline morph + 600ms grid FLIP
- Expanded preview open: 500ms layout morph
- Idle breathing: 4–6s loop, ±1.5px y, randomized phase

**React Bits / library picks for this page:**
- **Motion `layout` prop** — does 90% of the heavy lifting (FLIP grid + card-to-modal morph).
- **Motion `AnimatePresence`** — for filter add/remove transitions.
- **Magnet** (React Bits) — apply to the primary `Get a Quote` CTA so it has subtle gravitational pull on cursor approach.
- **CountUp** (React Bits) — for the count indicator.
- **TiltedCard** (React Bits) — *do not* apply to grid cards. Save tilt for the expanded preview's hero image only — it's too much on a grid of 18.
- **Aurora** or **Silk** (React Bits) — only in the section 04 CTA background.
- **GradientText** (React Bits) — for the "One" word in the hero H1.

---

## 5. Lead-Gen Plumbing (the page exists for this)

Every interaction must have a path to "Get a Quote." Specifically:

1. **Hero CTA** → opens the universal quote modal (defined in `components/QuoteModal.tsx`).
2. **Each card's expanded preview CTA** → opens the quote modal **pre-filled with that service** (pass `service.slug` as a query param or context).
3. **Section 04 CTA** → quote modal, no pre-fill.
4. **Long-tail conversion:** when a user searches and gets zero results, the empty-state's "Tell us what you need" CTA opens a slimmer "bespoke enquiry" form (3 fields: name, email, "what cover are you looking for?").

The quote modal itself is out of scope for this prompt, but the page must have hooks (`onClick={() => openQuote({ service: service.slug })}`) wired in correctly.

**Tracking:** every CTA click fires a custom event:
```ts
analytics.track('quote_intent', {
  source: 'services_page',
  service_slug: service?.slug ?? null,
  surface: 'hero' | 'card_preview' | 'section_cta' | 'empty_state',
});
```

---

## 6. File Structure

```
app/
  services/
    page.tsx                    # composes the page
    layout.tsx                  # metadata
components/
  services/
    ServicesHero.tsx
    FilterBar.tsx               # tabs + chips + search + count
    Vault.tsx                   # grid container, manages state
    ServiceCard.tsx             # the card component (all three sizes)
    ServiceCardExpanded.tsx     # the expanded preview overlay
    VaultIndex.tsx              # right rail TOC
    EmptyState.tsx
    ConsultationCta.tsx
  quote/
    QuoteModal.tsx              # already exists or out of scope
lib/
  services.ts                   # the data array
  filterServices.ts             # pure filter/search function
  useVaultState.ts              # hook: tab, chip, search, expanded card
public/
  images/services/              # one photo per service + alt photos
```

---

## 7. Performance & A11y Requirements

- **Images:** all service photos as AVIF/WebP via `next/image`. Above-fold (first 4–6 cards) get `priority`. Below-fold lazy-load. Each ≤120KB at 800w.
- **LCP:** hero image only. Target < 1.8s.
- **CLS:** zero. Reserve grid space with explicit `grid-template-rows: masonry` fallback or fixed aspect ratios per card size.
- **Keyboard nav:** Tab moves through cards in DOM order. Enter expands. ESC collapses. Arrow keys move between cards within the grid (optional but ideal).
- **Screen readers:** the grid has `role="list"`, each card is a `role="listitem"`. Card title is the link's accessible name. Expanded preview is a `role="dialog"` with `aria-modal="true"`, focus is trapped inside, focus returns to the originating card on close.
- **Reduced motion:** disable breathing, FLIP transitions become opacity-only fades, hover scale removed, expanded preview opens with a simple opacity fade.
- **Touch:** hover states map to tap-to-expand on touch devices. The custom cursor is hidden. Cards are `min-h-[280px]` so they're tappable.

---

## 8. Acceptance Criteria

1. Page loads with the Commercial tab active, 15 cards visible (services 01–15).
2. Switching to Personal smoothly FLIPs the grid to 3 cards (services 16–18). Count animates from 15 → 3.
3. Searching "trade" filters to Tradespeople, Self-Employed Contractors, and Self-Employed Sub-Contractors. The grid reorganizes fluidly. Clearing the search fluidly restores all cards.
4. Hovering a card dims neighbors and lifts the card. Clicking opens the expanded preview without navigation. ESC closes it and returns focus to the card.
5. The page has 18 distinct paths to the `Get a Quote` modal.
6. The grid breathes at rest, freezes on cursor entry.
7. With `prefers-reduced-motion`, all animation is replaced by opacity fades. The page is fully usable.
8. Lighthouse: Performance ≥ 92, A11y ≥ 100, Best Practices ≥ 100, SEO ≥ 95.
9. The page does not feel like a sitemap. It feels like an exhibition.

---

## 9. The Vibe Check

Before merging, ask:
- Could a competitor take a screenshot and confidently identify which CMS or template built this? *No.*
- Does the page reward attention with detail? *Yes — corner brackets, archive numbers, the index rail, the breathing.*
- Could a 65-year-old facilities director find their service in under 10 seconds? *Yes — three taps maximum, search is one keystroke away.*
- Does it make insurance feel like a craft? *That's the whole game.*

---

*End of spec. The page is a vault. The cards are artifacts. Every click is a quote.*