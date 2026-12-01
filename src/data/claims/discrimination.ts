import type { Claim } from '@/types/claims';
import { source } from './source';

export const discriminationClaims: Claim[] = [
  {
    id: 'hiring-bias',
    theme: 'discrimination',
    heard: 'Hiring still discriminates against women.',
    verdict: 'contested',
    truth:
      'Across 85 field experiments with 361,645 applications, bias against women in male-dominated and mixed jobs disappeared from about 2009, while bias against men in female-dominated jobs held steady.',
    detail:
      'In one laboratory study, science faculty rated a male applicant more competent and offered him about $3,700 more; in another (Williams & Ceci, 2015, PNAS), faculty preferred women two to one for tenure-track posts.',
    strength: 'strong',
    source: source(
      'Schaerer M, du Plessis C, Nguyen MHB, van Aert RCM, et al.',
      2023,
      'Organizational Behavior and Human Decision Processes, 179, 104280',
      '10.1016/j.obhdp.2023.104280',
      'Meta-analysis of field experiments',
      '85 studies, 1976 to 2020',
    ),
    counter: source(
      'Moss-Racusin CA, Dovidio JF, Brescoll VL, Graham MJ, Handelsman J',
      2012,
      'PNAS, 109(41), 16474–16479',
      '10.1073/pnas.1211286109',
      'Randomised experiment',
      '127 US science faculty',
    ),
    caveat: 'Callbacks are not job offers, and results vary enormously between studies and fields.',
  },
  {
    id: 'sentencing',
    theme: 'discrimination',
    heard: 'Courts treat men and women the same.',
    verdict: 'false',
    truth:
      'In US federal cases with comparable charges and records, men received sentences 63% longer than women.',
    detail: 'Women were twice as likely to avoid prison once convicted.',
    strength: 'strong',
    source: source(
      'Starr SB',
      2015,
      'American Law and Economics Review, 17(1), 127–159',
      '10.1093/aler/ahu010',
      'Administrative case data',
      'Federal cases traced from arrest to sentence, United States',
    ),
    caveat:
      'Observational data; federal courts only. The 63% figure was checked in the working-paper version.',
  },
  {
    id: 'grading-bias',
    theme: 'discrimination',
    heard: 'Teachers favour boys.',
    verdict: 'mostly-false',
    truth:
      'Girls earn better school marks in every subject (d = 0.23), and where teachers’ marks can be compared with anonymous exams, teachers mark boys down.',
    detail:
      'In French middle schools, teachers’ bias explained 6% of boys falling behind girls in maths.',
    strength: 'strong',
    source: source(
      'Voyer D, Voyer SD',
      2014,
      'Psychological Bulletin, 140(4), 1174–1204',
      '10.1037/a0036620',
      'Meta-analysis',
      '369 samples',
    ),
    counter: source(
      'Terrier C',
      2020,
      'Economics of Education Review, 77, 101981',
      '10.1016/j.econedurev.2020.101981',
      'Blind and non-blind marks',
      '4,490 pupils in 35 schools, France',
    ),
    caveat: 'Better marks also reflect real differences in effort and behaviour, not only bias.',
  },
  {
    id: 'stereotype-threat',
    theme: 'discrimination',
    heard: 'Stereotype threat explains why girls score lower in maths.',
    verdict: 'mostly-false',
    truth:
      'Studies of schoolgirls found a small average effect (d = −0.22) with signs of publication bias, and a preregistered test with 2,064 pupils found none.',
    detail:
      'Girls and boys score the same in school mathematics on average, so there is little gap to explain.',
    strength: 'strong',
    source: source(
      'Flore PC, Wicherts JM',
      2015,
      'Journal of School Psychology, 53(1), 25–44',
      '10.1016/j.jsp.2014.10.002',
      'Meta-analysis',
      '47 effect sizes in under-18s',
    ),
    counter: source(
      'Flore PC, Mulder J, Wicherts JM',
      2018,
      'Comprehensive Results in Social Psychology, 3(2), 140–174',
      '10.1080/23743603.2018.1559647',
      'Registered report',
      '2,064 pupils aged 13 to 14, Netherlands',
    ),
    caveat: 'The null result applies to Dutch pupils and maths tests; other settings may differ.',
  },
  {
    id: 'partner-violence',
    theme: 'discrimination',
    heard: 'Domestic violence is only men hurting women.',
    verdict: 'mostly-false',
    truth:
      'Women are about as likely as men to use physical aggression against a partner, but 62% of those injured are women.',
    detail: 'Intimate partners commit 38.6% of murders of women and 6.3% of murders of men.',
    strength: 'strong',
    source: source(
      'Archer J',
      2000,
      'Psychological Bulletin, 126(5), 651–680',
      '10.1037/0033-2909.126.5.651',
      'Meta-analysis',
      'Studies mostly of young US couples',
    ),
    counter: source(
      'Stöckl H, Devries K, Rotstein A, Abrahams N, et al.',
      2013,
      'The Lancet, 382(9895), 859–865',
      '10.1016/S0140-6736(13)61030-2',
      'Systematic review',
      '66 countries',
    ),
    caveat:
      'Counting acts misses fear, motive and coercive control. Both halves of this finding are true at once.',
  },
  {
    id: 'teaching-evaluations',
    theme: 'discrimination',
    heard: 'Students rate women teachers lower.',
    verdict: 'mostly-true',
    truth:
      'With students randomly assigned to teachers, male students rated women 0.21 standard deviations lower, and female students 0.08 lower, despite no difference in grades or study time.',
    detail:
      'The bias was strongest for junior women and in maths courses; female students rated senior women higher.',
    strength: 'moderate',
    source: source(
      'Mengel F, Sauermann J, Zölitz U',
      2019,
      'Journal of the European Economic Association, 17(2), 535–566',
      '10.1093/jeea/jvx057',
      'Quasi-random assignment',
      '19,952 evaluations, one Dutch university',
    ),
    caveat: 'One business and economics school.',
  },
  {
    id: 'blind-auditions',
    theme: 'discrimination',
    heard: 'Blind auditions got women into orchestras.',
    verdict: 'contested',
    truth:
      'The authors estimate that a screen raised a woman’s chance of advancing from some preliminary rounds by 50%, and explains about 30% of the rise in women hired.',
    detail:
      'They also report large standard errors and one effect in the opposite direction; later critiques were not peer-reviewed.',
    strength: 'limited',
    source: source(
      'Goldin C, Rouse C',
      2000,
      'American Economic Review, 90(4), 715–741',
      '10.1257/aer.90.4.715',
      'Audition records',
      'Major US symphony orchestras',
    ),
    caveat: 'Suggestive, not proven: the key estimates are imprecise.',
  },
];
