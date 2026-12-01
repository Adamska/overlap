import type { Study } from '@/types/atlas';

export const medicineStudies: Study[] = [
  {
    id: 'heart-attack-symptoms',
    chapter: 'physiology',
    topic: 'Heart attacks without chest pain',
    headline: 'A heart attack arrives without chest pain more often in women.',
    context:
      'In a US registry of 1.1 million heart-attack patients, the textbook symptom was missing in two of every five women. In-hospital mortality was 14.6% for women and 10.3% for men, and the difference in both symptoms and survival was largest in younger patients and faded with age.',
    effect: {
      kind: 'rate',
      women: 0.42,
      men: 0.307,
      event: 'arrive at hospital with no chest pain',
      axis: {
        label: 'Tendency to present without chest pain',
        low: 'classic chest pain',
        high: 'no chest pain',
        comparative: 'is the likelier to have no chest pain',
      },
    },
    effectNote:
      'Rates are reported directly: 42.0% of women and 30.7% of men presented without chest pain.',
    etiology: {
      biology: 'partial',
      culture: 'minor',
      structure: 'partial',
      rationale: {
        biology:
          'Women’s heart attacks more often involve plaque erosion or arteries without a major blockage, and more often bring back pain, nausea or breathlessness.',
        culture:
          'In interviews, young women who had a heart attack often put their symptoms down to other causes and delayed seeking care.',
        structure:
          'Women remain under-represented in heart-attack trials, about one woman for every three men, and under-recognition leads to less aggressive treatment.',
      },
      sources: {
        biology: [
          { label: 'Mehta et al., 2016', doi: '10.1161/CIR.0000000000000351' },
          { label: 'van Oosterhout et al., 2020', doi: '10.1161/JAHA.119.014733' },
        ],
        culture: [{ label: 'Lichtman et al., 2015', doi: '10.1161/CIRCOUTCOMES.114.001612' }],
        structure: [
          { label: 'Jin et al., 2020', doi: '10.1161/CIRCULATIONAHA.119.043594' },
          { label: 'Maas & Appelman, 2010', doi: '10.1007/s12471-010-0841-y' },
        ],
      },
    },
    citation: {
      authors: 'Canto JG, Rogers WJ, Goldberg RJ, Peterson ED, et al.',
      year: 2012,
      title:
        'Association of age and sex with myocardial infarction symptom presentation and in-hospital mortality',
      journal: 'JAMA, 307(8), 813–822',
      doi: '10.1001/jama.2012.199',
      design: 'Registry study',
      sampleSize: 1_143_513,
      sampleLabel:
        '481,581 women and 661,932 men in the National Registry of Myocardial Infarction, 1994–2006',
      countries: 'United States',
    },
    weird: true,
    caveat:
      'Most women, 58%, did have chest pain. The finding describes a shift in likelihood, not a separate female heart attack.',
  },
  {
    id: 'zolpidem-clearance',
    chapter: 'physiology',
    topic: 'A sleeping pill, the morning after',
    headline: 'The same sleeping pill lingers longer in women.',
    context:
      'In pharmacokinetic trials of about 250 women and 250 men, a standard 10 mg dose of zolpidem left roughly 15% of women but only 3% of men above the blood level linked to impaired driving eight hours later. In 2013 the US Food and Drug Administration halved the recommended dose for women, from 10 mg to 5 mg.',
    effect: {
      kind: 'rate',
      women: 0.15,
      men: 0.03,
      event: 'still carry enough of the drug eight hours later to impair driving',
      axis: {
        label: 'Zolpidem left in the blood after eight hours',
        low: 'cleared',
        high: 'still impairing',
        comparative: 'has more of the drug left',
      },
    },
    effectNote:
      'Shares above 50 ng/mL eight hours after 10 mg immediate-release zolpidem, as stated in the FDA Drug Safety Communication of 10 January 2013 that the article summarises.',
    etiology: {
      biology: 'major',
      culture: 'none',
      structure: 'minor',
      rationale: {
        biology:
          'Women clear zolpidem more slowly: in a crossover study of a low-dose form taken under the tongue, the same dose gave women 40 to 50% higher blood exposure.',
        culture: 'Not examined by the research behind this finding.',
        structure:
          'The FDA halved the dose for women in 2013. No other regulator followed, and some pharmacologists argue the evidence for that cut is weak.',
      },
      sources: {
        biology: [{ label: 'Greenblatt et al., 2014', doi: '10.1002/jcph.220' }],
        structure: [{ label: 'Greenblatt et al., 2019', doi: '10.1097/JCP.0000000000001026' }],
      },
    },
    citation: {
      authors: 'Farkas RH, Unger EF, Temple R',
      year: 2013,
      title: 'Zolpidem and driving impairment: identifying persons at risk',
      journal: 'New England Journal of Medicine, 369(8), 689–691',
      doi: '10.1056/NEJMp1307972',
      design: 'Regulatory analysis',
      publication: 'commentary',
      sampleSize: 500,
      sampleLabel: 'About 250 women and 250 men in pharmacokinetic trials reviewed by the FDA',
      countries: 'United States',
    },
    weird: true,
    caveat:
      'Most women, about 85%, were below the threshold too. The gap narrows for the extended-release form, where 33% of women and 25% of men exceeded it.',
  },
  {
    id: 'autoimmune-prevalence',
    chapter: 'physiology',
    topic: 'Autoimmune disease',
    headline: 'Nearly four in five people with an autoimmune disease are women.',
    context:
      'Pooling prevalence studies of 24 autoimmune diseases, the authors estimated that 8.5 million Americans were affected in 1996, about one person in 31: 6.7 million women and 1.8 million men. The skew varies widely from one disease to the next.',
    effect: {
      kind: 'rate',
      women: 0.05,
      men: 0.014,
      event: 'live with one of 24 autoimmune diseases',
      axis: {
        label: 'Liability to autoimmune disease',
        low: 'unaffected',
        high: 'affected',
        comparative: 'is the likelier to be affected',
      },
    },
    effectNote:
      'Rates divide the estimated cases, 6,722,573 women and 1,789,273 men, by the 1996 US female and male populations of roughly 135 and 130 million.',
    etiology: {
      biology: 'major',
      culture: 'none',
      structure: 'minor',
      rationale: {
        biology:
          'Females mount stronger immune responses, which helps against infection but raises the risk of autoimmunity; genes on the X chromosome and sex hormones both contribute.',
        culture: 'Not examined by the research behind this finding.',
        structure: 'Prevalence estimates may also depend on who gets diagnosed.',
      },
      sources: {
        biology: [
          { label: 'Libert, Dejager & Pinheiro, 2010', doi: '10.1038/nri2815' },
          { label: 'Klein & Flanagan, 2016', doi: '10.1038/nri.2016.90' },
        ],
      },
    },
    citation: {
      authors: 'Jacobson DL, Gange SJ, Rose NR, Graham NMH',
      year: 1997,
      title:
        'Epidemiology and estimated population burden of selected autoimmune diseases in the United States',
      journal: 'Clinical Immunology and Immunopathology, 84(3), 223–243',
      doi: '10.1006/clin.1997.4412',
      design: 'Systematic review',
      sampleSize: null,
      sampleLabel: 'Prevalence studies of 24 diseases applied to US census counts',
      countries: 'United States, with source studies from Europe',
    },
    weird: true,
    caveat:
      'These are estimates built from studies published since 1965, and they cover 24 diseases only. Even among women, 19 in 20 are unaffected.',
  },
];
