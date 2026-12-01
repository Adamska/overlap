import type { Study } from '@/types/atlas';

export const cultureStudies: Study[] = [
  {
    id: 'equality-paradox',
    chapter: 'society',
    topic: 'The gender-equality paradox',
    population: 'children',
    headline:
      'In more equal countries, fewer women choose science degrees. Why is fiercely disputed.',
    translation:
      'Science is the strongest school subject for 24 girls in every 100, and for 38 boys in every 100.',
    context:
      'Among 472,242 fifteen-year-olds in 67 countries, girls matched or beat boys in science in two of every three countries. But personal strengths differed: science was the best subject of 24% of girls and 38% of boys, while reading was the best subject of 51% of girls and 20% of boys. Countries scoring higher on gender equality showed a lower propensity of women, relative to men, to graduate in science and technology.',
    effect: {
      kind: 'rate',
      women: 0.24,
      men: 0.38,
      event: 'have science as their strongest school subject',
      axis: {
        label: 'Science as a personal strength',
        low: 'another subject is stronger',
        high: 'science is strongest',
        comparative: 'is the likelier to have science as a best subject',
      },
    },
    effectNote:
      'Shares of pupils whose best subject, relative to their own average, was science. The cross-country correlation between equality and women’s relative propensity to graduate in STEM was −0.47 across 50 countries.',
    etiology: {
      biology: 'minor',
      culture: 'partial',
      structure: 'partial',
      rationale: {
        biology:
          'Girls outread boys in every country tested, which tilts relative strengths; whether that advantage is biological is not established.',
        culture:
          'Beliefs that mathematics is for boys are, surprisingly, stronger in wealthier and more egalitarian countries.',
        structure:
          'Stoet and Geary propose that where life does not depend on a well-paid technical job, students are freer to follow their strongest subject.',
      },
      sources: {
        biology: [{ label: 'Stoet & Geary, 2013', doi: '10.1371/journal.pone.0057988' }],
        culture: [{ label: 'Breda et al., 2020', doi: '10.1073/pnas.2008704117' }],
      },
    },
    citation: {
      authors: 'Stoet G, Geary DC',
      year: 2018,
      title:
        'The gender-equality paradox in science, technology, engineering, and mathematics education',
      journal: 'Psychological Science, 29(4), 581–593',
      doi: '10.1177/0956797617741719',
      design: 'Cross-national survey',
      sampleSize: 472_242,
      sampleLabel: 'Fifteen-year-olds who sat the PISA 2015 assessment',
      countries: '67 countries and regions',
    },
    weird: false,
    caveat:
      'The paper was formally corrected in 2019: its graduation measure is a ratio of propensities, not the share of women among graduates. With the plain share of women among STEM graduates, critics found little or no association; the original authors dispute this (Stoet & Geary, 2020).',
    competing: [
      {
        lens: 'Economic freedom and relative strengths',
        claim:
          'Where living standards are high, students can afford to follow their best subject, and reading is more often a girl’s best subject. Less economic pressure, more sorting.',
        source: 'Stoet & Geary, 2018, Psychological Science',
        doi: '10.1177/0956797617741719',
      },
      {
        lens: 'A measurement artefact',
        claim:
          'Using the simple share of women among STEM graduates and a different equality index, the correlation vanishes (−0.08 across 77 countries). The paradox depends on how both sides are measured.',
        source:
          'Richardson, Reiches, Bruch, Boulicault, Noll & Shattuck-Heidorn, 2020, Psychological Science',
        doi: '10.1177/0956797619872762',
      },
      {
        lens: 'Stereotypes that grow with wealth',
        claim:
          'Across 64 countries, the stereotype that maths is not for girls is stronger in more developed, more egalitarian societies, and statistically accounts for the paradox.',
        source: 'Breda, Jouini, Napp & Thebault, 2020, PNAS',
        doi: '10.1073/pnas.2008704117',
      },
      {
        lens: 'Preferences diverge when resources allow',
        claim:
          'In representative samples of about 80,000 people in 76 countries, gender differences in six economic preferences were larger in richer countries (correlation of 0.67 with income per head).',
        source: 'Falk & Hermle, 2018, Science',
        doi: '10.1126/science.aas9899',
      },
    ],
  },
  {
    id: 'competition-lab',
    chapter: 'society',
    topic: 'Choosing to compete',
    headline: 'Given the choice, twice as many men as women opt for winner-takes-all pay.',
    context:
      'Students added up numbers for money. Women and men performed equally well. Then each chose how to be paid for the next round: per answer, or by a tournament in which only the best of four earns anything. 73% of the men and 35% of the women chose the tournament. Men’s greater confidence explained part of the gap, and many strong women lost money by staying out.',
    effect: {
      kind: 'rate',
      women: 0.35,
      men: 0.73,
      event: 'choose the tournament',
      axis: {
        label: 'Willingness to enter a competition',
        low: 'prefers pay per answer',
        high: 'enters the tournament',
        comparative: 'is the likelier to enter',
      },
    },
    effectNote: 'Shares choosing tournament pay as reported (Fisher’s exact p = 0.002).',
    etiology: {
      biology: 'minor',
      culture: 'major',
      structure: 'minor',
      rationale: {
        biology:
          'Testosterone is linked to dominance and status-seeking in men, but one study found no robust link with choosing competitive pay.',
        culture:
          'The pattern reverses in a matrilineal society, and girls from single-sex schools compete as often as boys, pointing to a large learned component.',
        structure:
          'Competing in two-person teams cut the gender gap in entry by two-thirds: the design of the contest matters, not just the contestants.',
      },
      sources: {
        biology: [
          { label: 'Mazur & Booth, 1998', doi: '10.1017/S0140525X98001228' },
          { label: 'Apicella et al., 2011', doi: '10.1037/a0021979' },
        ],
        culture: [{ label: 'Booth & Nolen, 2012', doi: '10.1016/j.jebo.2011.07.018' }],
        structure: [{ label: 'Healy & Pate, 2011', doi: '10.1111/j.1468-0297.2010.02409.x' }],
      },
    },
    citation: {
      authors: 'Niederle M, Vesterlund L',
      year: 2007,
      title: 'Do women shy away from competition? Do men compete too much?',
      journal: 'The Quarterly Journal of Economics, 122(3), 1067–1101',
      doi: '10.1162/qjec.122.3.1067',
      design: 'Laboratory experiment',
      sampleSize: 80,
      sampleLabel: '40 women and 40 men at a university laboratory',
      countries: 'United States',
    },
    weird: true,
    caveat:
      'Eighty American students in one laboratory. The next study asks the same question in two very different societies and gets two different answers.',
  },
  {
    id: 'competition-matrilineal',
    chapter: 'society',
    topic: 'Competition where women inherit',
    headline: 'In a society where women hold the property, women compete more than men.',
    translation:
      'Among the Khasi, 54 women in every 100 chose to compete for their pay. Among Khasi men, 39 in every 100 did.',
    context:
      'The same game, tossing a ball into a bucket for piecework or tournament pay, was played in two villages. Among the Maasai of Tanzania, a patriarchal society, 50% of men and 26% of women chose to compete. Among the Khasi of north-east India, where inheritance passes through the youngest daughter, 54% of women and 39% of men did.',
    effect: {
      kind: 'rate',
      women: 0.54,
      men: 0.39,
      event: 'choose to compete',
      axis: {
        label: 'Willingness to compete among the Khasi',
        low: 'prefers piecework',
        high: 'enters the tournament',
        comparative: 'is the likelier to compete',
      },
    },
    effectNote:
      'Shares choosing the competitive payment among the Khasi. The Maasai figures, 50% of men and 26% of women, mirror the pattern found in Western laboratories.',
    etiology: {
      biology: 'minor',
      culture: 'major',
      structure: 'minor',
      rationale: {
        biology: 'If biology fixed the direction, it could not flip between two villages.',
        culture:
          'Khasi women inherit and control property; Maasai women do not. One interpretation is that this upbringing shapes willingness to compete.',
        structure:
          'One untested possibility is that controlling property makes a risky contest easier to enter.',
      },
    },
    citation: {
      authors: 'Gneezy U, Leonard KL, List JA',
      year: 2009,
      title:
        'Gender differences in competition: evidence from a matrilineal and a patriarchal society',
      journal: 'Econometrica, 77(5), 1637–1664',
      doi: '10.3982/ECTA6690',
      design: 'Field experiment',
      sampleSize: 154,
      sampleLabel:
        '80 Khasi villagers (52 women, 28 men) and 74 Maasai villagers (34 women, 40 men)',
      countries: 'India and Tanzania',
    },
    weird: false,
    caveat:
      'Two villages and 154 people. It shows the direction can reverse, not how often it does.',
  },
];
