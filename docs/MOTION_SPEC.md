# Motion spec

The contract for every animation in `apps/web`. `docs/design.md` owns colour, type and layout; this file owns motion. If the two disagree about motion, this file wins.

Checked against the installed versions: GSAP 3.15.1, `@gsap/react` 2.1.2, Lenis 1.3.31, Next.js 16.5.1, React 19.3.1.

## 1. Principles

1. The choreography has one story: the screen opens from its centre, the hero arrives piece by piece, each section follows as it is reached, and the diagrams draw themselves as they are reached. Anything that does not serve it is cut.
2. Content is readable without motion, without JavaScript, and if a script fails.
3. Everything plays once. No parallax, scrubbing or springs, and no blur except on the role wheel's unfocused words. One loop is allowed: `Marquee` from `@workspace/motion/marquee`, used only for Technologies: CSS `translate3d`, `linear`, 40s, paused on hover and focus. `RoleRoll` turns the roles after "I am" like a wheel, once, and stays on the last: 900ms `rotateX`, opacity and blur, 1s rest. Both run even with reduced motion, by the owner's decision of 19 December 2026.
4. Animate `transform`, `opacity` and SVG `stroke-dashoffset` only, plus colour and border on state changes. Nothing may shift layout.

## 2. Easing

| Name              | Value                        | Use                                                 |
| ----------------- | ---------------------------- | --------------------------------------------------- |
| kestrel (default) | `cubic-bezier(0.2, 0, 0, 1)` | Masks, diagram lines, previews, pages, hover, focus |
| `EASE.lift`       | `power4.out`                 | Curtain, headline lines                             |
| `EASE.rise`       | `power3.out`                 | Hero copy and scroll reveals                        |
| `EASE.sweep`      | `power2.inOut`               | Role wheel, the intro's name leaving                |
| `EASE.open`       | `power4.inOut`               | The intro's line and halves                         |

- No other easing: no `expo`, `back`, `elastic`, `bounce` or spring.
- Values live in `@workspace/design-tokens/motion`. Plugins and kestrel are registered once, in `@workspace/motion/gsap`.
- Lenis uses `lerp`, which is input smoothing and not an easing curve.

## 3. Duration tiers

| Token               | Value | Use                                                         |
| ------------------- | ----- | ----------------------------------------------------------- |
| `--duration-state`  | 120ms | Page fade-out, dialogs, press                               |
| `--duration-hover`  | 320ms | Hover and focus: colour, border, arrows. Tailwind's default |
| `--duration-enter`  | 200ms | Page fade-in                                                |
| `--duration-rise`   | 600ms | Hero copy and scroll reveals                                |
| `--duration-mask`   | 480ms | Curtain lift, `RevealMask`, diagram lines, rows             |
| `--duration-reveal` | 550ms | Headline line reveals                                       |
| `--duration-page`   | 600ms | Project image morph between pages                           |
| `--duration-wheel`  | 900ms | Role wheel turn                                             |
| `DURATION.coast`    | 800ms | Marquee gliding to a stop on hover, and back                |

The stagger is 120ms everywhere, so items arrive one by one. The intro's line and opening take 900ms. Exits take 120ms. Focus rings appear instantly.

## 4. Landing entrance

| At    | What                                                                           | Component                   |
| ----- | ------------------------------------------------------------------------------ | --------------------------- |
| 0s    | A vermilion line grows from the centre of an obsidian screen, 900ms            | `IntroLoader`               |
| 0.1s  | The name rises out of the line, then sinks back into it at 0.7s                | `IntroLoader`               |
| 0.95s | The line splits and the two halves part up and down, 900ms                     | `IntroLoader`               |
| 1.3s  | The hero arrives 120ms apart: role, headline lines, points table, copy, button | `HeroRise`, `SplitHeadline` |

**The intro** plays once per session (`sessionStorage`) on a first load of `/` without an anchor, and on every load in development. An inline script decides before first paint by setting `<html data-intro>`; `lib/intro.ts` lists its states. The page is fully rendered underneath. Lenis is stopped until it clears. If GSAP never starts, CSS removes it after 3s. It also plays with reduced motion, by the owner's decision.

**The role wheel** shows the first role in the HTML, starts turning when the intro clears and stops on the last. It is a button that plays the turns again. Keep the automatic run under 5s (WCAG 2.2.2): more roles need a shorter `ROLE_HOLD`.

**Entrances wait** for the intro through `useHeroEntrance`. It is the only place CSS may hide content, through `data-hero-item`, and the CSS failsafe shows it again after 1.5s (6s under the intro). Never hide something the reader has already seen. With reduced motion the parts fade in the same order without moving.

**Headlines** are the landing and case study `h1` only, split by line with `autoSplit`, and `aria: "auto"`. They stay split, because restoring the text would count as a later LCP. `.reveal-line` has padding for descenders.

The intro's beats add directly to the landing page's LCP, so keep them short. A case study image is never animated and is the likely LCP element there: load it with `loading="eager"` and `fetchPriority="high"`, not the deprecated `priority`.

## 5. Scroll

Every trigger starts at `"top 80%"` and runs once. No `scrub`, `pin`, `snap` or committed `markers`.

| Motion                                                       | Where                                                       | Component        |
| ------------------------------------------------------------ | ----------------------------------------------------------- | ---------------- |
| 40px rise and fade, 600ms                                    | Headings, rows, text and the portrait, marked `data-reveal` | `RevealOnScroll` |
| Content slides up inside its still frame, 480ms              | Selected work previews, case study visuals                  | `RevealMask`     |
| Lines draw by `stroke-dashoffset`, 480ms, one step per 240ms | Every project diagram, after its mask                       | `DrawLines`      |

- **Skip anything already on screen** when the trigger is created. It stays visible with no animation.
- `RevealOnScroll` is mounted once per page. Hide with `opacity`, never `visibility`, so links stay focusable. Focus shows an item at once.
- Never put `data-reveal` on the `li` of Selected work: a transform there would capture the preview, which is positioned from the list.
- Diagram lines are `Connector`s. `step` sets the order, and the vermilion line is where the story lands. A covered preview draws the first time it is shown, through `DrawGate`.
- Images have fixed dimensions, so trigger positions do not move. Triggers belong to the page, never to the layout, so they are rebuilt on every navigation.
- In a `gsap.matchMedia()` callback, add later animations to that callback's own context, never an outer one. The two would contain each other and cleanup would not end.

**Craft to About:** `CoverScroll` pins Engineering craft when its end is reached, and About slides up over it and the sticky header to fill the screen with the footer. It is `position: sticky`, driven only by the reader's scroll. Its `id` sits on the wrapper because a pinned element cannot be scrolled to.

**Selected work:** switching crossfades the frames in 480ms while the new content slides up 24px in 600ms. The active row's vermilion hairline draws across and its arrow slides in.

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
- Runs only when the pointer is fine. Touch devices use native scrolling.
- Drive it from `gsap.ticker`, forward its `scroll` event to `ScrollTrigger.update`, and call `gsap.ticker.lagSmoothing(0)`.
- On cleanup, remove the ticker callback and destroy the instance.
- Call `useScrollLock(open)` in anything modal. CSS scroll locks do not stop Lenis.
- If Lenis interferes with anchor links, route changes, find-in-page or keyboard scrolling, remove it. Nothing else depends on it.

## 8. Reduced motion

With `prefers-reduced-motion: reduce`:

| Motion                | Behaviour                                                          |
| --------------------- | ------------------------------------------------------------------ |
| Intro                 | Still plays. See section 4                                         |
| Headline, hero parts  | Fade in one by one, with no movement                               |
| Scroll reveals, masks | Fade in place, with no movement                                    |
| Diagrams              | Still draw: nothing changes place                                  |
| Page transitions      | Instant swap: 0s duration and delay on every `::view-transition-*` |
| Hover and focus       | Colours and opacity still fade. Previews and arrows do not slide   |
| Lenis                 | Instant scrolling, with no glide. This is Lenis's own default      |
| Marquee, role wheel   | Still move; the wheel stops after one run. See section 1           |

- Reduced is not none: fades and colour changes stay, movement goes. Use `MOTION_CONDITIONS` for effects with a calmer version and `MOTION_ALLOWED` for ones that switch off.
- Changing the setting while the page is open takes effect without a reload.

## 9. React rules

- `useGSAP()` with `{ scope: ref }` in client components. Never `useEffect`.
- Anything created later, such as in an event handler, goes through `contextSafe()`.
- Keep client components to the animated element. Section content stays server-rendered.
- Shared GSAP code lives in `packages/motion`. Import `gsap` from `@workspace/motion/gsap`, never from `gsap` directly.

## 10. Done means

- [ ] Only the easings and durations in sections 2 and 3 appear in the code, apart from the marquee
- [ ] With JavaScript off, every page is complete and readable
- [ ] With the GSAP bundle blocked, the intro goes after 3s and the hero appears by 6s
- [ ] With reduced motion on, nothing moves by itself except the intro, the Technologies marquee and the role wheel, and nothing is missing
- [ ] No console errors when navigating back and forth quickly
- [ ] Reload halfway down the page: visible content does not disappear and replay
- [ ] Headings re-wrap correctly when resized from 1440px to 360px during and after a reveal
- [ ] A screen reader reads each split heading once, as one sentence
- [ ] Motion adds no layout shift
- [ ] Above-the-fold media is visible in the first paint, with `loading="eager"` and `fetchPriority="high"`
- [ ] Checked in current Chrome, Safari and Firefox
