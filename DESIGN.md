---
name: Berke Tosunbayraktar Portfolio
description: Portrait-harmonized warm limestone gallery wall and obsidian exhibition plinth for a bilingual frontend engineering portfolio.
colors:
  copper-accent: "#b54712"
  copper-hover: "#96380c"
  amber-on-dark: "#e69732"
  stone-ground: "#efeae0"
  stone-surface: "#f7f3ec"
  stone-warm: "#e4dccd"
  oak-rule: "#cfc2af"
  obsidian: "#151412"
  obsidian-elevated: "#1f1d1a"
  obsidian-border: "#332f2a"
  ink-secondary: "#534c43"
  ink-on-dark: "#f5f0e8"
  ink-on-dark-muted: "#bcb2a4"
typography:
  display:
    fontFamily: "'Bricolage Grotesque', 'Public Sans', sans-serif"
    fontSize: "clamp(2.15rem, 3.8vw, 3.35rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "'Bricolage Grotesque', 'Public Sans', sans-serif"
    fontSize: "clamp(1.8rem, 3vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "'Bricolage Grotesque', 'Public Sans', sans-serif"
    fontSize: "clamp(1.6rem, 2.5vw, 2.15rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  subhead:
    fontFamily: "'Bricolage Grotesque', 'Public Sans', sans-serif"
    fontSize: "1.06rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  body-lead:
    fontFamily: "'Public Sans', sans-serif"
    fontSize: "clamp(1rem, 1.25vw, 1.15rem)"
    fontWeight: 500
    lineHeight: 1.45
  body:
    fontFamily: "'Public Sans', sans-serif"
    fontSize: "0.98rem"
    fontWeight: 400
    lineHeight: 1.65
    fontFeature: "tnum"
  ui:
    fontFamily: "'Public Sans', sans-serif"
    fontSize: "0.92rem"
    fontWeight: 600
    lineHeight: 1.35
  label-mono:
    fontFamily: "'JetBrains Mono', monospace"
    fontSize: "0.76rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.06em"
rounded:
  sm: "6px"
  md: "8px"
  lg: "10px"
  xl: "12px"
  2xl: "14px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "20px"
  xl: "28px"
  2xl: "48px"
  container-max: "1240px"
  gutter: "clamp(20px, 4.5vw, 56px)"
  section-y: "clamp(64px, 7vw, 104px)"
components:
  button-obsidian:
    backgroundColor: "{colors.obsidian}"
    textColor: "{colors.stone-surface}"
    typography: "{typography.ui}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
  button-obsidian-hover:
    backgroundColor: "#2b2824"
    textColor: "{colors.stone-surface}"
  button-obsidian-copied:
    backgroundColor: "{colors.copper-accent}"
    textColor: "#ffffff"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.obsidian}"
    typography: "{typography.ui}"
    rounded: "{rounded.md}"
    padding: "12px 18px"
  button-outline-hover:
    backgroundColor: "{colors.obsidian}"
    textColor: "{colors.stone-surface}"
  button-copper:
    backgroundColor: "{colors.copper-accent}"
    textColor: "#ffffff"
    typography: "{typography.ui}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
  button-copper-hover:
    backgroundColor: "{colors.copper-hover}"
    textColor: "#ffffff"
  header-cv-button:
    backgroundColor: "{colors.obsidian}"
    textColor: "{colors.stone-surface}"
    rounded: "{rounded.pill}"
    padding: "7px 14px"
  header-cv-button-hover:
    backgroundColor: "{colors.copper-accent}"
    textColor: "{colors.stone-surface}"
  lang-toggle:
    backgroundColor: "{colors.stone-surface}"
    textColor: "{colors.obsidian}"
    typography: "{typography.label-mono}"
    rounded: "{rounded.pill}"
    padding: "6px 12px"
  view-switcher:
    backgroundColor: "{colors.obsidian-elevated}"
    textColor: "{colors.ink-on-dark-muted}"
    rounded: "{rounded.pill}"
    padding: "4px"
  view-switch-active:
    backgroundColor: "{colors.stone-surface}"
    textColor: "{colors.obsidian}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
  internship-plate:
    backgroundColor: "{colors.stone-surface}"
    textColor: "{colors.obsidian}"
    rounded: "{rounded.lg}"
    padding: "16px 20px"
  live-rail-card:
    backgroundColor: "{colors.stone-surface}"
    textColor: "{colors.obsidian}"
    rounded: "{rounded.lg}"
    padding: "14px 16px"
  portrait-frame:
    backgroundColor: "{colors.stone-surface}"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.xl}"
    padding: "12px"
    width: "380px"
  project-plate-frame:
    backgroundColor: "{colors.obsidian-elevated}"
    textColor: "{colors.ink-on-dark}"
    rounded: "{rounded.xl}"
  stack-chip:
    backgroundColor: "{colors.obsidian-elevated}"
    textColor: "{colors.ink-on-dark}"
    typography: "{typography.label-mono}"
    rounded: "{rounded.sm}"
    padding: "4px 10px"
  slot-button:
    backgroundColor: "{colors.stone-surface}"
    textColor: "{colors.obsidian}"
    rounded: "{rounded.md}"
    padding: "13px 16px"
  slot-button-hover:
    backgroundColor: "{colors.obsidian}"
    textColor: "{colors.stone-surface}"
  status-toast:
    backgroundColor: "{colors.obsidian}"
    textColor: "{colors.stone-surface}"
    rounded: "{rounded.md}"
    padding: "11px 16px"
---

# Design System: Berke Tosunbayraktar Portfolio

## Overview

**Creative North Star: "The Architectural Gallery Wall & Exhibition Plinth"**

This design system treats Berke Tosunbayraktar's single-page portfolio like a sunlit contemporary gallery paired with a dark museum plinth. Every surface and material cue is drawn directly from Berke's studio portrait: warm limestone walls (`#efeae0`), honed travertine cards (`#f7f3ec`), brushed warm-oak hairline dividers (`#cfc2af`), and deep obsidian ink (`#151412`). Rather than burying the developer behind abstract gradients or generic dark-neon tropes, the warm daylight canvas frames Berke's portrait, university credentials, and İME internship dates with calm editorial precision.

When the page transitions to live deployed software, the architecture deliberately shifts onto a full-bleed obsidian exhibition plinth (`#151412`) capped by a 3px oxidized copper threshold (`#b54712`). Because Berke's deployed projects (**Aşgarya Yazılım** and **FİGÜRBaz**) are dark-interface web applications, mounting them inside obsidian browser frames prevents jarring white-box edges and turns each deployment into an illuminated plate that reviewers can inspect or open live in one click.

The system actively rejects oversized full-width billboard hero banners, neon cyber gradients, decorative glassmorphic blobs, and unverified vanity metrics. Every visual element earns its footprint through legibility, disciplined bilingual parity (`TR` / `EN`), and frictionless handoff for hiring leads and internship coordinators.

**Key Characteristics:**
- Portrait-harmonized warm limestone ground paired with honed travertine surfaces and warm oak hairlines
- Full-bleed obsidian exhibition plinth (`#151412`) isolating dark-UI live project screenshots with high-contrast amber and chalk metadata
- Disciplined, proportionate display typography (`Bricolage Grotesque`) balanced against crisp `Public Sans` prose and `JetBrains Mono` provenance labels
- Hairline-driven structural hierarchy with strictly controlled ambient elevation limited to floating toast notifications
- Instant hiring actions surfaced from the first viewport through sticky navigation, one-click email copy, CV download, and live project rails

## Colors

A tactile architectural palette anchored by warm daylight limestone and deep obsidian ink, punctuated by oxidized copper on light surfaces and gallery brass amber on dark plinths.

### Primary
- **Oxidized Copper** (`#b54712`): Primary accent across light limestone surfaces—used for the 3px plinth top cornice, the internship status beacon, active locale state, copied-email confirmation fills, text links, live domain labels, highlighted internship dates, text selection fills, and keyboard focus outlines.
- **Kiln Copper** (`#96380c`): Deepened hover state for solid copper CTA buttons (`Open Live Site` and `Download CV`), preserving strong white-text contrast during pointer interaction.

### Secondary
- **Gallery Brass Amber** (`#e69732`): Dark-surface counterpart to oxidized copper, tuned for high legibility on `#151412` obsidian. Used for project category tags, bullet markers, architecture box headings, hovered project frame borders, and hovered dark-surface links.

### Neutral
- **Gallery Limestone** (`#efeae0`): Primary page ground and solid sticky header surface, harmonizing directly with the warm neutral backdrop of Berke's portrait.
- **Honed Travertine** (`#f7f3ec`): Elevated light card surface for the matted portrait frame, internship specification plate, quick live-project rail cards, contact board main pane, active dark-plinth switcher pill, and light ink on obsidian buttons.
- **Warm Limestone Inset** (`#e4dccd`): Recessed tonal backdrop inside the contact board's right-hand links column (`GitHub` / `LinkedIn` ready slots), separating secondary profile slots from primary email actions without heavy boxes.
- **Warm Oak Rule** (`#cfc2af`): Crisp `1px` architectural divider for the sticky header bottom rule, section boundaries, internship plate cell borders, education ledger rows, and default light-surface card edges.
- **Architectural Obsidian** (`#151412`): Primary ink on all light surfaces (`--ink-primary`), solid fill for primary buttons and the `BT` monogram badge, and full-bleed ground for the live projects plinth and site footer.
- **Elevated Obsidian** (`#1f1d1a`): Raised dark surface inside the obsidian plinth for browser chrome bars, the preview/architecture segmented control track, architecture note boxes, and technology stack chips.
- **Obsidian Hairline** (`#332f2a`): Subtle `1px` structural rule separating project plates, browser frame borders, highlight dividers, and stack chip edges on dark grounds.
- **Warm Slate Ink** (`#534c43`): Secondary body ink on limestone surfaces for navigation links, role subtitle, uppercase metadata labels, portrait caption secondary text, skill list items, and contact lead prose.
- **Chalk Ink** (`#f5f0e8`): Primary high-contrast body and heading ink on obsidian plinth and footer surfaces.
- **Stone-Muted Dark Ink** (`#bcb2a4`): Secondary descriptive ink on obsidian surfaces for section subtitles, project summaries, browser URL strings, inactive switcher tabs, and footer dates.

### Named Rules
**The Limestone & Obsidian Split Rule.** Light editorial sections (hero, education, contact) sit exclusively on warm gallery limestone (`#efeae0`) with travertine plates (`#f7f3ec`) and warm oak rules (`#cfc2af`), while live deployed projects and the closing footer anchor onto a deep obsidian exhibition plinth (`#151412`) separated by a crisp 3px oxidized copper cornice (`#b54712`). Never mix dark cards directly onto limestone or float limestone cards inside the dark plinth except as the active segmented toggle pill.

**The Single-Copper Beacon Rule.** Oxidized copper (`#b54712` on light surfaces) and gallery brass amber (`#e69732` on dark obsidian) serve strictly as directional signals: active state indicators, live domain links, the internship status beacon, focus rings, and primary deployment CTAs. Never flood full-bleed backgrounds or decorative illustrations with accent fills.

## Typography

**Display Font:** `'Bricolage Grotesque', 'Public Sans', sans-serif` (variable woff2, weights 500–700, Latin & Latin-Ext for native Turkish diacritics `Ş, Ğ, İ, Ö, Ü, Ç`). Brings sculptural architectural warmth and crisp geometric terminals without falling into rigid tech grotesques.

**Body & UI Font:** `'Public Sans', sans-serif` (variable woff2, weights 400–700, Latin & Latin-Ext, global `font-variant-numeric: tabular-nums`). Neutral, legible civic sans-serif engineered for effortless scanning of bilingual Turkish/English copy and aligned dates.

**Label & Metadata Font:** `'JetBrains Mono', monospace` (variable woff2, weights 400–600, Latin & Latin-Ext). Anchors technical credibility on hostnames, stack chips, uppercase ledger keys, and locale indicators.

### Hierarchy
- **Display** (`700`, `clamp(2.15rem, 3.8vw, 3.35rem)`, `1.04` line-height, `-0.025em` tracking, `text-wrap: balance`): Reserved exclusively for Berke's hero heading (`Berke Tosunbayraktar`), scaled to remain poised beside the portrait rather than dominating the full viewport width.
- **Headline** (`700`, `clamp(1.8rem, 3vw, 2.5rem)` on dark plinth / `clamp(1.65rem, 2.6vw, 2.2rem)` on limestone, `1.1`–`1.12` line-height, `-0.02em` tracking): Major section headers (`Canlı Projeler`, `Eğitim ve Staj`, `İletişim`).
- **Title** (`700`, `clamp(1.6rem, 2.5vw, 2.15rem)` / `clamp(1.3rem, 2.3vw, 1.95rem)`, `1.1` line-height, `-0.02em` to `-0.015em` tracking): Project plate titles (`Aşgarya Yazılım`, `FİGÜRBaz`) and the prominent clickable contact email readout.
- **Subhead** (`700`, `0.98rem`–`1.25rem`, `1.25` line-height, `-0.01em` tracking): Structural card titles including the internship date readout (`1.06rem`), technical focus column heading (`1.25rem`), live rail titles (`1rem`), and brand wordmark (`0.98rem`).
- **Body Lead** (`500`, `clamp(1rem, 1.25vw, 1.15rem)`, `1.45`–`1.6` line-height, max measure `52ch`–`58ch`): Hero discipline line and contact section introductory sentence.
- **Body** (`400`, `0.92rem`–`0.98rem`, `1.45`–`1.65` line-height, max measure `58ch`–`60ch`): Project summaries, architecture explanations, bullet highlights, and technical focus skill lists.
- **UI** (`600`, `0.84rem`–`0.92rem`, `1.35` line-height): Primary/secondary/accent buttons, sticky header links, view switcher controls, and footer navigation.
- **Label Mono** (`500`–`600`, `0.74rem`–`0.80rem`, `1.3` line-height, `0.06em` tracking on uppercase fields): Uppercase plate/ledger field labels, live `.vercel.app` domains, project category tags, stack chips, `TR / EN` locale switch, and footer internship dates.

### Named Rules
**The Poised Portrait Scale Rule.** Display headings (`Bricolage Grotesque`) stay disciplined and proportionate (`clamp(2.15rem, 3.8vw, 3.35rem)` at `1.04` line-height and `-0.025em` tracking) so Berke's name shares visual equilibrium with his framed portrait and İME internship plate rather than shouting across the viewport as an oversized billboard banner.

**The Monospace Provenance Rule.** Reserve `JetBrains Mono` (`0.74rem`–`0.80rem`, `0.06em` tracking on uppercase labels) strictly for verifiable metadata: uppercase field labels, live Vercel hostnames, stack chips, locale indicators, and footer internship dates. Prose and narrative copy always remain in `Public Sans` with tabular numerals enabled.

## Layout

Content lives inside a centered architectural container capped at `1240px` (`--container-max`) with fluid side gutters of `clamp(20px, 4.5vw, 56px)`. Every major band uses asymmetric two-column ratios tuned to its content weight rather than repeating uniform 50/50 grids:

- **Sticky Header Bar:** `68px` fixed height, three-zone horizontal flex alignment (brand mark left, primary anchors centered, language toggle and pill CV button right) with `20px` gap.
- **Hero Gallery Spread:** `1.25fr / 0.75fr` two-column desktop grid (`gap: clamp(32px, 5vw, 72px)`), vertically centered with `clamp(36px, 5vw, 68px)` top padding and `clamp(48px, 6vw, 80px)` bottom padding. Left column stacks identity, a `1fr / 1.15fr` split internship plate, wrapped action buttons, and a `1fr / 1fr` live project rail; right column aligns the `380px`-max 4:5 portrait frame to the outer edge.
- **Obsidian Exhibition Plinth:** Full-bleed dark band (`padding: clamp(64px, 7vw, 104px) 0`) housing stacked project plates (`gap: clamp(48px, 6vw, 76px)`). Each plate uses an asymmetric `1.18fr / 0.82fr` grid (`gap: clamp(28px, 4vw, 52px)`), alternating visual and editorial columns on even plates (`data-reverse="true"`).
- **Education & Capabilities Band:** `0.92fr / 1.35fr` top-aligned grid (`padding: clamp(64px, 7vw, 96px) 0`), pairing a ruled definition ledger on the left with a 3-column skills matrix (`gap: 24px`) on the right.
- **Contact Handoff Board:** Single bordered `1.45fr / 0.75fr` architectural board (`padding: clamp(56px, 6vw, 88px) 0` section band) uniting email actions on travertine with profile link slots on warm limestone inset.
- **Responsive Breakpoints:**
  - **Tablet (`max-width: 980px`):** Collapses hero, project plates (resetting alternating order), about grid, and contact board to single columns; shifts the skills matrix from 3 columns to 2; left-aligns the portrait frame at `340px` max width.
  - **Mobile (`max-width: 680px`):** Hides top anchor links while keeping monogram, `TR/EN` pill, and `CV İndir` visible; stacks the internship plate, live rail, and skills matrix to single columns; expands portrait frame to `100%` width; pins toast notifications `16px` from bottom/left/right edges.

## Elevation & Depth

Depth is communicated primarily through surface material shifts (`#efeae0` limestone -> `#f7f3ec` travertine -> `#151412` obsidian -> `#1f1d1a` elevated obsidian) and crisp `1px` architectural hairlines (`#cfc2af` and `#332f2a`) rather than stacked elevation shadows.

### Shadow Vocabulary
- **Toast Lift** (`0 12px 28px rgba(21, 20, 18, 0.25)`): Sole ambient shadow in the system, applied exclusively to fixed bottom-right `.status-toast` confirmations so ephemeral feedback clearly separates over both limestone and obsidian sections.

### Named Rules
**The Architectural Plinth Rule.** Communicate hierarchy through material contrast and crisp architectural borders (`1px` `#cfc2af` on limestone, `1px` `#332f2a` on obsidian, and `1.5px` `#151412` on focal frames and boards) rather than drop shadows or frosted-glass blur. Across the entire interface, only the ephemeral confirmation toast (`0 12px 28px rgba(21, 20, 18, 0.25)`) casts an ambient shadow.

## Shapes

Controlled architectural corner radii step cleanly upward with container footprint, avoiding both razor-sharp brutalist 0px boxes and overly bubbly pill cards:

- **Micro (`6px` radius):** Compact technical badges—the `32px × 32px` obsidian `BT` monogram and dark-surface technology stack chips.
- **Interactive (`8px` radius):** Standard actionable controls and nested insets—all primary/secondary/accent rectangular buttons, inner portrait mat (`4:5` aspect ratio), profile slot buttons, and status toasts.
- **Card Plates (`10px` radius):** Mid-sized structured containers—the split internship date plate, hero quick-launch live rail cards, and dark-plinth architecture note callouts.
- **Exhibition Frames (`12px` radius):** Hero visual containers—the outer matted portrait frame (creating a balanced concentric `12px` outer / `8px` inner frame over `12px` padding) and `16:10` project browser frames.
- **Board Shell (`14px` radius):** Largest enclosed module—the two-pane contact handoff board bordered with `1.5px solid #151412`.
- **Full Pill (`999px` radius):** Dedicated exclusively to compact header controls (`TR / EN` toggle, `CV İndir` pill) and the dark-plinth segmented view switcher (`Canlı Önizleme` / `Mimari Notlar`). Circular `50%` geometry is reserved for `9px` status/accent dots and `6px` list markers.

Borders follow a strict two-weight cadence: `1px` structural hairlines (`#cfc2af` light, `#332f2a` dark), `1.5px` interactive/emphasized boundaries (buttons, portrait frame, contact board shell, status toast copper rim), `2px` obsidian column rules above skill groups, and a singular `3px` oxidized copper cornice crowning the obsidian projects plinth.

## Components

### Buttons
Crisp, low-chrome architectural triggers with `8px` corners, `1.5px` borders, `160ms` exponential-out color transitions, and a `2.5px` oxidized copper `:focus-visible` outline (`2px` offset).

- **Obsidian Primary Button (`.btn-obsidian`):** Solid architectural anchor for one-click email copy. Filled with obsidian (`#151412`), travertine ink (`#f7f3ec`), `12px 20px` padding, `8px` gap to inline `14px` icon. Hover shifts smoothly to warm charcoal (`#2b2824`); active copied confirmation (`data-copied="true"`) flips immediately to oxidized copper (`#b54712`) with white ink and swaps `CopyIcon` for `CheckIcon`.
- **Outlined Obsidian Button (`.btn-outline`):** Quiet secondary action for CV download and `mailto:` triggers. Transparent fill, obsidian text and `1.5px` border, `12px 18px` padding. Hover inverts completely to obsidian fill with travertine ink.
- **Copper Accent Button (`.btn-copper`):** High-priority directional CTA for launching live Vercel deployments and primary CV download in the contact board. Oxidized copper fill (`#b54712`), pure white ink (`#ffffff`), `12px 20px` padding. Hover deepens to kiln copper (`#96380c`).
- **Inline Text Action (`.btn-text-link`):** Unbordered oxidized copper anchor (`Projects` jump link) with `6px` icon gap that expands smoothly to `10px` with underline on hover.

### Navigation & Toggles
Lightweight sticky wayfinding and bilingual/mode controls that never compete with the hero portrait or project plates.

- **Sticky Architectural Header (`.site-header`):** `68px` height solid limestone bar (`#efeae0`) with `1px` oak bottom border, `32px` obsidian `BT` monogram (`6px` radius), `0.92rem` `Public Sans` nav links (`28px` gap), `TR / EN` monospace pill toggle (`#f7f3ec` ground, inactive code in full-opacity `#534c43`, divider in `#cfc2af`, active code bolded and underlined in `#b54712`), and solid obsidian pill `CV İndir` button (`7px 14px` padding, shifting to `#b54712` on hover).
- **Project Mode View Switcher (`.view-switcher`):** Dark-plinth segmented control (`#1f1d1a` track, `#332f2a` border, `4px` padding, `999px` pill) toggling `Canlı Önizleme` and `Mimari Notlar`. Active button (`aria-pressed="true"`) elevates to honed travertine (`#f7f3ec`) with obsidian ink (`8px 16px` padding).

### Chips
Compact technical taxonomy markers kept strictly to monospace metadata.

- **Stack Chip (`.plate-chip`):** `JetBrains Mono` (`0.76rem`), chalk ink (`#f5f0e8`) on elevated obsidian (`#1f1d1a`) with `1px` `#332f2a` border, `6px` radius, `4px 10px` padding, arranged in `8px` wrapped rows inside each project plate.

### Cards & Surfaces
Hairline-framed modules that pair clear data density with disciplined hover restraint.

- **Hero Live Rail Card (`.live-rail-item`):** Compact quick-launch link card on honed travertine (`#f7f3ec`), `1px` oak border, `10px` radius, `14px 16px` padding, stacking bold `Bricolage Grotesque` project name above a copper `JetBrains Mono` Vercel domain. Hover darkens border to `#151412` and lifts `-2px`.
- **Profile Slot Button (`.slot-btn`):** Full-width travertine row (`13px 16px` padding, `8px` radius, `1px` oak border) inside the warm limestone contact sidebar, pairing bold platform title left with `75%`-opacity monospace status (`Hazır alan` / `Ready slot`) right; hover inverts to obsidian fill with travertine ink.

### Signature Components
Bespoke exhibition components defining the portfolio's gallery identity.

- **Architectural Portrait Frame (`.portrait-frame`):** Border-framed matted gallery print presenting Berke's `4:5` photograph inside `12px` travertine borders (`12px` outer / `8px` inner radius, crisp `1.5px` obsidian outer border, zero drop shadow, clean un-scrimmed photograph cropped at `50% 20%`), finished with a two-column caption strip below.
- **Internship Date Plate (`.internship-plate`):** Split `1fr / 1.15fr` travertine specification plate (`10px` radius, `1px` oak border and center divider, `16px 20px` cell padding) anchoring the `9px` copper status beacon beside `15 Şubat – 11 Haziran 2027` and Manisa Celal Bayar Üniversitesi.
- **Live Project Plinth Plate (`.project-plate` & `.plate-browser-frame`):** Asymmetric dark exhibition pairing a `16:10` obsidian browser frame (`12px` radius, `#1f1d1a` chrome bar with project accent dot, monospace URL, and `ExternalIcon`, hover border lighting to `#e69732` with `-3px` lift and `1.02` screenshot scale) alongside editorial metadata, toggleable highlight bullets or architecture callout box animated in via `@keyframes plateReveal` (`240ms cubic-bezier(0.16, 1, 0.3, 1)`), stack chips, and copper launch CTA.
- **Status Toast (`.status-toast`):** Fixed bottom-right feedback banner (`#151412` surface, `#f7f3ec` ink, `1.5px` `#b54712` border, `8px` radius, `11px 16px` padding, `aria-live="polite"`) confirming email copies and ready-slot actions for `3.2s`.

## Do's and Don'ts

### Do:
- **Do** keep light editorial bands grounded in warm gallery limestone (`#efeae0`) with travertine surfaces (`#f7f3ec`) and warm oak `1px` rules (`#cfc2af`) so every section stays harmonized with Berke's portrait.
- **Do** house dark-UI live project screenshots exclusively on the full-bleed obsidian plinth (`#151412`) with `#1f1d1a` chrome bars and `#e69732` brass-amber highlights.
- **Do** preserve `Bricolage Grotesque` at disciplined, proportionate scale (`clamp(2.15rem, 3.8vw, 3.35rem)` max for H1) with `Public Sans` tabular numerals (`tnum`) for body copy and `JetBrains Mono` strictly for domains, dates, stack chips, and uppercase field labels.
- **Do** maintain complete `TR` / `EN` bilingual content parity across all visible labels, aria-labels, alt text, toast messages, and document titles.
- **Do** honor `@media (prefers-reduced-motion: reduce)` by collapsing all `cubic-bezier(0.16, 1, 0.3, 1)` transitions and smooth scrolling to `0.01ms` / `auto`, and keep the `2.5px` oxidized copper `:focus-visible` ring on every interactive control.

### Don't:
- **Don't** inflate the hero name into an oversized full-width billboard headline or reintroduce generic marketing tagline slogans beneath Berke's name.
- **Don't** apply drop shadows or `backdrop-filter` blur to cards, headers, portrait frames, buttons, internship plates, or chips—reserve ambient shadow exclusively for the floating confirmation toast.
- **Don't** replace oxidized copper (`#b54712`) or gallery brass amber (`#e69732`) with neon gradients, purple glow washes, or pure black `#000000` / stark white `#ffffff` page backgrounds.
- **Don't** use oxidized copper (`#b54712`) for small text on dark `#151412` obsidian surfaces; always switch to gallery brass amber (`#e69732`) on dark grounds to maintain crisp contrast.
- **Don't** add fabricated client metrics, star ratings, placeholder case studies, or stock imagery that dilutes the direct proof of **Aşgarya Yazılım** and **FİGÜRBaz**.
