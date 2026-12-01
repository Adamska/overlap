# Overlap

An interactive atlas of research on where women and men differ, where they do not, and how large the shared middle is. Every finding opens with one plain sentence, then a picture: two curves filled with simulated people, or a crowd of one hundred that can be counted. A second part checks 44 things people commonly say against the research, guess first, verdict second.

The project is private. It is a static Next.js application with no backend and no tracking.

## Getting started

Requires Node 20 or later.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit, strict
npm run lint       # eslint
npm run test       # vitest: statistics, crowd counts, units, dataset integrity
npm run check      # all three
npm run build      # production build, one static page per study
npm run start      # serve the production build
```

Every chart has an SVG or canvas version, so the page works without WebGL; only the particle scene is skipped. Fonts are fetched from Google Fonts at build time. Set `NEXT_PUBLIC_CORRECTIONS_URL` to show a "Report an error" link on each study.

Each study has its own address, `/study/<id>`, with a generated share image.

## How to read a finding

| Figure | Meaning |
| --- | --- |
| Overlap | The share of the two bell curves that coincides. 100% means the groups are indistinguishable on that trait. |
| Out of 100 pairs | Pick one woman and one man at random, 100 times. How often each one scores higher. |
| Effect size d | The gap between the two averages, in standard deviations. Folded under "For statisticians". |

Colour carries the same meaning everywhere: gold for women, verdigris for men, pearl for the ground they share.

## Statistical methodology

All statistics live in `src/engine/statistics.ts` and are pure functions. Both groups are placed on one axis measured in pooled standard deviations and centred on the midpoint between their means, so women sit at `+d/2` and men at `-d/2`, with `d` positive when women score higher.

| Quantity | Formula | Notes |
| --- | --- | --- |
| Overlapping coefficient | `OVL = 2 Φ(-|d| / 2)` | Equal spreads. With unequal spreads, `∫ min(f, g) dx` is integrated numerically. |
| Probability of superiority | `P(W > M) = Φ(d / √2)` | Rounded to whole pairs for the "out of 100 pairs" sentence. |
| Cohen's U3 | `Φ(|d|)` | Share of one group below the other group's average. |
| Tail share | `1 - Φ((t - μ) / σ)` | Used by the tail scrubber; the ratio of the two shares is reported in words. |
| Unequal spread | `σ_w = √(2 / (1 + r²))`, `σ_m = r σ_w` | `r` is men's SD over women's, chosen so the pooled variance stays 1. |
| Rates to curves | `d = Φ⁻¹(p_w) - Φ⁻¹(p_m)`, `t = d/2 - Φ⁻¹(p_w)` | Liability-threshold model: one shared cut-off on a latent normal tendency. |
| Odds ratio to d | `d = ln(OR) × √3 / π` | Logistic approximation, used once (thermal comfort). |
| Several traits | `D = √(Σ dᵢ²)`, `OVL = 2 Φ(−D/2)`, accuracy `Φ(D/2)` | Combined-traits section; assumes independent traits. |
| Measured units | `x_real = mid + x · √((σ_w² + σ_m²) / 2)` | Only where the source reports both means and SDs (grip strength, circadian period). |

Magnitude labels follow Hyde (2005): up to 0.10 negligible, 0.35 small, 0.65 moderate, 1.00 large.

### Three kinds of result

Studies do not all report the same thing, and the atlas does not pretend they do. Each record in `src/data/studies/` declares one of three effect kinds:

- `distribution`: a standardized difference. Flagged `reported` when the authors give it and `derived` when it is computed from their published means, spreads or ratios. The derivation is written out in the study's `effectNote`.
- `rate`: two proportions, such as 42% and 31%. The crowd view, shown first, draws them literally. The curve view draws the latent-threshold model above, with the threshold locked where the reported rates fall, and says so on screen.
- `gap`: two averages or two shares with no reported spread. These are drawn as two columns, never as curves, and the crowd view is offered only when the two values are shares of one whole.

### What is simulated and what is not

- The 4,000 particles and the 200 dots in the crowd are simulated people drawn from the reported statistics. A point is coloured pearl when it lies under both curves; the share of pearl points equals the overlapping coefficient by construction.
- In the crowd view each group stands one person per percentile in columns 0.3 SD wide. The number of shared spots is trimmed to `round(100 × OVL)` so the picture counts what the statistic states.
- The mosaic draws one person independently on eight traits. Real traits correlate modestly, so real profiles are slightly less scattered. The figure "share of people on their own side on all eight" is the product of `Φ(|d| / 2)` across traits under that same assumption.
- The combined-traits cloud gives every simulated person three independent scores. Real traits correlate, which can move the true separation either way; the interface says so.
- The rhythm panels contain no models: the body-clock dial draws fifteen percentiles of each group's measured period, the thermostat panel multiplies out the study's own per-degree estimates, and the sleeping-pill panel shows the FDA's measured shares as people. Their figures live in `src/data/rhythms.ts`.
- "Where it comes from" gives biology, upbringing and institutions one of four plain levels. The levels are an editorial reading; each explanation either links the paper behind it or is worded as a hypothesis, and causes nobody has studied are marked as such.
- The evidence badge (`src/engine/evidence.ts`) is a mechanical grade: syntheses, very large samples and full-population records are strong, single studies with over 1,000 people moderate, smaller ones limited. Sources that are not peer-reviewed research articles are capped at moderate and labelled.

## Dataset

28 studies in three chapters, 44 true-or-false claims in `src/data/claims/`, and five everyday guides in `src/data/empathyGuides.ts`. Every study carries authors, year, journal, DOI, design, sample, countries, a WEIRD flag, a caveat and, where the interpretation is contested, the competing explanations with their own DOIs. Every claim carries a verdict on a six-step scale, the verified figure, an evidence grade, the main source and, where useful, a second source that qualifies it.

Two sources are not peer-reviewed research articles and are labelled in the interface: the OECD working paper on unpaid work (Miranda, 2011) and the NEJM commentary on zolpidem (Farkas et al., 2013), which reports FDA trial data. One claim rests on a book chapter (Rosenfeld, 2018).

| Chapter | Topics |
| --- | --- |
| Body and medicine | thermal comfort, circadian period, grip strength, ultra-endurance fatigue, pain thresholds, colour vision, heart-attack symptoms, zolpidem clearance, autoimmune prevalence |
| Mind and stress | the typical psychological difference, neuroticism, agreeableness and its aspects, vocational interests, verbal fluency, mental rotation, mathematics, reading, coping under stress, depression, externalizing |
| Work and culture | the parenthood penalty, long-hours careers, unpaid work, the gender-equality paradox, competition in the laboratory and in a matrilineal society, deaths from overwork, survival in crises |

| Claim theme | Examples |
| --- | --- |
| Love and sex | talkativeness, mate preferences, who ends marriages, sex drive, the orgasm gap, loneliness, jealousy |
| Health | heart disease, the suicide paradox, doctor visits, pain relief, drug side effects, crash safety, autism and ADHD ratios, insomnia, fathers' depression |
| Body and brain | variability, brain size, hemispheres, testosterone, toy preferences, the sport gap, multitasking |
| Work and money | the pay gap as usually stated and its causes, negotiation, the motherhood penalty, board quotas, leadership, workplace deaths, the pink tax |
| Discrimination | hiring in both directions, sentencing, grading, stereotype threat, partner violence, teaching evaluations, blind auditions |

### Verification

All 167 DOIs in `src/data` were resolved against Crossref on 1 December 2026, and every labelled source was matched to its first author. Headline figures were checked against the paper's abstract or an open full text; figures that could not be checked there were left out rather than estimated. Every explanatory sentence was audited the same way. A few figures could be confirmed only through secondary sources or working-paper versions, and are worth re-checking against the typeset article before any public release:

- Schmitt et al. (2008): the per-trait effect sizes (0.40, 0.15, 0.12, 0.10) are quoted by a later paper.
- Lippa et al. (2010): the overall mental-rotation effect of 0.47 is quoted in later work by the same authors.
- Tamres et al. (2002): the abstract confirms that seeking emotional support is the largest coping difference, but not its size. The atlas uses a round 0.2 and says so in the study's note.
- Karjalainen (2012), Riley et al. (1998), Jacobson et al. (1997): totals pooled across source studies are described in words, without an invented N.
- Zarulli et al. (2018): the two life expectancies for the Irish famine are consistent with the verified difference of 3.70 years but were not read from the table directly.
- Starr (2015): the 63% longer federal sentences were read in the 2012 working-paper version.
- Richardson et al. (2020) and Falk & Hermle (2018): the correlations quoted in the gender-equality paradox entry were read in the full text and a working-paper version respectively.

### Adding a study

1. Add a record to the relevant file in `src/data/studies/`; the `Study` type in `src/types/atlas.ts` documents every field.
2. Pick the effect kind that matches what the paper reports. Do not convert a gap into a curve.
3. Write the headline as a sentence a visitor could repeat, and the `effectNote` as the audit trail for the number.
4. Run `npm run check`. The list, curves, crowd, share page and opening ring pick the study up automatically, and the tests check its DOI, rates and units.

## Visual architecture

One fixed full-viewport WebGL canvas sits behind the page. The DOM tells it where to stand; it never drives React. It renders on demand: store changes, scrolling and pointer moves request a frame, and the scene keeps requesting frames only while something is still moving.

```
store (Zustand) ──► fieldMotion.advanceField() ──► springs ──► shader uniforms
      ▲                      ▲
 user input          sceneBridge (registered stage element, pointer)
```

- `src/scene/ParticleField.tsx` draws one `InstancedMesh` of four-vertex camera-facing sprites. Per-instance attributes hold each person's group, normal deviate, random seeds and precomputed positions for the ring, the mosaic and the combined-traits cloud.
- `src/shaders/distribution.vert` computes every position on the GPU from live uniforms, so changing study is a uniform change, not a buffer upload. It classifies each person as shared or not, brightens the tail beyond the scrubber, and staggers each morph with the closed-form step response of an underdamped spring.
- `src/shaders/distribution.frag` shades each sprite as a sphere seen head-on, a tight core plus a faint halo, and sums light additively so the glow builds only where people coincide.
- `src/scene/fieldMotion.ts` turns the store into spring targets once per frame. For curves it measures the registered SVG frame and maps x and density onto exactly the same pixels as the SVG (`curveFrame` in the statistics engine is shared by both), then follows the page rigidly while scrolling.
- Where 3D earns its place: the opening ring, where every cluster is a clickable study; the mosaic, where eight traits stack in depth; and the combined-traits cloud, where each axis is a real trait. Curves are flat.
- Labels inside the scene are DOM nodes pinned to 3D positions, so they stay sharp. Charts are SVG built with `d3-scale` and `d3-shape`; the crowd is a high-DPI 2D canvas whose spring loop sleeps when at rest.

### Performance rules

- No React state is set inside `useFrame`; the render loop reads `useOverlapStore.getState()` and a mutable bridge object.
- No allocation per frame in the scene: springs, uniforms and vectors are created once.
- One layout read per rendered frame, for the focused stage only; nothing is measured while the scene is idle.
- Pixel ratio capped at 1.5 (1.25 on small or touch screens), no antialiasing, native scrolling.
- 4,000 particles on desktop and 1,600 on small or touch screens. If the frame rate declines, the pixel ratio drops to 1 and 40% of instances are shed; instance order is shuffled so any prefix is an unbiased sample, and sprite size compensates to keep total light constant.
- Sections below the atlas load as separate chunks. Pointer sway, auto-rotation and smooth jumps are disabled under `prefers-reduced-motion`.

## Project structure

```
src/
  app/                    layout, global styles, home page, /study/[id] pages and share images
  types/atlas.ts          domain types
  types/claims.ts         claim and verdict types
  engine/                 statistics, plain-English translators, crowd layout, mosaic, units, evidence grade, search
  data/                   studies by theme, claims by theme, rhythm figures, hero steps, mosaic traits, empathy guides
  store/useOverlapStore.ts
  scene/                  canvas, particle field, springs, motion targets, 3D-anchored labels
  shaders/                distribution.vert, distribution.frag
  components/
    viz/                  bell curve and axis, crowd, clock drift, cycle, thermostat, pill, constellation, drivers
    claims/               true-or-false cards, verdict scale, section
    editorial/            hero, study explorer and panel, combined traits, mosaic, rhythms, translator, source drawer
    shell/                atlas composition, deep links, store seed, navigation, footer, canvas mount
    ui/                   number ticker, overlap glyph
  hooks/                  element size, stage anchoring, section focus
  theme/palette.ts
tests/                    vitest suites
```

Continuous integration (`.github/workflows/ci.yml`) runs typecheck, lint, tests and build on every push and pull request.

Shader sources are imported as strings through the Turbopack rule in `next.config.ts`.

## Limits worth stating

- Nearly all of this research sorted participants into two categories. The atlas reports the findings as published; it does not claim the categories are exhaustive.
- Most samples come from wealthy Western countries. Each study is flagged when that is the case.
- Text contrast meets WCAG AA (at least 6.6:1 for secondary text), and gold and verdigris stay distinct under simulated protanopia, deuteranopia and tritanopia. The interface is in English only.
- A difference between averages describes groups. It predicts little about any one person, says nothing by itself about cause, and nothing at all about what anyone should do.
