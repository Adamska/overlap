import type { Study } from '@/types/atlas';

export const clockStudies: Study[] = [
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
      units: {
        symbol: 'h',
        digits: 2,
        women: { mean: 24.09, sd: 0.2 },
        men: { mean: 24.19, sd: 0.19 },
      },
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
          'Habits do not set the clock’s speed, but evening electric light shifts its timing later.',
        structure:
          'Fixed work and school start times create sleep debt for late body clocks, called social jetlag, which falls more on people with longer internal days.',
      },
      sources: {
        culture: [{ label: 'Wright et al., 2013', doi: '10.1016/j.cub.2013.06.039' }],
        structure: [{ label: 'Wittmann et al., 2006', doi: '10.1080/07420520500545979' }],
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
          'Young women doing office work have lower metabolic rates than the standard model assumes; it may overestimate their heat production by up to 35%.',
        culture:
          'One proposed factor is clothing: typical office wear for women and men may differ in insulation.',
        structure:
          'The comfort model behind building standards dates from the 1960s, and its standard metabolic rate is based on an average man.',
      },
      sources: {
        biology: [{ label: 'Kingma & van Marken Lichtenbelt, 2015', doi: '10.1038/nclimate2741' }],
        structure: [
          { label: 'Kingma & van Marken Lichtenbelt, 2015', doi: '10.1038/nclimate2741' },
        ],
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
      'The two groups overlap by nearly 90%. Women on average have the greater need for individual temperature control, which can satisfy more people than any single setpoint.',
  },
];
