import type { Study } from '@/types/atlas';

export const performanceStudies: Study[] = [
  {
    id: 'circadian-period',
    chapter: 'physiology',
    topic: 'The length of the internal day',
    headline: "Women's body clocks run about six minutes faster.",
    context:
      'Kept away from daylight and clocks, each person reveals the natural length of their internal day. Women averaged 24 hours 5 minutes and men 24 hours 11 minutes, and 35% of women against 14% of men had a clock shorter than 24 hours. A faster clock asks for sleep earlier and wakes earlier.',
    effect: {
      kind: 'distribution',
      d: -0.51,
      basis: 'derived',
      units: { symbol: 'h', digits: 2, women: { mean: 24.09, sd: 0.2 }, men: { mean: 24.19, sd: 0.19 } },
      axis: {
        label: 'Intrinsic circadian period',
        low: 'shorter day, earlier riser',
        high: 'longer day, later riser',
        comparative: 'has the longer internal day',
      },
    },
    effectNote:
      'Computed from the reported means and standard deviations: 24.09 ± 0.20 h in women and 24.19 ± 0.19 h in men.',
    etiology: {
      biology: 'major',
      culture: 'none',
      structure: 'minor',
      rationale: {
        biology:
          'Measured under forced desynchrony, with no time cues for weeks, so habits and schedules cannot produce the result.',
        culture:
          'Culture does not set the clock, although it decides how late evenings run and therefore how much a six-minute mismatch costs.',
        structure:
          'Fixed work and school start times convert a small difference in clock speed into unequal sleep debt.',
      },
    },
    citation: {
      authors: 'Duffy JF, Cain SW, Chang A-M, Phillips AJK, et al.',
      year: 2011,
      title:
        'Sex difference in the near-24-hour intrinsic period of the human circadian timing system',
      journal: 'Proceedings of the National Academy of Sciences, 108(Suppl. 3), 15602–15608',
      doi: '10.1073/pnas.1010666108',
      design: 'Laboratory experiment',
      sampleSize: 157,
      sampleLabel: '52 women and 105 men aged 18 to 74, studied as inpatients',
      countries: 'United States',
    },
    weird: true,
    caveat:
      'Four in five people sit in the shared zone. Plenty of men are larks and plenty of women are owls.',
  },
  {
    id: 'thermal-comfort',
    chapter: 'physiology',
    topic: 'The office thermostat',
    headline: 'In the same room, women are more often uncomfortable with the temperature.',
    context:
      'Pooling laboratory and field studies, women were 1.74 times as likely as men to say a given indoor climate was unsatisfactory, especially when it was cool. Most studies found no difference in the temperature people call neutral; the difference lies in how much a deviation bothers them.',
    effect: {
      kind: 'distribution',
      d: 0.31,
      basis: 'derived',
      axis: {
        label: 'Dissatisfaction with indoor temperature',
        low: 'comfortable',
        high: 'uncomfortable',
        comparative: 'is the less comfortable',
      },
    },
    effectNote:
      'Converted from the pooled ratio of 1.74 (95% CI 1.61–1.89) with the logistic approximation d = ln(OR) × √3 / π.',
    etiology: {
      biology: 'major',
      culture: 'minor',
      structure: 'partial',
      rationale: {
        biology:
          'Women on average produce less metabolic heat at rest and have cooler hands and feet. The standard comfort model may overestimate their heat production by up to 35% (Kingma & van Marken Lichtenbelt, 2015).',
        culture:
          'Office dress codes differ: a suit and a summer dress are not the same insulation.',
        structure:
          'Building standards were calibrated in the 1960s on the metabolism of an average man, so the default setpoint suits one group better.',
      },
    },
    citation: {
      authors: 'Karjalainen S',
      year: 2012,
      title: 'Thermal comfort and gender: a literature review',
      journal: 'Indoor Air, 22(2), 96–109',
      doi: '10.1111/j.1600-0668.2011.00747.x',
      design: 'Meta-analysis',
      sampleSize: null,
      sampleLabel: 'Laboratory and field studies of indoor thermal comfort',
      countries: 'Europe, North America and East Asia',
    },
    weird: true,
    caveat:
      'The two groups overlap by nearly 90%. Individual temperature control helps more people than any single setpoint can.',
  },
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
      units: { symbol: 'kg', digits: 0, women: { mean: 28.4, sd: 5.1 }, men: { mean: 41.5, sd: 7.3 } },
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
      structure: 'none',
      rationale: {
        biology:
          'The gap opens at puberty with testosterone-driven gains in muscle mass, and it tracks forearm lean mass closely.',
        culture:
          'Training moves individuals a long way. In Leyk et al. (2007), elite female athletes averaged 444 N against 329 N for untrained women, still below the male average of 541 N.',
        structure:
          'Tools, handles and protective gloves are usually sized for the larger hand, which widens the practical gap at work.',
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
          'Pacing is partly learned. Women tend to run more even splits in long races, which spares the muscles late on.',
        structure:
          'Far fewer women enter ultra-trails, so those on the start line may be an unusually well-prepared group.',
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
      'Twenty runners in a single race. Men still finished faster on average: tiring less is not the same as running faster.',
  },
];
