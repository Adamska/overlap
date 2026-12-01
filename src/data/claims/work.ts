import type { Claim } from '@/types/claims';
import { source } from './source';

export const workClaims: Claim[] = [
  {
    id: 'same-work-pay',
    theme: 'work',
    heard: 'Women earn 20% less than men for the same work.',
    verdict: 'mostly-false',
    truth:
      'US women working full time earned 79% of men’s hourly pay in 2010; comparing like with like on education, experience, occupation and industry, they earned about 92%.',
    detail:
      'The raw gap is real. Most of it comes from differences in jobs, hours and careers, and the remaining 8% is unexplained rather than proven discrimination.',
    strength: 'strong',
    source: source(
      'Blau FD, Kahn LM',
      2017,
      'Journal of Economic Literature, 55(3), 789–865',
      '10.1257/jel.20160995',
      'Review and wage analysis',
      'US full-time workers aged 25 to 64',
    ),
    caveat:
      'Controlling for occupation also hides any discrimination that steers women into lower-paid jobs.',
  },
  {
    id: 'gap-myth',
    theme: 'work',
    heard: 'The gender pay gap is a myth.',
    verdict: 'false',
    truth:
      'Even where pay is set by a gender-blind algorithm, women Uber drivers earned about 7% less, fully explained by experience, where they drove and how fast.',
    detail:
      'In Denmark, a first child lowers mothers’ long-run earnings by about 20% and leaves fathers’ unchanged; children account for about 80% of the remaining gap.',
    strength: 'strong',
    source: source(
      'Cook C, Diamond R, Hall JV, List JA, Oyer P',
      2021,
      'Review of Economic Studies, 88(5), 2210–2238',
      '10.1093/restud/rdaa081',
      'Administrative data',
      'More than a million US rideshare drivers',
    ),
    counter: source(
      'Kleven H, Landais C, Søgaard JE',
      2019,
      'American Economic Journal: Applied Economics, 11(4), 181–209',
      '10.1257/app.20180010',
      'Administrative data',
      'Full Danish population, 1980 to 2013',
    ),
    caveat:
      'The gap is real; what is mostly not real is a single employer paying a woman less for the same hour of the same job.',
  },
  {
    id: 'negotiation',
    theme: 'work',
    heard: 'Women don’t negotiate.',
    verdict: 'mostly-false',
    truth:
      'Women are slightly less likely than men to start a negotiation (g = 0.20), and the gap has shrunk over four decades.',
    detail:
      'The gap narrows further when it is clear that negotiating is expected, and in some settings women obtain better outcomes than men.',
    strength: 'strong',
    source: source(
      'Kugler KG, Reif JAM, Kaschner T, Brodbeck FC',
      2018,
      'Psychological Bulletin, 144(2), 198–222',
      '10.1037/bul0000135',
      'Meta-analysis',
      '55 effect sizes, 17,504 people',
    ),
    counter: source(
      'Mazei J, Hüffmeier J, Freund PA, Stuhlmacher AF, et al.',
      2015,
      'Psychological Bulletin, 141(1), 85–104',
      '10.1037/a0038184',
      'Meta-analysis',
      '123 effect sizes, 10,888 people',
    ),
    caveat: 'Most studies are laboratory or student samples.',
  },
  {
    id: 'motherhood-hiring',
    theme: 'work',
    heard: 'Employers penalise mothers, not fathers.',
    verdict: 'true',
    truth:
      'Equally qualified mothers were offered $11,000 (7.4%) less than women without children, and real employers called back childless women 2.1 times as often as mothers.',
    detail:
      'Fathers were not penalised; in the laboratory they were offered slightly more than men without children.',
    strength: 'limited',
    source: source(
      'Correll SJ, Benard S, Paik I',
      2007,
      'American Journal of Sociology, 112(5), 1297–1339',
      '10.1086/511799',
      'Laboratory experiment and field audit',
      '192 students; 1,276 applications to 638 US employers',
    ),
    caveat: 'One study, with undergraduate raters and a field audit in one region and type of job.',
  },
  {
    id: 'board-quotas',
    theme: 'work',
    heard: 'Quotas for women on company boards help women at every level.',
    verdict: 'mostly-false',
    truth:
      'Norway’s 40% board quota narrowed the pay gap inside boardrooms but showed no robust benefit for other women in the same companies.',
    detail: 'The women appointed were at least as qualified as those before them.',
    strength: 'strong',
    source: source(
      'Bertrand M, Black SE, Jensen S, Lleras-Muney A',
      2019,
      'Review of Economic Studies, 86(1), 191–239',
      '10.1093/restud/rdy032',
      'Administrative data',
      'Norwegian firms and workers',
    ),
    caveat: 'One country, seven years of follow-up.',
  },
  {
    id: 'leadership',
    theme: 'work',
    heard: 'Women make worse leaders.',
    verdict: 'false',
    truth: 'Across 99 samples, women and men were rated equally effective as leaders overall.',
    detail:
      'Rated by others, women came out slightly ahead; rating themselves, men came out ahead.',
    strength: 'strong',
    source: source(
      'Paustian-Underdahl SC, Walker LS, Woehr DJ',
      2014,
      'Journal of Applied Psychology, 99(6), 1129–1145',
      '10.1037/a0036751',
      'Meta-analysis',
      '99 samples from 95 studies',
    ),
    caveat: 'These are ratings of effectiveness, not objective results.',
  },
  {
    id: 'workplace-deaths',
    theme: 'work',
    heard: 'Dangerous work is mostly a men’s issue.',
    verdict: 'true',
    truth:
      'Worldwide in 2016, deaths from work-related disease and injury ran at 51.4 per 100,000 working-age men and 17.2 per 100,000 women.',
    detail:
      'Long working hours alone were linked to 745,194 deaths from heart disease and stroke that year, 72% of them men.',
    strength: 'strong',
    source: source(
      'Pega F, Hamzaoui H, Náfrádi B, Momen NC',
      2022,
      'Scandinavian Journal of Work, Environment & Health, 48(2), 158–168',
      '10.5271/sjweh.4001',
      'Global modelling study',
      '183 countries',
    ),
    caveat:
      'This reflects who does which jobs and for how long; it is a count, not a measure of bias.',
  },
  {
    id: 'pink-tax',
    theme: 'work',
    heard: 'Women pay more than men for the same products.',
    verdict: 'mostly-false',
    truth:
      'In US personal-care products, versions for women and men usually differ in formula; comparing products with similar ingredients shows no systematic premium for women.',
    detail:
      'More than 80% of products sold are marketed to one gender, and the women’s version was the cheaper one in three of five categories.',
    strength: 'strong',
    source: source(
      'Moshary S, Tuchman A, Vajravelu N',
      2026,
      'Marketing Science, 45(1), 1–14',
      '10.1287/mksc.2023.1452',
      'Retail scanner data',
      'US store sales of personal-care products',
    ),
    caveat: 'Covers packaged goods only, not services such as haircuts or dry cleaning.',
  },
];
