import type { Study } from '@/types/atlas';

export const personalityStudies: Study[] = [
  {
    id: 'gender-similarities',
    chapter: 'psychology',
    topic: 'The typical psychological difference',
    headline: 'Across 12 million people, the typical psychological difference is small.',
    context:
      'This synthesis pooled 106 meta-analyses and 386 separate comparisons, from attention to self-esteem. The average difference was 0.21 standard deviations, and 85% of all comparisons were small or very small. Only a handful were large.',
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
          'The difference shows up in very different societies and widens around puberty, which points to some biological contribution.',
        culture:
          'Its size varies several-fold between countries, so culture clearly tunes it, including which feelings each sex is allowed to admit to.',
        structure:
          'The widening in prosperous countries came mainly from men scoring lower there, which suggests living conditions shape how traits are expressed.',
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
          'Differences in nurturance appear across cultures and in other primates, consistent with some inherited component.',
        culture:
          'Girls are praised for being considerate and boys for standing their ground, and questionnaires capture the self-image that results.',
        structure:
          'Roles feed back into traits: people in caring jobs and caring roles practise accommodation daily.',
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
          'Play preferences diverge in infancy and shift with prenatal hormone exposure, which suggests an early push that later choices build on.',
        culture:
          'Children learn early which jobs belong to whom, and interest inventories ask about occupations that already carry a gender label.',
        structure:
          'Interest follows opportunity. Medicine and law went from overwhelmingly male to balanced within two generations of opening up.',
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
