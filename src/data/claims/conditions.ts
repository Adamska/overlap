import type { Claim } from '@/types/claims';
import { source } from './source';

export const conditionClaims: Claim[] = [
  {
    id: 'autism-ratio',
    theme: 'health',
    heard: 'Autism affects four boys for every girl.',
    verdict: 'mostly-true',
    truth: 'Pooling 54 studies of 13.8 million people, the ratio was 4.2 boys to 1 girl.',
    detail:
      'In studies that screened whole populations, and in the highest-quality studies, it was closer to 3 to 1, which points to girls being missed.',
    strength: 'strong',
    source: source(
      'Loomes R, Hull L, Mandy WPL',
      2017,
      'Journal of the American Academy of Child & Adolescent Psychiatry, 56(6), 466–474',
      '10.1016/j.jaac.2017.03.013',
      'Meta-analysis',
      '54 studies, 13.8 million people',
    ),
    caveat: 'The studies vary widely; the ratio depends on how cases are found.',
  },
  {
    id: 'adhd-ratio',
    theme: 'health',
    heard: 'ADHD is a boys’ condition.',
    verdict: 'mostly-false',
    truth:
      'In community samples, boys meet the criteria for ADHD about two to three times as often as girls.',
    detail:
      'A US community study of 9,380 people found 2.3 boys per girl, lower than ratios commonly cited from clinics, suggesting girls are under-diagnosed.',
    strength: 'strong',
    source: source(
      'Willcutt EG',
      2012,
      'Neurotherapeutics, 9(3), 490–499',
      '10.1007/s13311-012-0135-8',
      'Meta-analysis',
      '97 studies, 177,800 people',
    ),
    counter: source(
      'Ramtekkar UP, Reiersen AM, Todorov AA, Todd RD',
      2010,
      'Journal of the American Academy of Child & Adolescent Psychiatry, 49(3), 217–228',
      '10.1016/j.jaac.2009.11.011',
      'Community sample',
      '9,380 people aged 7 to 29, United States',
    ),
    caveat: 'Ratios change with who reports the symptoms and with the diagnostic rules used.',
  },
  {
    id: 'acl-injury',
    theme: 'health',
    heard: 'Women tear knee ligaments more often in sport.',
    verdict: 'mostly-true',
    truth:
      'In contact sports such as football and basketball, women tore the anterior cruciate ligament about three times as often per game or practice.',
    detail:
      'In gymnastics-type landing sports the ratio was 5.5; in collision and non-contact sports the difference was not significant.',
    strength: 'strong',
    source: source(
      'Montalvo AM, Schneider DK, Webster KE, Yut L, et al.',
      2019,
      'Journal of Athletic Training, 54(5), 472–482',
      '10.4085/1062-6050-407-16',
      'Meta-analysis',
      '36 studies',
    ),
    caveat: 'The size of the gap depends on the sport; there is no single ratio.',
  },
  {
    id: 'migraine',
    theme: 'health',
    heard: 'Migraine is a women’s disease.',
    verdict: 'mostly-true',
    truth:
      'Worldwide, 18.9% of women and 9.8% of men have migraine: about twice as common in women, and still one man in ten.',
    detail: 'It weighs most heavily on women aged 15 to 49.',
    strength: 'strong',
    source: source(
      'GBD 2016 Headache Collaborators',
      2018,
      'The Lancet Neurology, 17(11), 954–976',
      '10.1016/S1474-4422(18)30322-3',
      'Global modelling study',
      '195 countries',
    ),
    caveat: 'The authors note their estimates rest on limited data in many countries.',
  },
  {
    id: 'insomnia',
    theme: 'health',
    heard: 'Women sleep worse than men.',
    verdict: 'contested',
    truth: 'Women are 1.41 times as likely to report insomnia, more so with age.',
    detail:
      'Measured in the lab, though, women aged 37 to 92 had on average twice as much deep sleep as men, and men’s sleep deteriorated more with age.',
    strength: 'strong',
    source: source(
      'Zhang B, Wing YK',
      2006,
      'Sleep, 29(1), 85–93',
      '10.1093/sleep/29.1.85',
      'Meta-analysis',
      '29 studies, 1,265,015 people',
    ),
    counter: source(
      'Redline S, Kirchner HL, Quan SF, Gottlieb DJ, et al.',
      2004,
      'Archives of Internal Medicine, 164(4), 406–418',
      '10.1001/archinte.164.4.406',
      'Home sleep recordings',
      '2,685 adults aged 37 to 92, United States',
    ),
    caveat: 'Reported insomnia and recorded sleep measure different things; both are real.',
  },
  {
    id: 'father-depression',
    theme: 'health',
    heard: 'Only mothers get depressed around a birth.',
    verdict: 'false',
    truth:
      'About one father in ten (10.4%) is depressed between early pregnancy and the child’s first birthday, peaking at 25.6% three to six months after birth.',
    detail: 'Fathers’ depression is moderately linked to mothers’ (r = 0.31).',
    strength: 'strong',
    source: source(
      'Paulson JF, Bazemore SD',
      2010,
      'JAMA, 303(19), 1961–1969',
      '10.1001/jama.2010.605',
      'Meta-analysis',
      '43 studies, 28,004 people',
    ),
    caveat:
      'Most studies used screening questionnaires rather than clinical diagnosis, and the peak estimate is uncertain.',
  },
  {
    id: 'male-depression',
    theme: 'health',
    heard: 'Men rarely get depressed.',
    verdict: 'contested',
    truth:
      'When anger, substance use and risk-taking were counted alongside standard symptoms, 30.6% of men and 33.3% of women qualified as depressed, a non-significant difference.',
    detail: 'The usual twofold gap in diagnoses depends partly on which symptoms are counted.',
    strength: 'moderate',
    source: source(
      'Martin LA, Neighbors HW, Griffith DM',
      2013,
      'JAMA Psychiatry, 70(10), 1100–1106',
      '10.1001/jamapsychiatry.2013.1985',
      'National survey',
      'US adults, National Comorbidity Survey Replication',
    ),
    caveat:
      'The broader symptom scale is not a validated diagnosis; counting anger as depression partly builds in the result.',
  },
];
