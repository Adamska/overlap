import type { Study } from '@/types/atlas';

export const mortalityStudies: Study[] = [
  {
    id: 'overwork-deaths',
    chapter: 'society',
    topic: 'Dying from long hours',
    headline: 'Nearly three in four deaths linked to overwork are men.',
    translation:
      'Of every 100 people who died of heart disease or stroke because they worked 55 hours a week or more, 72 were men and 28 were women.',
    context:
      'The World Health Organization and the International Labour Organization estimated that long working hours caused 745,194 deaths from heart disease and stroke in 2016, and that 8.9% of the world’s population worked such hours. It is the largest occupational risk factor they have measured.',
    effect: {
      kind: 'gap',
      women: 28,
      men: 72,
      measure: 'Deaths attributed to long working hours',
      unit: '% of deaths',
      composition: true,
    },
    effectNote:
      'Share computed from the published tables: 538,852 of the 745,194 attributable deaths were among men.',
    etiology: {
      biology: 'minor',
      culture: 'partial',
      structure: 'major',
      rationale: {
        biology:
          'Men develop cardiovascular disease seven to ten years earlier than women on average.',
        culture:
          'Men who seek flexible work are judged less masculine, so many are reluctant to ask.',
        structure:
          'The exposure counts hours in paid employment only; unpaid housework and care, done mostly by women, are left out.',
      },
      sources: {
        biology: [{ label: 'Maas & Appelman, 2010', doi: '10.1007/s12471-010-0841-y' }],
        culture: [{ label: 'Vandello et al., 2013', doi: '10.1111/josi.12016' }],
      },
    },
    citation: {
      authors: 'Pega F, Náfrádi B, Momen NC, Ujita Y, et al.',
      year: 2021,
      title:
        'Global, regional, and national burdens of ischemic heart disease and stroke attributable to exposure to long working hours for 194 countries, 2000–2016',
      journal: 'Environment International, 154, 106595',
      doi: '10.1016/j.envint.2021.106595',
      design: 'Systematic review',
      sampleSize: null,
      sampleLabel: 'Exposure estimated for 194 countries and deaths for 183, from national surveys',
      countries: 'Worldwide',
    },
    weird: false,
    caveat: 'These are modelled estimates, not counted deaths.',
  },
  {
    id: 'longevity',
    chapter: 'society',
    topic: 'Who survives a catastrophe',
    headline: 'Women outlive men, even when everything collapses.',
    translation:
      'During the Irish famine, life expectancy fell to 22.4 years for women and 18.7 years for men.',
    context:
      'Seven populations hit by famine, epidemic or slavery, from Sweden in 1773 to Ukraine in 1933, show the same pattern: women lived longer in almost every case, by between half a year and nearly four years. Most of the advantage came from baby girls surviving better than baby boys.',
    effect: {
      kind: 'gap',
      women: 22.4,
      men: 18.7,
      measure: 'Life expectancy during the Irish famine, 1845–1849',
      unit: 'years',
    },
    effectNote:
      'Life expectancy at birth during the crisis. The female advantage across the seven populations ranged from 0.55 years (freed slaves in Liberia) to 3.70 years (Ireland).',
    etiology: {
      biology: 'major',
      culture: 'minor',
      structure: 'minor',
      rationale: {
        biology:
          'Newborn girls survived better than newborn boys under the same conditions, at an age when social differences are minimal or favour boys.',
        culture:
          'In ordinary times, smoking- and alcohol-related deaths explain over half of Europe’s excess male mortality. Among Bavarian monks and nuns, who live alike, women’s advantage is no more than about a year.',
        structure:
          'Men also consult doctors about a third less often than women, which may add avoidable deaths.',
      },
      sources: {
        culture: [
          { label: 'McCartney et al., 2011', doi: '10.1136/tc.2010.037929' },
          { label: 'Luy, 2003', doi: '10.1111/j.1728-4457.2003.00647.x' },
        ],
        structure: [{ label: 'Wang et al., 2013', doi: '10.1136/bmjopen-2013-003320' }],
      },
    },
    citation: {
      authors:
        'Zarulli V, Barthold Jones JA, Oksuzyan A, Lindahl-Jacobsen R, Christensen K, Vaupel JW',
      year: 2018,
      title: 'Women live longer than men even during severe famines and epidemics',
      journal: 'Proceedings of the National Academy of Sciences, 115(4), E832–E840',
      doi: '10.1073/pnas.1701535115',
      design: 'Historical demography',
      sampleSize: null,
      sampleLabel: 'Seven historical populations living through famine, epidemic or slavery',
      countries: 'Liberia, Trinidad, Ukraine, Sweden, Iceland and Ireland',
    },
    weird: false,
    caveat:
      'In one of the two life tables for Trinidad’s plantation slaves, men lived slightly longer. Historical records of this kind carry wide uncertainty.',
    competing: [
      {
        lens: 'How much of today’s gap is biology',
        claim:
          'Catholic nuns and monks in Bavaria share diet, routine and risk. Among them the female survival advantage at young adult ages was no more than one year, while it widened considerably in the general population after the Second World War.',
        source: 'Luy, 2003, Population and Development Review',
        doi: '10.1111/j.1728-4457.2003.00647.x',
      },
    ],
  },
];
