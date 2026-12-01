import type { Study } from '@/types/atlas';

export const performanceStudies: Study[] = [
  {
    id: 'grip-strength',
    chapter: 'physiology',
    topic: 'Grip strength',
    headline: 'Grip strength is the widest gap in this atlas, and the two hills still touch.',
    context:
      'Across twelve British cohorts, 20-year-old men averaged 41.5 kg of grip force and women 28.4 kg. By the adult peak near age 32 the gap is wider, 51.9 kg against 31.4 kg. Men also vary more: their spread is about 40% larger.',
    effect: {
      kind: 'distribution',
      d: -2.08,
      basis: 'derived',
      sdRatio: 1.43,
      units: {
        symbol: 'kg',
        digits: 0,
        women: { mean: 28.4, sd: 5.1 },
        men: { mean: 41.5, sd: 7.3 },
      },
      axis: {
        label: 'Grip strength',
        low: 'weaker grip',
        high: 'stronger grip',
        comparative: 'has the stronger grip',
      },
    },
    effectNote:
      'Computed from the normative values at age 20, 41.5 kg (SD 7.3) for men and 28.4 kg (SD 5.1) for women, using the unweighted pooled SD. At the age-32 peak the same calculation gives about 2.5.',
    etiology: {
      biology: 'major',
      culture: 'minor',
      structure: 'minor',
      rationale: {
        biology:
          'The gap opens at puberty as testosterone drives muscle growth; grip tracks lean body mass, though a gap remains after allowing for it.',
        culture:
          'Training moves individuals a long way. In Leyk et al. (2007), elite female athletes averaged 444 N against 329 N for untrained women, still below the male average of 541 N.',
        structure:
          'Protective gear is mostly designed for men: in one study most women construction workers reported ill-fitting gloves and other equipment.',
      },
      sources: {
        biology: [
          { label: 'Handelsman, Hirschberg & Bermon, 2018', doi: '10.1210/er.2018-00020' },
          { label: 'Leyk et al., 2007', doi: '10.1007/s00421-006-0351-1' },
        ],
        culture: [{ label: 'Leyk et al., 2007', doi: '10.1007/s00421-006-0351-1' }],
        structure: [{ label: 'Onyebeke et al., 2016', doi: '10.1002/ajim.22624' }],
      },
    },
    citation: {
      authors: 'Dodds RM, Syddall HE, Cooper R, Benzeval M, et al.',
      year: 2014,
      title: 'Grip strength across the life course: normative data from twelve British studies',
      journal: 'PLOS ONE, 9(12), e113637',
      doi: '10.1371/journal.pone.0113637',
      design: 'Cohort study',
      sampleSize: 49_964,
      sampleLabel: '49,964 participants aged 4 to 90 in twelve general-population studies',
      countries: 'Great Britain',
    },
    weird: true,
    caveat:
      'Small is not zero: about 4% of men have a weaker grip than the average woman of their age, and trained women out-grip many untrained men.',
  },
  {
    id: 'ultra-endurance-fatigue',
    chapter: 'physiology',
    topic: 'Fatigue after an ultra-marathon',
    headline: "After 110 km of mountain running, women's legs had lost less strength.",
    translation:
      'Men finished the race with 38% less force in their thigh muscles than they started with. Women had lost 29%.',
    context:
      'Ten women and ten men, matched by how close they finished to the winning time, were tested before and after an ultra-trail. The thigh muscles tired less in women, and their calf muscles showed less fatigue at the level of the muscle itself.',
    effect: {
      kind: 'gap',
      women: 29,
      men: 38,
      measure: 'Thigh strength lost over 110 km',
      unit: '% of force lost',
    },
    effectNote:
      'Loss of maximal voluntary knee-extensor force, reported as −38% in men and −29% in women (P = 0.006).',
    etiology: {
      biology: 'major',
      culture: 'minor',
      structure: 'partial',
      rationale: {
        biology:
          'On average, a larger share of women’s muscle is made of slow, fatigue-resistant fibres, and women draw more on fat for fuel, which favours long steady efforts.',
        culture:
          'In marathons, men slow down more than women in the second half (15.6% against 11.7%), whether from physiology, decision-making or both.',
        structure:
          'Women remain a minority of ultra-trail starters; one possibility is that those who enter are an unusually well-prepared group.',
      },
      sources: {
        biology: [{ label: 'Hunter, 2014', doi: '10.1111/apha.12234' }],
        culture: [{ label: 'Deaner et al., 2015', doi: '10.1249/MSS.0000000000000432' }],
      },
    },
    citation: {
      authors: 'Temesi J, Arnal PJ, Rupp T, Féasson L, et al.',
      year: 2015,
      title: 'Are females more resistant to extreme neuromuscular fatigue?',
      journal: 'Medicine & Science in Sports & Exercise, 47(7), 1372–1382',
      doi: '10.1249/MSS.0000000000000540',
      design: 'Field experiment',
      sampleSize: 20,
      sampleLabel: '10 women and 10 men matched by relative finishing time',
      countries: 'France',
    },
    weird: true,
    caveat:
      'Twenty runners matched on relative finishing time. Tiring less is not the same as running faster.',
  },
];
