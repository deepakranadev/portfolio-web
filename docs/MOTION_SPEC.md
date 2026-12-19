# Motion spec

The contract for every animation in `apps/web`. `docs/design.md` owns colour, type and layout; this file owns motion. If the two disagree about motion, this file wins.

Checked against the installed versions: GSAP 3.15.1, `@gsap/react` 2.1.2, Lenis 1.3.31, Next.js 16.5.1, React 19.3.1.

## 1. Principles

1. The choreography has one story: the curtain lifts, the headline arrives, the copy follows, and the diagrams draw themselves as they are reached. Anything that does not serve it is cut.
2. Content is readable without motion, without JavaScript, and if a script fails.
3. Everything plays once. No parallax, scrubbing, blur or springs. The one loop is `Marquee` from `@workspace/motion/marquee`, used only for Technologies: CSS `translate3d`, `linear`, 40s, paused on hover and focus. It moves even with reduced motion, by the owner's decision of 19 December 2026.
4. Animate `transform`, `opacity` and SVG `stroke-dashoffset` only, plus colour and border on state changes. Nothing may shift layout.

## 2. Easing

| Name              | Value                        | Use                                                 |
| ----------------- | ---------------------------- | --------------------------------------------------- |
| kestrel (default) | `cubic-bezier(0.2, 0, 0, 1)` | Masks, diagram lines, previews, pages, hover, focus |
| `EASE.lift`       | `power4.out`                 | Curtain, headline lines, role roll                  |
| `EASE.rise`       | `power3.out`                 | Hero copy and scroll reveals                        |
| `EASE.sweep`      | `power2.inOut`               | The intro's vermilion line only                     |

- No other easing: no `expo`, `back`, `elastic`, `bounce` or spring.
- Values live in `@workspace/design-tokens/motion`. Plugins and kestrel are registered once, in `@workspace/motion/gsap`.
- Lenis uses `lerp`, which is input smoothing and not an easing curve.

## 3. Duration tiers

| Token               | Value | Use                                                        |
| ------------------- | ----- | ---------------------------------------------------------- |
| `--duration-state`  | 120ms | Hover, focus, press, colour, border                        |
| `--duration-enter`  | 200ms | Preview crossfade, row arrow, page fade-in                 |
| `--duration-rise`   | 450ms | Hero copy and scroll reveals                               |
| `--duration-mask`   | 480ms | Curtain lift, `RevealMask`, diagram lines, role roll, rows |
| `--duration-reveal` | 550ms | Headline line reveals                                      |
| `--duration-page`   | 600ms | Project image morph between pages                          |

The stagger is 80ms everywhere. The intro sweep is 600ms. Exits take 120ms. Focus rings appear instantly.

## 4. Landing entrance

| Step | What                                                  | Component       |
| ---- | ----------------------------------------------------- | --------------- |
| 1    | 1px vermilion line crosses an obsidian curtain, 600ms | `IntroLoader`   |
| 2    | Curtain lifts, `translateY(-100%)`, 480ms             | `IntroLoader`   |
| 3    | Headline lines rise from a mask, 550ms, 80ms apart    | `SplitHeadline` |
| 3    | Role rolls through the list and stays on the last     | `RoleRoll`      |
| 4    | Subcopy, then the button: 16px rise and fade, 450ms   | `HeroRise`      |

**The curtain** plays once per session (`sessionStorage`), only on a first load of `/` without an anchor. An inline script decides before first paint by setting `<html data-intro>`; `lib/intro.ts` lists its states. The page is fully rendered underneath. Lenis is stopped until the curtain clears. If GSAP never starts, CSS removes it after 3s.

**The role roll** shows the last role in the HTML, rolls once, and replays on click.

**Entrances wait** for the curtain through `useHeroEntrance`. It is the only place CSS may hide content, through `data-hero-item`, and the CSS failsafe shows it again after 1.5s (4s under the curtain). Never hide something the reader has already seen.

**Headlines** are the landing and case study `h1` only, split by line with `autoSplit`, `aria: "auto"` and a revert at the end. `.reveal-line` has padding for descenders.

The hero image is never animated: it is the likely LCP element. Load it with `loading="eager"` and `fetchPriority="high"`, not the deprecated `priority`.

## 5. Scroll

Every trigger starts at `"top 80%"` and runs once. No `scrub`, `pin`, `snap` or committed `markers`.

| Motion                                                       | Where                                                    | Component        |
| ------------------------------------------------------------ | -------------------------------------------------------- | ---------------- |
| 24px rise and fade, 450ms                                    | Section headings and hairline rows, marked `data-reveal` | `RevealOnScroll` |
| Content slides up inside its still frame, 480ms              | Selected work previews, case study visuals               | `RevealMask`     |
| Lines draw by `stroke-dashoffset`, 480ms, one step per 240ms | Every project diagram, after its mask                    | `DrawLines`      |

- **Skip anything already on screen** when the trigger is created. It stays visible with no animation.
- `RevealOnScroll` is mounted once per page. Hide with `opacity`, never `visibility`, so links stay focusable. Focus shows an item at once.
- Never put `data-reveal` on the `li` of Selected work: a transform there would capture the preview, which is positioned from the list.
- Diagram lines are `Connector`s. `step` sets the order, and the vermilion line is where the story lands. A covered preview draws the first time it is shown, through `DrawGate`.
- Images have fixed dimensions, so trigger positions do not move. Triggers belong to the page, never to the layout, so they are rebuilt on every navigation.
- In a `gsap.matchMedia()` callback, add later animations to that callback's own context, never an outer one. The two would contain each other and cleanup would not end.

**Selected work:** switching crossfades the frames in 200ms while the new content slides up 24px in 480ms. The active row's hairline draws across and its arrow slides in.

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

| Motion                          | Behaviour                                                            |
| ------------------------------- | -------------------------------------------------------------------- |
| Intro                           | Never shown                                                          |
| Headline, role roll, hero copy  | Plain and visible. The role is the last one and a click does nothing |
| Scroll reveals, masks, diagrams | No ScrollTriggers. Content is visible and lines are complete         |
| Page transitions                | Instant swap: 0s duration and delay on every `::view-transition-*`   |
| Hover and focus                 | Changes instantly (`motion-reduce:transition-none`)                  |
| Lenis                           | Not created                                                          |
| Marquee                         | Still moves. See section 1                                           |

- All GSAP and Lenis setup goes inside `gsap.matchMedia()` with `(prefers-reduced-motion: no-preference)`.
- Changing the setting while the page is open takes effect without a reload.

## 9. React rules

- `useGSAP()` with `{ scope: ref }` in client components. Never `useEffect`.
- Anything created later, such as in an event handler, goes through `contextSafe()`.
- Keep client components to the animated element. Section content stays server-rendered.
- Shared GSAP code lives in `packages/motion`. Import `gsap` from `@workspace/motion/gsap`, never from `gsap` directly.

## 10. Done means

- [ ] Only the easings and durations in sections 2 and 3 appear in the code, apart from the marquee
- [ ] With JavaScript off, every page is complete and readable
- [ ] With the GSAP bundle blocked, the curtain goes after 3s and the hero appears by 4s
- [ ] With reduced motion on, nothing moves except the Technologies marquee, and nothing is missing
- [ ] No console errors when navigating back and forth quickly
- [ ] Reload halfway down the page: visible content does not disappear and replay
- [ ] Headings re-wrap correctly when resized from 1440px to 360px during and after a reveal
- [ ] A screen reader reads each split heading once, as one sentence
- [ ] Motion adds no layout shift
- [ ] Above-the-fold media is visible in the first paint, with `loading="eager"` and `fetchPriority="high"`
- [ ] Checked in current Chrome, Safari and Firefox
