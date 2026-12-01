import type { Study } from '@/types/atlas';

export const workStudies: Study[] = [
  {
    id: 'child-penalty',
    chapter: 'society',
    topic: 'The parenthood penalty',
    headline:
      "A first child cuts a mother's earnings by a fifth, for good. A father's do not move.",
    translation:
      'Ten years after their first child, mothers earn about 19% less than they were on course to earn. Fathers earn exactly what they were on course to earn.',
    context:
      'Danish tax records follow every parent for years on either side of a first birth. Women’s and men’s earnings track each other until the child arrives, then part and never rejoin. Fewer hours, lower hourly pay and leaving work altogether contribute about equally. By 2013 children accounted for roughly 80% of the remaining earnings gap between Danish men and women, up from about 40% in 1980.',
    effect: {
      kind: 'gap',
      women: 81,
      men: 100,
      measure: 'Earnings ten years after a first child',
      unit: '% of the expected path',
    },
    effectNote:
      'The long-run child penalty was 19.4% at year ten, so mothers are shown at 81 against an index of 100 for the earnings path without a child. Fathers were essentially unaffected.',
    etiology: {
      biology: 'minor',
      culture: 'partial',
      structure: 'partial',
      rationale: {
        biology:
          'Pregnancy, birth and breastfeeding explain months, not a gap that is intact a decade later. Adoptive mothers show similar penalties (Kleven, Landais & Søgaard, 2021).',
        culture:
          'The penalty is passed down: women whose mothers worked less than their fathers face larger penalties themselves.',
        structure:
          'Its size differs sharply between otherwise similar countries, which the authors link to family policy and gender norms.',
      },
      sources: {
        biology: [{ label: 'Kleven, Landais & Søgaard, 2021', doi: '10.1257/aeri.20200260' }],
        structure: [{ label: 'Kleven et al., 2019', doi: '10.1257/pandp.20191078' }],
      },
    },
    citation: {
      authors: 'Kleven H, Landais C, Søgaard JE',
      year: 2019,
      title: 'Children and gender inequality: evidence from Denmark',
      journal: 'American Economic Journal: Applied Economics, 11(4), 181–209',
      doi: '10.1257/app.20180010',
      design: 'Administrative data',
      sampleSize: null,
      sampleLabel: 'Full-population tax records, about 470,000 first births between 1985 and 2003',
      countries: 'Denmark',
    },
    weird: true,
    caveat: 'This is an average across all mothers, in a country with extensive public childcare.',
  },
  {
    id: 'greedy-work',
    chapter: 'society',
    topic: 'Careers that demand everything',
    headline: 'Among MBA graduates the pay gap opens after graduation, and mostly after children.',
    translation:
      'At graduation the women earned $115,000 a year and the men $130,000. Nine years later it was $250,000 and $400,000.',
    context:
      'Graduates of one elite business school start almost level. A decade on, three things account for most of the gap: slightly different training before graduation, more career interruptions and shorter working weeks, and the presence of children is the main driver of the last two. Goldin later showed that much of the remaining gap comes from jobs that disproportionately reward long, particular hours, and called this greedy work.',
    effect: {
      kind: 'gap',
      women: 250,
      men: 400,
      measure: 'Average earnings nine years after an MBA',
      unit: 'thousand US dollars a year',
    },
    effectNote:
      'Mean annual earnings in 2006 dollars. In log terms the male advantage was 30 points at five years and almost 60 points at ten to sixteen years.',
    etiology: {
      biology: 'none',
      culture: 'partial',
      structure: 'major',
      rationale: {
        biology:
          'Nothing here points to ability: women and men started on nearly identical pay, and the gap grew with career breaks and shorter hours after children.',
        culture:
          'Norms against wives out-earning husbands are strong: where a wife would likely out-earn her husband, she is less likely to work and earns below her potential.',
        structure:
          'Some professions pay disproportionately more for the sixtieth hour than for the fortieth. Where colleagues can cover for each other, as in pharmacy, the gap almost disappears.',
      },
      sources: {
        culture: [{ label: 'Bertrand, Kamenica & Pan, 2015', doi: '10.1093/qje/qjv001' }],
        structure: [
          { label: 'Goldin, 2014', doi: '10.1257/aer.104.4.1091' },
          { label: 'Goldin & Katz, 2016', doi: '10.1086/685505' },
        ],
      },
    },
    citation: {
      authors: 'Bertrand M, Goldin C, Katz LF',
      year: 2010,
      title:
        'Dynamics of the gender gap for young professionals in the financial and corporate sectors',
      journal: 'American Economic Journal: Applied Economics, 2(3), 228–255',
      doi: '10.1257/app.2.3.228',
      design: 'Cohort study',
      sampleSize: 2_485,
      sampleLabel: '1,856 men and 629 women who graduated from Chicago Booth between 1990 and 2006',
      countries: 'United States',
    },
    weird: true,
    caveat:
      'One elite school and one very highly paid profession, with a 31% survey response rate. The mechanism generalises better than the dollar figures.',
    competing: [
      {
        lens: 'Why hours matter more than discrimination',
        claim:
          'Most of the remaining gap arises inside occupations, not between them, in jobs that reward long and particular hours disproportionately. Among pharmacists, who can substitute for one another, the hours-adjusted ratio of women’s to men’s earnings is 0.93 to 0.95.',
        source: 'Goldin, 2014, American Economic Review',
        doi: '10.1257/aer.104.4.1091',
      },
    ],
  },
  {
    id: 'unpaid-work',
    chapter: 'society',
    topic: 'Unpaid work at home',
    headline: 'Women do about two and a half more hours of unpaid work than men, every day.',
    translation:
      'Across 29 countries, women spend about 4.7 hours a day cooking, cleaning and caring without pay. Men spend about 2.2.',
    context:
      'Time-use diaries record what people actually do with each hour. The gap is a little over one hour in the Nordic countries and between 4.3 and 5 hours in Turkey, Mexico and India. Diaries count tasks, not the planning behind them: remembering, anticipating and checking are harder to log, and fall mostly to women as well.',
    effect: {
      kind: 'gap',
      women: 4.7,
      men: 2.2,
      measure: 'Unpaid work',
      unit: 'hours a day',
    },
    effectNote:
      'Unweighted averages for people aged 15 to 64. The paper states women devote 4.7 hours, 2.5 more than men; the average gap is given as 2 hours 28 minutes.',
    etiology: {
      biology: 'none',
      culture: 'major',
      structure: 'partial',
      rationale: {
        biology: 'Not examined by this research beyond pregnancy and breastfeeding.',
        culture:
          'The gap runs from about one hour to five depending on the country, variation the author links mostly to demographics and public policy.',
        structure:
          'Women did less housework as their pay rose toward their husband’s, but when they out-earned him, housework shifted back toward them.',
      },
      sources: {
        structure: [{ label: 'Bittman et al., 2003', doi: '10.1086/378341' }],
      },
    },
    citation: {
      authors: 'Miranda V',
      year: 2011,
      title: 'Cooking, caring and volunteering: unpaid work around the world',
      journal: 'OECD Social, Employment and Migration Working Papers, No. 116',
      doi: '10.1787/5kghrjm8s142-en',
      design: 'Time-use surveys',
      publication: 'working paper',
      sampleSize: null,
      sampleLabel: 'National time-use surveys conducted between 1998 and 2009',
      countries: '26 OECD countries plus China, India and South Africa',
    },
    weird: false,
    caveat:
      'Men do more paid work in nearly every country surveyed, so total working time is closer than this gap suggests. The split, not the total, is what differs.',
    competing: [
      {
        lens: 'The part diaries miss',
        claim:
          'Household work has a cognitive layer: anticipating needs, identifying options, deciding and monitoring. In interviews with 35 couples, women did more of it overall, especially anticipating and monitoring, while decisions were shared about equally.',
        source: 'Daminger, 2019, American Sociological Review',
        doi: '10.1177/0003122419859007',
      },
    ],
  },
];
