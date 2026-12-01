# Overlap

An interactive atlas of peer-reviewed research on where women and men differ, where they do not, and how large the shared middle is. Every finding opens with one plain sentence, then lets the reader look at it three ways: a sculpture of 4,000 simulated people, a precise curve, and a crowd that can be counted.

The project is private. It is a static Next.js application with no backend and no tracking.

## Getting started

Requires Node 20 or later.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit, strict
npm run build      # production build
npm run start      # serve the production build
```

A WebGL 2 capable browser is needed for the sculpture. Fonts are fetched from Google Fonts at build time.

## How to read a finding

| Figure | Meaning |
| --- | --- |
| Overlap | The share of the two bell curves that coincides. 100% means the groups are indistinguishable on that trait. |
| Out of 100 pairs | Pick one woman and one man at random, 100 times. How often each one scores higher. |
| Effect size d | The gap between the two averages, in standard deviations. Shown last, for readers who want it. |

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

Magnitude labels follow Hyde (2005): up to 0.10 negligible, 0.35 small, 0.65 moderate, 1.00 large.

### Three kinds of result

Studies do not all report the same thing, and the atlas does not pretend they do. Each record in `src/data/studies/` declares one of three effect kinds:

- `distribution`: a standardized difference. Flagged `reported` when the authors give it and `derived` when it is computed from their published means, spreads or ratios. The derivation is written out in the study's `effectNote`.
- `rate`: two proportions, such as 42% and 31%. The crowd view shows them literally. The curve and sculpture views draw the latent-threshold model above, with the threshold locked where the reported rates fall, and say so on screen.
- `gap`: two averages or two shares with no reported spread. These are drawn as two columns, never as curves, and the crowd view is offered only when the two values are shares of one whole.

### What is simulated and what is not

- The 4,000 points in the sculpture and the 200 dots in the crowd are simulated people drawn from the reported statistics. A point is coloured pearl when it lies under both curves; the share of pearl points equals the overlapping coefficient by construction.
- In the crowd view each group stands one person per percentile in columns 0.3 SD wide. The number of shared spots is trimmed to `round(100 × OVL)` so the picture counts what the statistic states.
- The mosaic draws one person independently on eight traits. Real traits correlate modestly, so real profiles are slightly less scattered. The figure "share of people on their own side on all eight" is the product of `Φ(|d| / 2)` across traits under that same assumption.
- The thermostat panel uses Fanger's comfort equation for men and multiplies women's odds of dissatisfaction by the pooled ratio of 1.74. The sleeping-pill panel is a one-compartment model calibrated to reproduce the FDA's shares at eight hours. The chronobiology dial uses stylised curves. All three are labelled as illustrative in the interface.
- The three-part "where it comes from" bar is an editorial reading of the literature, not a measured decomposition. It is omitted where no single origin could honestly be weighed.

## Dataset

28 studies in three chapters, plus five everyday guides in `src/data/empathyGuides.ts`. Every record carries authors, year, journal, DOI, design, sample, countries, a WEIRD flag, a caveat and, where the interpretation is contested, the competing explanations with their own DOIs.

| Chapter | Topics |
| --- | --- |
| Body and medicine | thermal comfort, circadian period, grip strength, ultra-endurance fatigue, pain thresholds, colour vision, heart-attack symptoms, zolpidem clearance, autoimmune prevalence |
| Mind and stress | the typical psychological difference, neuroticism, agreeableness and its aspects, vocational interests, verbal fluency, mental rotation, mathematics, reading, coping under stress, depression, externalizing |
| Work and culture | the parenthood penalty, long-hours careers, unpaid work, the gender-equality paradox, competition in the laboratory and in a matrilineal society, deaths from overwork, survival in crises |

### Verification

Every DOI was resolved against Crossref. Headline figures were checked against the paper's abstract or an open full text. A few could be confirmed only through secondary sources, and are worth re-checking against the typeset article before any public release:

- Schmitt et al. (2008): the per-trait effect sizes (0.40, 0.15, 0.12, 0.10) are quoted by a later paper.
- Lippa et al. (2010): the overall mental-rotation effect of 0.47 is quoted in later work by the same authors.
- Tamres et al. (2002): the abstract confirms that seeking emotional support is the largest coping difference, but not its size. The atlas uses a round 0.2 and says so in the study's note.
- Karjalainen (2012), Riley et al. (1998), Jacobson et al. (1997): totals pooled across source studies are described in words, without an invented N.
- Zarulli et al. (2018): the two life expectancies for the Irish famine are consistent with the verified difference of 3.70 years but were not read from the table directly.

### Adding a study

1. Add a record to the relevant file in `src/data/studies/`; the `Study` type in `src/types/atlas.ts` documents every field.
2. Pick the effect kind that matches what the paper reports. Do not convert a gap into a curve.
3. Write the headline as a sentence a visitor could repeat, and the `effectNote` as the audit trail for the number.
4. Run `npm run typecheck`. The sculpture, list, crowd and continuum pick the study up automatically.

## Visual architecture

One fixed full-viewport WebGL canvas sits behind the page. The DOM tells it where to stand; it never drives React.

```
store (Zustand) ──► fieldMotion.advanceField() ──► springs ──► shader uniforms
      ▲                      ▲
 user input          sceneBridge (stage rectangles, pointer)
                             ▲
                  scroll and resize handlers
```

- `src/scene/ParticleField.tsx` renders one `InstancedMesh` of icosahedra with a custom `ShaderMaterial`. Per-instance attributes hold each person's group, normal deviate, random seeds and precomputed positions for the continuum and the mosaic.
- `src/shaders/distribution.vert` computes the bell-curve position on the GPU from the live effect size, so changing study is a uniform change, not a buffer upload. It also classifies each point as shared or not, slices the tail beyond the scrubber, and staggers every morph through the crowd with the closed-form step response of an underdamped spring.
- `src/shaders/distribution.frag` draws each sphere as a tight core plus a faint halo and sums light additively in display space, so the glow builds only where people coincide.
- `src/scene/fieldMotion.ts` resolves the store into targets once per frame and advances a set of damped springs (`src/scene/springs.ts`). It also frames each state inside the DOM rectangle published by `useStageAnchor`.
- States: a ring of clusters, one per study, ordered from most alike to most different; two ridges for any distribution or rate; two columns for a gap; eight stacked lanes with one person's thread for the mosaic.
- Labels inside the sculpture are DOM nodes pinned to 3D positions, so they stay sharp at any pixel density. Precise overlays (`PrecisionBellCurve`, `ChronobiologyDial`, the two physiology panels) are SVG built with `d3-scale` and `d3-shape`; the crowd is a high-DPI 2D canvas with its own spring loop that sleeps when at rest.

### Performance rules

- No React state is set inside `useFrame`; the render loop reads `useOverlapStore.getState()` and a mutable bridge object.
- No allocation per frame in the scene: springs, uniforms and vectors are created once.
- Layout is measured on scroll and resize, never per frame.
- 4,000 particles on desktop and 1,600 on small or touch screens. If the frame rate declines, the pixel ratio drops to 1 and 40% of instances are shed; instance order is shuffled so any prefix is an unbiased sample, and sphere size compensates to keep total light constant.
- Smooth scrolling and pointer sway are disabled under `prefers-reduced-motion`.

## Project structure

```
src/
  app/                    layout, global styles, page composition
  types/atlas.ts          domain types
  engine/                 statistics, plain-English translators, crowd layout, mosaic, rhythm models
  data/                   studies by theme, chapters, hero steps, mosaic traits, empathy guides
  store/useOverlapStore.ts
  scene/                  canvas, particle field, springs, motion targets, 3D-anchored labels
  shaders/                distribution.vert, distribution.frag
  components/
    viz/                  bell curve, crowd, dial, constellation, balance bar, physiology panels
    editorial/            hero, study explorer, rhythm, mosaic and translator sections, citation drawer
    shell/                smooth scroll, navigation, footer, canvas mount
    ui/                   number ticker, overlap glyph
  hooks/                  element size, stage anchoring, section focus
  theme/palette.ts
```

Shader sources are imported as strings through the Turbopack rule in `next.config.ts`.

## Limits worth stating

- Nearly all of this research sorted participants into two categories. The atlas reports the findings as published; it does not claim the categories are exhaustive.
- Most samples come from wealthy Western countries. Each study is flagged when that is the case.
- A difference between averages describes groups. It predicts little about any one person, says nothing by itself about cause, and nothing at all about what anyone should do.
