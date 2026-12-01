import type { Study } from '@/types/atlas';

export const cognitionStudies: Study[] = [
  {
    id: 'verbal-fluency',
    chapter: 'psychology',
    topic: 'Verbal fluency',
    headline: 'Women name words slightly faster. The advantage is real and very small.',
    context:
      'Asked to list words beginning with a given letter, women came out ahead by 0.12 to 0.13 standard deviations. For listing members of a category the difference was close to nothing (0.01 to 0.02). Remembering word lists showed a clearer edge of 0.28. The authors also found signs of publication bias.',
    effect: {
      kind: 'distribution',
      d: 0.13,
      basis: 'reported',
      axis: {
        label: 'Phonemic verbal fluency',
        low: 'fewer words per minute',
        high: 'more words per minute',
        comparative: 'names more words',
      },
    },
    effectNote:
      'Upper estimate of the pooled effect for phonemic fluency (0.12–0.13 depending on the model).',
    etiology: {
      biology: 'partial',
      culture: 'partial',
      structure: 'partial',
      rationale: {
        biology:
          'Girls reach early language milestones a little sooner on average, hinting at a small developmental head start.',
        culture:
          'Adults talk more, and more about feelings, with daughters; practice compounds over years.',
        structure:
          'Reading and writing are coded as girls’ subjects in many classrooms, which shapes who invests in them.',
      },
    },
    citation: {
      authors: 'Hirnstein M, Stuebs J, Moè A, Hausmann M',
      year: 2023,
      title: 'Sex/gender differences in verbal fluency and verbal-episodic memory: a meta-analysis',
      journal: 'Perspectives on Psychological Science, 18(1), 67–90',
      doi: '10.1177/17456916221082116',
      design: 'Meta-analysis',
      sampleSize: 355_173,
      sampleLabel: '496 effect sizes from published and unpublished studies',
      countries: 'Mostly Europe and North America',
    },
    weird: true,
    caveat:
      'At this size, 95% of the two groups overlap. The stereotype of the talkative sex rests on a difference most people could never notice.',
  },
  {
    id: 'mental-rotation',
    chapter: 'psychology',
    topic: 'Mental rotation',
    headline: 'Men are moderately better, on average, at turning shapes in the mind.',
    context:
      'More than 200,000 people in 53 nations took the same online task: decide whether two drawings show the same object from different angles. Men scored higher in every nation, by 0.47 standard deviations overall. Against expectation, the gap was wider in wealthier and more gender-equal countries.',
    effect: {
      kind: 'distribution',
      d: -0.47,
      basis: 'reported',
      axis: {
        label: 'Mental rotation score',
        low: 'fewer correct',
        high: 'more correct',
        comparative: 'rotates shapes more accurately',
      },
    },
    effectNote: 'Mean effect size across the 53 national samples.',
    etiology: {
      biology: 'partial',
      culture: 'partial',
      structure: 'minor',
      rationale: {
        biology:
          'The gap appears in every nation sampled and is linked in several studies to androgen exposure before birth.',
        culture:
          'Practice moves it a long way: spatial training and action video games produce large, lasting gains in both sexes.',
        structure:
          'Its growth with national wealth and equality fits neither a purely biological nor a purely social account, and remains unexplained.',
      },
    },
    citation: {
      authors: 'Lippa RA, Collaer ML, Peters M',
      year: 2010,
      title:
        'Sex differences in mental rotation and line angle judgments are positively associated with gender equality and economic development across 53 nations',
      journal: 'Archives of Sexual Behavior, 39(4), 990–997',
      doi: '10.1007/s10508-008-9460-8',
      design: 'Cross-national survey',
      sampleSize: null,
      sampleLabel: 'More than 90,000 women and 111,000 men who took a BBC internet survey',
      countries: '53 nations',
    },
    weird: false,
    caveat:
      'Roughly one woman in three outperforms the average man. Volunteers for an English-language internet survey are not a random slice of any country.',
  },
  {
    id: 'maths-performance',
    chapter: 'psychology',
    topic: 'Mathematics at school',
    population: 'children',
    headline: 'In school mathematics, girls and boys score the same.',
    translation:
      'Pick one girl and one boy from the same grade at random and it is a coin flip who has the higher maths score. Their two distributions overlap by 96%.',
    context:
      'State test results for 7.2 million American pupils, from grade 2 to grade 11, show no meaningful difference in average score at any age: the largest gap in any grade was 0.06 standard deviations, and the overall figure was 0.0065. Boys’ scores were slightly more spread out, which leaves a few more boys at both the top and the bottom.',
    effect: {
      kind: 'distribution',
      d: -0.01,
      basis: 'reported',
      sdRatio: 1.08,
      axis: {
        label: 'Mathematics test score',
        low: 'lower score',
        high: 'higher score',
        comparative: 'scores higher in maths',
      },
    },
    effectNote:
      'Weighted mean effect size of 0.0065, rounded. The spread ratio of 1.08 is the square root of the reported variance ratios, which ran from 1.11 to 1.21.',
    etiologyNote:
      'There is no average difference to explain. What remains is a slightly wider spread among boys: drag the slider to the far end and watch the ratio drift even though the two averages coincide.',
    citation: {
      authors: 'Hyde JS, Lindberg SM, Linn MC, Ellis AB, Williams CC',
      year: 2008,
      title: 'Gender similarities characterize math performance',
      journal: 'Science, 321(5888), 494–495',
      doi: '10.1126/science.1160364',
      design: 'Administrative data',
      sampleSize: 7_204_843,
      sampleLabel: 'State assessment records for grades 2 to 11 in ten US states',
      countries: 'United States',
    },
    weird: true,
    caveat:
      'State tests of the period contained few hard problem-solving items, so they say little about the very top of the range.',
  },
  {
    id: 'reading',
    chapter: 'psychology',
    topic: 'Reading and writing at school',
    population: 'children',
    headline: 'Girls read and write better than boys, and the gap grows through school.',
    translation:
      'Out of 100 random pairs of one girl and one boy aged 17, the girl reads better 59 times and the boy 41 times. Their two distributions overlap by 87%.',
    context:
      'National assessments of 3.9 million American pupils over three decades put girls ahead in reading by 0.19 standard deviations at age 9, 0.30 at 13 and 0.32 at 17. Writing differs more: 0.42, 0.62 and 0.55 at the same ages. Boys are over-represented among the weakest readers.',
    effect: {
      kind: 'distribution',
      d: 0.32,
      basis: 'reported',
      axis: {
        label: 'Reading achievement at age 17',
        low: 'weaker reader',
        high: 'stronger reader',
        comparative: 'reads better',
      },
    },
    effectNote: 'Effect size for reading in grade 12. Writing in the same grade was 0.55.',
    etiology: {
      biology: 'partial',
      culture: 'partial',
      structure: 'partial',
      rationale: {
        biology:
          'A small early advantage in language development may give girls a head start that schooling then amplifies.',
        culture:
          'Reading for pleasure is seen as a girls’ pastime in many peer groups, and boys read less outside school.',
        structure:
          'Classrooms reward sitting still with a text from an early age, which on average suits girls’ earlier self-regulation.',
      },
    },
    citation: {
      authors: 'Reilly D, Neumann DL, Andrews G',
      year: 2019,
      title:
        'Gender differences in reading and writing achievement: evidence from the National Assessment of Educational Progress (NAEP)',
      journal: 'American Psychologist, 74(4), 445–458',
      doi: '10.1037/amp0000356',
      design: 'Administrative data',
      sampleSize: 3_900_000,
      sampleLabel:
        'About 3.0 million pupils assessed in reading (1988–2015) and 0.9 million in writing (1988–2011)',
      countries: 'United States',
    },
    weird: true,
    caveat:
      'The reading gap is several times larger than the gap in mathematics, and attracts a fraction of the attention.',
  },
];
