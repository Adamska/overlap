import type { Study } from '@/types/atlas';

export const distressStudies: Study[] = [
  {
    id: 'stress-coping',
    chapter: 'psychology',
    topic: 'What people do under stress',
    headline: 'Under stress, women turn to other people a little more often than men do.',
    context:
      'Fight-or-flight was mapped mostly on male animals and men. Taylor and colleagues proposed a second pattern, tend-and-befriend: protecting dependants and seeking allies, supported by oxytocin. The coping meta-analysis that followed found women using most strategies more than men, most of all seeking emotional support, talking themselves through it and ruminating. The differences were modest.',
    effect: {
      kind: 'distribution',
      d: 0.2,
      basis: 'derived',
      axis: {
        label: 'Seeking emotional support when stressed',
        low: 'handles it alone',
        high: 'reaches out',
        comparative: 'is the likelier to reach out',
      },
    },
    effectNote:
      'A round figure for the largest coping differences. The meta-analysis reports its strongest effect for seeking emotional support; the published value for rumination, next in line, is 0.19 as tabulated by Hyde (2005).',
    etiology: {
      biology: 'partial',
      culture: 'partial',
      structure: 'minor',
      rationale: {
        biology:
          'Oxytocin, released under stress and amplified by oestrogen, promotes affiliation in animal studies. Direct evidence in humans is thinner.',
        culture:
          'Boys learn early that asking for comfort costs status. A man who copes alone is often doing what he was taught strength looks like.',
        structure:
          "Women's friendships and family ties are more often organised around talk, so support is simply closer to hand.",
      },
    },
    citation: {
      authors: 'Tamres LK, Janicki D, Helgeson VS',
      year: 2002,
      title:
        'Sex differences in coping behavior: a meta-analytic review and an examination of relative coping',
      journal: 'Personality and Social Psychology Review, 6(1), 2–30',
      doi: '10.1207/S15327957PSPR0601_1',
      design: 'Meta-analysis',
      sampleSize: null,
      sampleLabel: 'Pooled studies of how adults and adolescents cope with stressors',
      countries: 'Mostly United States',
    },
    weird: true,
    caveat:
      'About nine in ten people fall in the shared zone. Both patterns, pulling close and pulling away, are common in both sexes.',
    competing: [
      {
        lens: 'The theory behind the finding',
        claim:
          'Tend-and-befriend: alongside fight-or-flight, females respond to threat by protecting offspring and affiliating with others, a pattern supported by oxytocin and endogenous opioids.',
        source: 'Taylor, Klein, Lewis, Gruenewald, Gurung & Updegraff, 2000, Psychological Review',
        doi: '10.1037/0033-295X.107.3.411',
      },
    ],
  },
  {
    id: 'depression',
    chapter: 'psychology',
    topic: 'Distress turned inward',
    headline:
      'Women report more depressive symptoms. The gap opens at puberty and is smaller than its reputation.',
    context:
      'In nationally representative samples from more than 90 countries, the difference in symptoms was 0.27 standard deviations. Diagnosis shows it more starkly: women were about twice as likely to be diagnosed with major depression. The gap is already present at 12, peaks between 13 and 15, then narrows and holds steady through adulthood.',
    effect: {
      kind: 'distribution',
      d: 0.27,
      basis: 'reported',
      axis: {
        label: 'Depressive symptoms',
        low: 'fewer symptoms',
        high: 'more symptoms',
        comparative: 'reports more depressive symptoms',
      },
    },
    effectNote:
      'Pooled effect size for symptom scales (95% CI 0.26–0.29). For diagnoses the odds ratio was 1.95, peaking at 3.02 for ages 13 to 15.',
    etiology: {
      biology: 'partial',
      culture: 'partial',
      structure: 'partial',
      rationale: {
        biology: 'The gap opens at puberty in every region studied, in step with hormonal change.',
        culture:
          'Girls are encouraged to notice and voice sadness and boys to mask it, so the same distress is counted in one group and missed in the other.',
        structure:
          'Women carry more of the known triggers, including sexual violence, poverty and unpaid care.',
      },
    },
    citation: {
      authors: 'Salk RH, Hyde JS, Abramson LY',
      year: 2017,
      title:
        'Gender differences in depression in representative national samples: meta-analyses of diagnoses and symptoms',
      journal: 'Psychological Bulletin, 143(8), 783–822',
      doi: '10.1037/bul0000102',
      design: 'Meta-analysis',
      sampleSize: 1_922_064,
      sampleLabel:
        '95 articles on symptoms; a further 1,716,195 people in 65 articles on diagnoses',
      countries: 'More than 90 nations',
    },
    weird: false,
    caveat:
      'Symptom scales count sadness and worry. Distress that shows up as drinking or anger, more common in men, goes largely uncounted.',
  },
  {
    id: 'externalizing',
    chapter: 'psychology',
    topic: 'Distress turned outward',
    headline: 'Distress turns inward more often in women, and outward more often in men.',
    context:
      'In a survey of 43,093 American adults, 22.9% of women and 13.1% of men had experienced major depression. For alcohol dependence the figures reverse: 17.4% of men and 8.0% of women. Modelled as two underlying tendencies, women sat 0.45 standard deviations higher on turning distress inward, and men 0.38 higher on acting it out.',
    effect: {
      kind: 'distribution',
      d: -0.38,
      basis: 'reported',
      axis: {
        label: 'Externalizing tendency',
        low: 'less prone to act out',
        high: 'more prone to act out',
        comparative: 'is the more prone to act distress out',
      },
    },
    effectNote:
      'Standardised latent mean difference for lifetime externalizing liability (women −0.378 SD relative to men). The internalizing difference was +0.445 SD.',
    etiology: {
      biology: 'partial',
      culture: 'partial',
      structure: 'partial',
      rationale: {
        biology:
          'Impulsivity and sensation-seeking differ modestly from childhood, and testosterone is linked to risk-taking.',
        culture:
          'Anger and drinking are tolerated in men where tears are not, so the same pain is steered into different channels.',
        structure:
          'Men are less likely to be offered or to seek help early, and untreated distress more often ends in substance use.',
      },
    },
    citation: {
      authors: 'Eaton NR, Keyes KM, Krueger RF, Balsis S, et al.',
      year: 2012,
      title:
        'An invariant dimensional liability model of gender differences in mental disorder prevalence: evidence from a national sample',
      journal: 'Journal of Abnormal Psychology, 121(1), 282–288',
      doi: '10.1037/a0024780',
      design: 'Population survey',
      sampleSize: 43_093,
      sampleLabel: '24,575 women and 18,518 men interviewed in a national survey, 2001–2002',
      countries: 'United States',
    },
    weird: true,
    caveat:
      'The two patterns are tendencies, not types: 85% of the two groups overlap, and many people show both.',
  },
];
