import type { Study } from '@/types/atlas';

export const sensesStudies: Study[] = [
  {
    id: 'pain-sensitivity',
    chapter: 'physiology',
    topic: 'Pain in the laboratory',
    headline: 'In the lab, women report pain a little sooner. The overlap is wide.',
    context:
      'Across experiments using pressure, heat, cold and electrical stimulation, women reached both their pain threshold and their tolerance limit earlier, with effect sizes of 0.55 and 0.57. The authors showed why earlier studies disagreed: most were too small, and about 41 people per group are needed to detect an effect of this size.',
    effect: {
      kind: 'distribution',
      d: 0.55,
      basis: 'reported',
      axis: {
        label: 'Sensitivity to experimental pain',
        low: 'feels it later',
        high: 'feels it sooner',
        comparative: 'is the more sensitive to pain',
      },
    },
    effectNote:
      'Pooled effect size for pain threshold as reported; tolerance was nearly identical at 0.57.',
    etiology: {
      biology: 'partial',
      culture: 'partial',
      structure: 'minor',
      rationale: {
        biology:
          'Sex hormones and partly different pain pathways, shown mostly in animals, may contribute; well-controlled studies mostly find no effect of the menstrual cycle on pain.',
        culture:
          'Both sexes expect men to be less willing to report pain, and in one experiment men reported less pain to a female experimenter.',
        structure:
          'Laboratory pain is brief and can be stopped at will. Clinical pain, where women are over-represented, is neither.',
      },
      sources: {
        biology: [
          { label: 'Mogil, 2012', doi: '10.1038/nrn3360' },
          { label: 'Iacovides, Avidon & Baker, 2015', doi: '10.1002/ejp.714' },
        ],
        culture: [
          { label: 'Robinson et al., 2001', doi: '10.1054/jpai.2001.24551' },
          { label: 'Levine & De Simone, 1991', doi: '10.1016/0304-3959(91)90149-R' },
        ],
        structure: [{ label: 'Fillingim et al., 2009', doi: '10.1016/j.jpain.2008.12.001' }],
      },
    },
    citation: {
      authors: 'Riley JL, Robinson ME, Wise EA, Myers CD, Fillingim RB',
      year: 1998,
      title: 'Sex differences in the perception of noxious experimental stimuli: a meta-analysis',
      journal: 'Pain, 74(2), 181–187',
      doi: '10.1016/S0304-3959(97)00199-1',
      design: 'Meta-analysis',
      sampleSize: null,
      sampleLabel: 'Pooled laboratory studies of experimental pain in healthy volunteers',
      countries: 'Mostly United States and Europe',
    },
    weird: true,
    caveat:
      'A threshold measured on healthy volunteers says little about how any one patient experiences illness, and nothing about whose pain deserves treatment.',
  },
  {
    id: 'colour-vision',
    chapter: 'physiology',
    topic: 'Red-green colour vision',
    headline: 'One man in twelve sees red and green differently. One woman in 250 does.',
    context:
      'Among people of European descent, about 8% of men and 0.4% of women have an inherited red-green colour deficiency. Rates are lower elsewhere, between 4% and 6.5% in men of Chinese and Japanese ethnicity.',
    effect: {
      kind: 'rate',
      women: 0.004,
      men: 0.08,
      event: 'have a red-green colour deficiency',
      axis: {
        label: 'Liability to red-green deficiency',
        low: 'typical colour vision',
        high: 'red-green deficiency',
        comparative: 'is the likelier to be affected',
      },
    },
    effectNote: 'Prevalence figures are reported directly for populations of European descent.',
    etiology: {
      biology: 'major',
      culture: 'none',
      structure: 'none',
      rationale: {
        biology:
          'The genes for the red and green cone pigments sit on the X chromosome. Men have a single copy, so one altered gene shows; women need the change on both copies.',
        culture: 'Upbringing does not alter cone pigments.',
        structure:
          'Nothing in the cause, but colour-coded maps, signals and charts turn a harmless variation into a daily obstacle.',
      },
      sources: {
        biology: [{ label: 'Deeb, 2005', doi: '10.1111/j.1399-0004.2004.00343.x' }],
        structure: [{ label: 'Cole, 2004', doi: '10.1111/j.1444-0938.2004.tb05056.x' }],
      },
    },
    citation: {
      authors: 'Birch J',
      year: 2012,
      title: 'Worldwide prevalence of red-green color deficiency',
      journal: 'Journal of the Optical Society of America A, 29(3), 313–320',
      doi: '10.1364/JOSAA.29.000313',
      design: 'Systematic review',
      sampleSize: null,
      sampleLabel: 'Population screening surveys from several continents',
      countries: 'Worldwide; headline figures for European descent',
    },
    weird: true,
    caveat:
      'The headline rates apply to people of European descent. This is one of the few differences in the atlas with a simple, single-gene explanation.',
  },
];
