import type { Study } from '@/types/atlas';

export const personalityStudies: Study[] = [
  {
    id: 'gender-similarities',
    chapter: 'psychology',
    topic: 'The typical psychological difference',
    headline: 'Across 12 million people, the typical psychological difference is small.',
    context:
      'This synthesis pooled 106 meta-analyses and 386 separate comparisons, from attention to self-esteem. The average difference was 0.21 standard deviations, and 85% of all comparisons were small or very small. About 3% were large or very large.',
    effect: {
      kind: 'distribution',
      d: 0.21,
      basis: 'reported',
      axis: {
        label: 'A typical psychological trait',
        low: 'lower',
        high: 'higher',
        comparative: 'scores higher',
      },
    },
    effectNote:
      'The mean absolute effect size across 386 comparisons (SD 0.14). Direction is arbitrary here: it is the size of a typical difference, whichever group it favours.',
    etiologyNote:
      'There is no single origin to weigh: this figure averages hundreds of different traits, each with its own mixture of causes.',
    citation: {
      authors: 'Zell E, Krizan Z, Teeter SR',
      year: 2015,
      title: 'Evaluating gender similarities and differences using metasynthesis',
      journal: 'American Psychologist, 70(1), 10–20',
      doi: '10.1037/a0038208',
      design: 'Meta-analysis',
      sampleSize: 12_238_667,
      sampleLabel: '106 meta-analyses covering more than 20,000 individual studies',
      countries: 'Mostly North America and Europe',
    },
    weird: true,
    caveat:
      'An average of averages. It tells you what to expect from a trait picked at random, not that no large differences exist.',
  },
  {
    id: 'neuroticism',
    chapter: 'psychology',
    topic: 'Tendency to worry',
    headline: 'Women report somewhat more worry and low mood, in nearly every culture surveyed.',
    context:
      'Across 55 nations, women scored higher on neuroticism, the tendency to feel anxiety and low mood, by 0.40 standard deviations on average. Differences in agreeableness, conscientiousness and extraversion were much smaller, between 0.10 and 0.15. Unexpectedly, the gaps were wider in healthier, wealthier and more equal countries.',
    effect: {
      kind: 'distribution',
      d: 0.4,
      basis: 'reported',
      axis: {
        label: 'Neuroticism',
        low: 'calmer',
        high: 'more easily worried',
        comparative: 'scores higher on worry',
      },
    },
    effectNote: 'Mean effect size across the 55 national samples, as reported for neuroticism.',
    etiology: {
      biology: 'partial',
      culture: 'partial',
      structure: 'partial',
      rationale: {
        biology:
          'The difference appears across very different societies and takes its adult form around age 14, consistent with some biological contribution.',
        culture:
          'Its size varies between countries and is largest in European and American cultures, so culture clearly tunes it.',
        structure:
          'The widening in prosperous countries came mainly from men scoring lower there, which suggests living conditions shape how traits are expressed.',
      },
      sources: {
        biology: [{ label: 'De Bolle et al., 2015', doi: '10.1037/a0038497' }],
        culture: [
          { label: 'Costa, Terracciano & McCrae, 2001', doi: '10.1037/0022-3514.81.2.322' },
        ],
      },
    },
    citation: {
      authors: 'Schmitt DP, Realo A, Voracek M, Allik J',
      year: 2008,
      title:
        "Why can't a man be more like a woman? Sex differences in Big Five personality traits across 55 cultures",
      journal: 'Journal of Personality and Social Psychology, 94(1), 168–182',
      doi: '10.1037/0022-3514.94.1.168',
      design: 'Cross-national survey',
      sampleSize: 17_637,
      sampleLabel: 'Self-report questionnaires in 55 nations, many from student samples',
      countries: '55 nations on six continents',
    },
    weird: false,
    caveat:
      'Self-description, not behaviour. People rate themselves against those around them, which complicates comparisons between countries.',
  },
  {
    id: 'agreeableness',
    chapter: 'psychology',
    topic: 'Agreeableness and its sub-facets',
    headline:
      'Women describe themselves as moderately more agreeable. The detail hides inside the big traits.',
    context:
      'Splitting each of the Big Five into two aspects shows what the broad labels conceal. Extraversion looks identical between the sexes (0.08), yet inside it women score higher on enthusiasm (0.23) and men slightly higher on assertiveness (0.09), and the two nearly cancel. Agreeableness is the largest gap, driven by compassion (0.45) more than politeness (0.36).',
    effect: {
      kind: 'distribution',
      d: 0.48,
      basis: 'reported',
      axis: {
        label: 'Agreeableness',
        low: 'more blunt',
        high: 'more accommodating',
        comparative: 'scores higher on agreeableness',
      },
    },
    effectNote:
      'Effect size reported for the Agreeableness domain; aspect-level values are from the same table.',
    etiology: {
      biology: 'partial',
      culture: 'partial',
      structure: 'minor',
      rationale: {
        biology:
          'Women score higher on agreeableness and warmth across 26 cultures, and young primates show some sex differences in social behaviour.',
        culture:
          'Social role theory proposes that gender-role expectations shape self-images, which questionnaires then capture.',
        structure:
          'The same theory proposes that daily roles, such as caring work, feed back into traits.',
      },
      sources: {
        biology: [
          { label: 'Costa, Terracciano & McCrae, 2001', doi: '10.1037/0022-3514.81.2.322' },
          { label: 'Lonsdorf, 2017', doi: '10.1002/jnr.23862' },
        ],
        culture: [{ label: 'Eagly & Wood, 1999', doi: '10.1037/0003-066X.54.6.408' }],
        structure: [{ label: 'Eagly & Wood, 1999', doi: '10.1037/0003-066X.54.6.408' }],
      },
    },
    citation: {
      authors: 'Weisberg YJ, DeYoung CG, Hirsh JB',
      year: 2011,
      title: 'Gender differences in personality across the ten aspects of the Big Five',
      journal: 'Frontiers in Psychology, 2, 178',
      doi: '10.3389/fpsyg.2011.00178',
      design: 'Questionnaire study',
      sampleSize: 2_643,
      sampleLabel: '1,751 women and 892 men from community and online samples',
      countries: 'Canada and United States',
    },
    weird: true,
    caveat:
      'Four in five people sit in the shared zone. Knowing someone is a woman tells you very little about how agreeable she is.',
  },
  {
    id: 'interests',
    chapter: 'psychology',
    topic: 'People versus things',
    headline:
      'Men lean toward working with things, women toward working with people. It is one of the largest gaps in psychology.',
    context:
      'Half a million people answered vocational interest questionnaires. On the dimension running from things to people the difference was 0.93 standard deviations. Interest in engineering differed even more (1.11), interest in science and mathematics far less (0.36 and 0.34).',
    effect: {
      kind: 'distribution',
      d: 0.93,
      basis: 'reported',
      axis: {
        label: 'Vocational interest',
        low: 'drawn to things',
        high: 'drawn to people',
        comparative: 'is the more drawn to working with people',
      },
    },
    effectNote: 'Effect size reported for the Things–People dimension.',
    etiology: {
      biology: 'partial',
      culture: 'partial',
      structure: 'minor',
      rationale: {
        biology:
          'Toy preferences differ strongly from toddlerhood, and girls exposed to high prenatal androgens prefer boy-typed toys and later show more things-oriented interests.',
        culture:
          'Six-year-olds already know which jobs are gendered, and how questionnaire items are written can substantially change the measured gap.',
        structure:
          'Women’s entry into US law and medical schools rose sharply after 1970, helped by access to the contraceptive pill.',
      },
      sources: {
        biology: [
          { label: 'Berenbaum & Hines, 1992', doi: '10.1111/j.1467-9280.1992.tb00028.x' },
          { label: 'Beltz, Swanson & Berenbaum, 2011', doi: '10.1016/j.yhbeh.2011.06.002' },
        ],
        culture: [{ label: 'Liben, Bigler & Krogh, 2001', doi: '10.1006/jecp.2000.2611' }],
        structure: [{ label: 'Goldin & Katz, 2002', doi: '10.1086/340778' }],
      },
    },
    citation: {
      authors: 'Su R, Rounds J, Armstrong PI',
      year: 2009,
      title: 'Men and things, women and people: a meta-analysis of sex differences in interests',
      journal: 'Psychological Bulletin, 135(6), 859–884',
      doi: '10.1037/a0017364',
      design: 'Meta-analysis',
      sampleSize: 503_188,
      sampleLabel: 'Norm samples from the technical manuals of 47 interest inventories',
      countries: 'Mostly United States and Canada',
    },
    weird: true,
    caveat:
      'Interest is not ability, and nearly two-thirds of the two groups still overlap. Many women prefer things and many men prefer people.',
  },
];
