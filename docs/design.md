---
name: "Studio Kestrel"
description: "Restrained editorial studio design system on obsidian and warm-bone with a single vermilion accent for production software engineering portfolios."
---

## Overview

Studio Kestrel is an editorial, architectural design system built for a senior full-stack and frontend software engineer's portfolio aimed at startup founders and engineering leads. It pairs an obsidian canvas with warm-bone typography, razor-thin 1px hairlines, generous negative space, and a disciplined vermilion accent used at most twice per screen. No gradients, no glowing shapes, no decorative badges, and no heavy shadows—layout, proportion, and contrast carry the entire hierarchy.

## Colors

The palette anchors on pure obsidian (`#0A0A0B`) and crisp warm-bone (`#F4F1EA`), punctuated by a single high-energy vermilion (`#FF4D2E`) reserved strictly for primary action and one focal highlight per screen.

- **Obsidian (`obsidian`, `surface`)**: Primary canvas background (`#0A0A0B`).
- **Surface Container (`surface-container`, `surface-container-high`)**: Subtle stepped dark neutrals (`#141416`, `#1C1C1F`) for product preview frames.
- **Warm Bone (`warm-bone`, `on-surface`)**: Primary editorial ink (`#F4F1EA`).
- **Warm Bone Muted (`on-surface-muted`)**: Secondary text and metadata (`#ADABA5`), maintaining strong legibility against obsidian.
- **Hairline (`outline`)**: 1px structural dividers (`#31312C`).
- **Vermilion (`vermilion`)**: Single accent (`#FF4D2E`), paired with dark obsidian ink (`on-vermilion: #0A0A0B`) for WCAG AA contrast. Used at most twice per screen. Never a full background: at that size it is too bright to read on. About and the footer sit on raised charcoal (`theme-raised`) with a 2px vermilion top edge.

```yaml
colors:
  obsidian: "#0A0A0B"
  warm-bone: "#F4F1EA"
  vermilion: "#FF4D2E"
  on-vermilion: "#0A0A0B"
  surface: "#0A0A0B"
  on-surface: "#F4F1EA"
  surface-container: "#141416"
  on-surface-container: "#F4F1EA"
  surface-container-high: "#1C1C1F"
  on-surface-muted: "#ADABA5"
  outline: "#31312C"
  outline-subtle: "#1C1C18"
```

## Typography

A disciplined three-role typographic hierarchy: **Red Hat Display** for massive, tight-tracked geometric grotesk headlines; **Commissioner** at 16px+ for clean, legible body copy; and **Source Code Pro** strictly for project years and technical links. Never mix two fonts inside one headline, and never use Inter or italic serifs.

```yaml
typography:
  display-xl:
    fontFamily: "Red Hat Display"
    fontSize: clamp(72px, 5vw, 96px)
    fontWeight: 700
    lineHeight: 74px
    letterSpacing: -2.2px
  display-xl-mobile:
    fontFamily: "Red Hat Display"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.8px
  headline-lg:
    fontFamily: "Red Hat Display"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -1.2px
  headline-lg-mobile:
    fontFamily: "Red Hat Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.6px
  headline-md:
    fontFamily: "Red Hat Display"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.5px
  title-md:
    fontFamily: "Red Hat Display"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.3px
  body-lg:
    fontFamily: "Commissioner"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Commissioner"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-md:
    fontFamily: "Commissioner"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.3px
```

## Layout & Spacing

Desktop-first editorial grid (`max-width: 1920px`, 12 columns, `24px` gutters, horizontal page padding of `6.9vw` between `48px` and `132px`, so content fills about 86% of a desktop screen) with generous vertical section rhythm (`96px`–`120px` between major bands). Asymmetric splits (e.g., 7/5 or 5/7) create editorial tension without crowding.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 96px
  page-margin: clamp(48px, 6.9vw, 132px)
```

## Elevation & Depth

Flat architectural hierarchy. Depth is communicated solely through stepped surface contrast (`surface` `#0A0A0B` to `surface-container` `#141416`) and thin `1px` hairlines (`outline` `#31312C`). Heavy shadows, drop blurs, gradients, and nested cards inside cards are strictly forbidden.

## Shapes

Crisp, architectural geometry with minimal rounding (`2px`–`4px`) for buttons and preview frames, keeping the editorial grid sharp and intentional.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 6px
  full: 9999px
```

## Motion & Micro-interaction

One default easing curve, `cubic-bezier(0.2, 0, 0, 1)`, with `power4.out` and `power3.out` for entrances only. Color, border, and opacity states change in `320ms`. Longer motion is reserved for the once-per-session intro, headline and scroll reveals, focal media, diagram lines and page transitions. No decorative looping animations apart from the Technologies marquee and the hero's role wheel, no blur except on the role wheel, no springs, no glowing pulses, and no layout-shifting transforms. Full rules, including reduced motion, are in `docs/MOTION_SPEC.md`.

```yaml
motion:
  easing: cubic-bezier(0.2, 0, 0, 1)
  state-change: 320ms
  surface-enter: 200ms
  scroll-reveal: 600ms
  focal-media-reveal: 480ms
  page-transition: 600ms
  headline-reveal: 550ms
```

## Voice & Content Strategy

Direct, concrete, engineering-led prose. Lead with tangible technical outcomes and production realities rather than buzzwords or vague claims. Sentence case for headings and buttons, tabular figures for years, and zero filler labels, testimonials, or synthetic metrics.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
