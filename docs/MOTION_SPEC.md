# Motion spec

The contract for every animation in `apps/web`. `docs/design.md` owns colour, type and layout; this file owns motion. If the two disagree about motion, this file wins.

Checked against the installed versions: GSAP 3.15.1, `@gsap/react` 2.1.2, Lenis 1.3.31, Next.js 16.5.1, React 19.3.1.

## 1. Principles

1. Motion does one of three jobs: confirm an input, introduce a heading, or connect two pages. Anything else is cut. `RevealMask` (section 5) is the single named exception.
2. Content is readable without motion, without JavaScript, and if a script fails.
3. Everything plays once. No loops, marquees, parallax, or scroll-scrubbed effects. The scrolling "Technologies" strip in the reference mock becomes a static list.
4. Animate `transform` and `opacity` only, plus colour and border on state changes. Nothing may shift layout.

## 2. One curve

`cubic-bezier(0.2, 0, 0, 1)`, named **kestrel**. It moves early and settles slowly.

| Where | How                                                                                    |
| ----- | -------------------------------------------------------------------------------------- |
| CSS   | `--ease-kestrel: cubic-bezier(0.2, 0, 0, 1)`                                           |
| GSAP  | `CustomEase.create("kestrel", "0.2,0,0,1")`, then `gsap.defaults({ ease: "kestrel" })` |

- No other easing: no `power*`, `expo`, `back`, `elastic`, `ease-out`, or spring.
- Register plugins and create the ease once, in a single client module that every GSAP component imports from.
- Lenis uses `lerp`, which is input smoothing and not an easing curve. It is the only exception.

## 3. Duration tiers

| Token               | Value | Use                                                |
| ------------------- | ----- | -------------------------------------------------- |
| `--duration-state`  | 120ms | Hover, focus, press, colour, border                |
| `--duration-enter`  | 200ms | Content fades, project preview swap, page fade-in  |
| `--duration-mask`   | 480ms | `RevealMask` on below-the-fold flagship media only |
| `--duration-page`   | 600ms | Project image morph between pages                  |
| `--duration-reveal` | 700ms | Headline line reveals                              |

Line stagger is 60ms, capped at 180ms total. No other durations.

Exits take 120ms. Focus rings appear instantly.

## 4. SplitText reveals

**Where:** the landing headline, each landing section's `h2`, and the case study `h1`. Never body copy, labels, links, buttons, or case study subheadings.

**How:** split by line and slide each line up from behind a mask.

```tsx
SplitText.create(heading, {
  type: "lines",
  mask: "lines",
  linesClass: "reveal-line",
  autoSplit: true,
  aria: "auto",
  onSplit: (self) =>
    gsap.from(self.lines, {
      yPercent: 100,
      duration: 0.7,
      stagger: Math.min(0.06, 0.18 / Math.max(1, self.lines.length - 1)),
      onComplete: () => self.revert(),
    }),
})
```

The `stagger` expression applies the 180ms cap. For section headings, add the ScrollTrigger from section 5 to the same tween.

- **Lines only.** No character or word splitting.
- **`autoSplit: true`** re-splits when fonts load or the width changes. Create the animation inside `onSplit` and **return it**, so GSAP can clean it up and keep it in sync.
- **Revert when finished**, so the heading returns to plain text and wraps normally.
- **`aria: "auto"`** keeps the heading readable as one string. It is safe here because only real headings are split. Headings that contain links are not split.
- **Descenders:** the display line height is tight enough for the mask to clip "g" and "p". Give `.reveal-line` a small bottom padding with an equal negative margin, and check with real copy.

### First-load headline

The landing `h1` is server-rendered, so it would flash visible and then hide when GSAP starts. It is the one element CSS may hide, and only with a fallback that does not depend on JavaScript:

```css
@media (scripting: enabled) and (prefers-reduced-motion: no-preference) {
  [data-hero-title]:not([data-ready]) {
    opacity: 0;
    animation: hero-failsafe 1ms 1500ms forwards;
  }
}
@keyframes hero-failsafe {
  to {
    opacity: 1;
  }
}
```

- GSAP sets `data-ready` in the same step that it creates the split.
- If the fallback has already shown the headline, set `data-ready` and skip the reveal. Never hide text the reader has seen.
- The case study `h1` uses the same attribute.
- Measure LCP with and without the reveal. If the reveal pushes LCP past 2.5s on a throttled mobile profile, the landing headline becomes static.

## 5. ScrollTrigger

| Setting                | Rule                                                                |
| ---------------------- | ------------------------------------------------------------------- |
| `start`                | `"top 80%"`                                                         |
| `once`                 | `true`, always                                                      |
| `scrub`, `pin`, `snap` | Not used. Use CSS `position: sticky` if something must stay in view |
| `markers`              | Never committed                                                     |

- Only three things use it: `h2` line reveals, a 200ms opacity fade on standard images and section bodies, and `RevealMask` on below-the-fold flagship media.
- One trigger per section, created in page order. No per-item triggers in lists.
- **Skip anything already on screen** when the trigger is created, such as after an anchor link, reload or Back. It stays visible with no animation.
- Images have fixed `width` and `height` or an aspect ratio, so trigger positions do not move. Call `ScrollTrigger.refresh()` only after a layout change that is not a resize.
- Keyboard focus must never land on invisible content. If focus enters an unrevealed section, finish its animation immediately.

### RevealMask: the one exception

`RevealMask` from `@workspace/motion/reveal-mask` slides media up from behind its own frame. It introduces neither a heading nor a page, so it is allowed by name, and only for flagship media below the fold:

- the primary image of a Selected Work project
- a case study's main visuals, except the hero at the top of the page

Every other image and every section uses the 200ms fade.

- **How:** the frame has `overflow: hidden` and the content moves from `translateY(100%)` to `0`. Transform only, never `clip-path`.
- **Timing:** 480ms (`--duration-mask`) on the kestrel curve, once.
- The other rules in this section apply, so media already on screen when the page loads appears without the reveal.

### Above-the-fold media: never animated on load

The landing hero preview and the case study hero are static and visible in the first paint. The headline owns the entrance. Never wrap them in `RevealMask`, fade them in, or hide them in CSS. The case study hero still takes part in the page morph (section 6).

Each page has at most one such image. Load it early, because it is the likely LCP element:

```tsx
<Image loading="eager" fetchPriority="high" sizes="..." />
```

- Set both: `fetchPriority` alone does not turn off lazy loading.
- Do not use `priority`, which is deprecated in Next.js 16.
- Every other image keeps the default lazy loading.

## 6. Page transitions

Use React's `<ViewTransition>`, which Next.js 16 supports without configuration. GSAP does not run page transitions, and there is no full-screen wipe or loading curtain.

| Navigation                          | Behaviour                                                                 |
| ----------------------------------- | ------------------------------------------------------------------------- |
| Landing to case study               | Project image morphs into the case study hero, 600ms. The rest crossfades |
| Case study to landing, by site link | The same morph in reverse                                                 |
| Case study to next project          | Crossfade only                                                            |
| Browser Back or Forward             | Instant. React skips these on purpose to protect scroll restoration       |

- **Crossfade:** old page out in 120ms, new page in over 200ms after a 120ms delay.
- **Morph:** ``name={`project-${slug}`}``, `share="morph"`, `default="none"` on both images. Each name may appear only once per page. With no image there is no morph, just the crossfade.
- Put the page wrapper in each `page.tsx`. Layouts persist, so enter and exit never fire there.
- The header gets its own `viewTransitionName` and does not move.
- Set `::view-transition { pointer-events: none }` so clicks are not swallowed.
- The case study `h1` reveal starts 120ms after mount, once the old page has gone.
- Browsers without support navigate normally.

## 7. Smooth scrolling

- One Lenis instance, mounted in one client component near the root.
- Runs only when the pointer is fine and motion is allowed. Touch devices use native scrolling.
- Drive it from `gsap.ticker`, forward its `scroll` event to `ScrollTrigger.update`, and call `gsap.ticker.lagSmoothing(0)`.
- On cleanup, remove the ticker callback and destroy the instance.
- If Lenis interferes with anchor links, route changes, find-in-page or keyboard scrolling, remove it. Nothing else depends on it.

## 8. Reduced motion

With `prefers-reduced-motion: reduce`:

| Motion                     | Behaviour                                                          |
| -------------------------- | ------------------------------------------------------------------ |
| Headline reveals           | SplitText is never created. Heading is plain and visible           |
| Scroll fades, `RevealMask` | No ScrollTriggers. Content is visible                              |
| Page transitions           | Instant swap: 0s duration and delay on every `::view-transition-*` |
| Hover and focus            | Colour still changes, instantly (`motion-reduce:transition-none`)  |
| Lenis                      | Not created                                                        |

- All GSAP and Lenis setup goes inside `gsap.matchMedia()` with `(prefers-reduced-motion: no-preference)`.
- Changing the setting while the page is open takes effect without a reload.

## 9. React rules

- `useGSAP()` with `{ scope: ref }` in client components. Never `useEffect`.
- Anything created later, such as in an event handler, goes through `contextSafe()`.
- Keep client components to the animated element. Section content stays server-rendered.
- Shared GSAP code lives in `packages/motion`. Import `gsap` from `@workspace/motion/gsap`, never from `gsap` directly.

## 10. Done means

- [ ] Only the kestrel curve and the five durations appear in the code
- [ ] With JavaScript off, every page is complete and readable
- [ ] With the GSAP bundle blocked, the headline appears within about 1.5s
- [ ] With reduced motion on, nothing moves and nothing is missing
- [ ] No console errors when navigating back and forth quickly
- [ ] Reload halfway down the page: visible content does not disappear and replay
- [ ] Headings re-wrap correctly when resized from 1440px to 360px during and after a reveal
- [ ] A screen reader reads each split heading once, as one sentence
- [ ] Motion adds no layout shift
- [ ] Above-the-fold media is visible in the first paint, with `loading="eager"` and `fetchPriority="high"`
- [ ] Checked in current Chrome, Safari and Firefox
