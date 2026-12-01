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
          'Oxytocin, released under stress and amplified by oestrogen, promotes affiliation in animal studies; findings in humans replicate poorly.',
        culture:
          'Men who endorse traditional masculine norms, especially self-reliance, are less likely to seek psychological help.',
        structure:
          'Women expect more self-disclosure and intimacy from friends than men do, so talk-based support may be closer to hand.',
      },
      sources: {
        biology: [
          { label: 'Taylor et al., 2000', doi: '10.1037/0033-295X.107.3.411' },
          { label: 'Nave, Camerer & McCullough, 2015', doi: '10.1177/1745691615600138' },
        ],
        culture: [{ label: 'Wong et al., 2017', doi: '10.1037/cou0000176' }],
        structure: [{ label: 'Hall, 2011', doi: '10.1177/0265407510386192' }],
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
        biology:
          'The gap emerges around puberty; in one cohort, reaching mid-puberty predicted girls’ higher depression rates better than age did.',
        culture:
          'From childhood, girls express sadness and anxiety slightly more and boys anger slightly more, though the differences are very small.',
        structure:
          'Women are more exposed to some known risk factors, notably childhood sexual abuse (18% against 7.6% worldwide) and rape.',
      },
      sources: {
        biology: [{ label: 'Angold, Costello & Worthman, 1998', doi: '10.1017/S003329179700593X' }],
        culture: [{ label: 'Chaplin & Aldao, 2013', doi: '10.1037/a0030737' }],
        structure: [
          { label: 'Stoltenborgh et al., 2011', doi: '10.1177/1077559511403920' },
          { label: 'Hyde & Mezulis, 2020', doi: '10.1097/HRP.0000000000000230' },
        ],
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
      'When anger, heavy drinking and risk-taking are counted as symptoms, men and women meet depression criteria at similar rates (Martin et al., 2013).',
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
          'Men score higher on sensation-seeking, and testosterone correlates only weakly with risk-taking, about as weakly as oestradiol does.',
        culture:
          'One proposed explanation is that norms tolerate anger and heavy drinking more in men, steering similar distress into different outlets.',
        structure:
          'Men consult doctors less often, and self-reliance norms predict less help-seeking.',
      },
      sources: {
        biology: [
          { label: 'Cross, Copping & Campbell, 2011', doi: '10.1037/a0021591' },
          { label: 'Kurath & Mata, 2018', doi: '10.1016/j.neubiorev.2018.05.003' },
        ],
        structure: [
          { label: 'Wang et al., 2013', doi: '10.1136/bmjopen-2013-003320' },
          { label: 'Wong et al., 2017', doi: '10.1037/cou0000176' },
        ],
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
