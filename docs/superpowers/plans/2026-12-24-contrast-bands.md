# Contrast Bands Implementation Plan

> **For agentic workers:** use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Contrast bands, a floating header and a more visible scroll reveal on the homepage.

**Architecture:** The bands reuse the existing theme tokens: CSS assigns the opposite set inside `[data-band="contrast"]`.
The header keeps its box and only fades in a pill behind its row. The reveal keeps the current observer in `BaseLayout.astro`.

**Tech Stack:** Astro, Tailwind CSS v4, Vitest. No new dependency.

**Spec:** [`docs/superpowers/specs/2026-12-24-contrast-bands-design.md`](../specs/2026-12-24-contrast-bands-design.md)

## Review Focus

- No JavaScript: dark page, light bands, everything visible, header with a solid background.
- Reduced motion: no movement, the navigation dot jumps.
- Theme toggled while the page is open: the bands flip too.
- Phone width: no horizontal scrollbar from the full-width bands.
- Czech headings: diacritics are not cut and „O mně“ moves as one piece.

These are visual, so they are checked in a real browser in task 5.

### Task 1: Contrast bands

**Files:** `src/styles/global.css`, `src/components/Section.astro`, `src/components/sections/FeaturedProjects.astro`,
`src/components/sections/Contact.astro`

- [ ] Share the dark token block with `[data-theme="light"] [data-band="contrast"]` and the light one with `[data-band="contrast"]`
- [ ] Paint the band across the whole viewport width without affecting the layout
- [ ] `Section.astro`: prop `contrast?: boolean` sets `data-band="contrast"`; used by Projects and Contact
- [ ] Turnstile takes the theme from the computed `color-scheme` of its container
- [ ] `npm run check`, commit

### Task 2: Floating header

**Files:** `src/components/Header.astro`

- [ ] `data-floating` on the header once `scrollY > 24`; the pill fades in behind the row, nothing else moves
- [ ] Contact in the desktop navigation is a small `button-primary`
- [ ] Dot next to the link of the section in the middle of the viewport, `aria-current="location"` on that link; none in the hero, the FAQ and on subpages
- [ ] `npm run check`, commit

### Task 3: Scroll reveal

**Files:** `src/lib/text.ts`, `src/lib/text.test.ts`, `src/components/Section.astro`, `src/styles/global.css`

- [ ] Failing tests for `splitWords(text: string): string[]`: `"Jak spolupráce probíhá"` -> three words, `"O\u00a0mně"` -> one, extra spaces ignored
- [ ] Implement it; `Section.astro` binds Czech one-letter words first and renders each word in a clipped wrapper
- [ ] Blocks: 28 px, 800 ms, `cubic-bezier(0.22, 1, 0.36, 1)`; words 60 ms apart
- [ ] `npm test`, commit

### Task 4: Documentation

**Files:** `brand/README.md`, `docs/superpowers/specs/2026-10-16-portfolio-design.md`

- [ ] Dot in the navigation (§ 4), scroll motion (§ 5), bands (§ 6); link the new spec from the main one; commit

### Task 5: Verification

- [ ] `check`, `lint`, `format:check`, `test`, `build`, `verify:dist`
- [ ] Browser: both themes, 390 px and 1440 px, reduced motion, no JavaScript, anchors, English version
