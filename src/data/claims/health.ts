import type { Claim } from '@/types/claims';
import { source } from './source';

export const healthClaims: Claim[] = [
  {
    id: 'heart-disease',
    theme: 'health',
    heard: 'Heart disease is mainly a men’s problem.',
    verdict: 'false',
    truth: 'Cardiovascular disease is the leading cause of death in women.',
    detail:
      'A Lancet commission describes it in women as understudied, under-recognised, underdiagnosed and undertreated.',
    strength: 'strong',
    source: source(
      'Vogel B, Acevedo M, Appelman Y, Bairey Merz CN, et al.',
      2021,
      'The Lancet, 397(10292), 2385–2438',
      '10.1016/S0140-6736(21)00684-X',
      'Expert commission',
      'Global Burden of Disease estimates',
    ),
    caveat:
      'Heart attacks also present differently: see the atlas entry on heart attacks without chest pain.',
  },
  {
    id: 'suicide-paradox',
    theme: 'health',
    heard: 'Women attempt suicide more often, men die by suicide more often.',
    verdict: 'true',
    truth:
      'Worldwide in 2016 the suicide death rate was 15.6 per 100,000 men and 7.0 per 100,000 women.',
    detail:
      'In surveys of 84,850 adults in 17 countries, women were 1.4 times as likely to report suicidal thoughts and 1.7 times as likely to report an attempt.',
    strength: 'strong',
    source: source(
      'Naghavi M, GBD 2016 Self-Harm Collaborators',
      2019,
      'BMJ, 364, l94',
      '10.1136/bmj.l94',
      'Global modelling study',
      '195 countries and territories',
    ),
    counter: source(
      'Nock MK, Borges G, Bromet EJ, Alonso J, et al.',
      2008,
      'British Journal of Psychiatry, 192(2), 98–105',
      '10.1192/bjp.bp.107.040113',
      'Cross-national surveys',
      '84,850 adults in 17 countries',
    ),
    caveat:
      'Among 15 to 19-year-olds, girls’ death rate exceeds boys’, and the ratio varies widely between regions.',
  },
  {
    id: 'doctor-visits',
    theme: 'health',
    heard: 'Men avoid the doctor.',
    verdict: 'mostly-true',
    truth:
      'In UK general practice, men consulted 32% less often than women, a gap concentrated between ages 16 and 60.',
    detail:
      'Among people on medication for the same condition, men consulted only 5 to 8% less, so much of the gap reflects different health needs.',
    strength: 'strong',
    source: source(
      'Wang Y, Hunt K, Nazareth I, Freemantle N, Petersen I',
      2013,
      'BMJ Open, 3(8), e003320',
      '10.1136/bmjopen-2013-003320',
      'Analysis of GP records',
      '3.8 million patients in 446 practices, United Kingdom',
    ),
    caveat: 'Pregnancy and contraception explain part of the gap, though not all of it.',
  },
  {
    id: 'diagnosis-age',
    theme: 'health',
    heard: 'Women are diagnosed later than men.',
    verdict: 'contested',
    truth:
      'Across Denmark’s whole population over 21 years, women were on average older than men at their first hospital diagnosis for most conditions where the ages differed.',
    detail:
      'The exceptions included cancers and immune diseases. The study measures age at diagnosis, not the delay between first symptoms and diagnosis.',
    strength: 'strong',
    source: source(
      'Westergaard D, Moseley P, Sørup FKH, Baldi P, Brunak S',
      2019,
      'Nature Communications, 10, 666',
      '10.1038/s41467-019-08475-9',
      'National registry study',
      '6.9 million people, Denmark',
    ),
    caveat:
      'An older age at diagnosis can also mean later onset or longer lives. The often-quoted “four years later” is not in the paper.',
  },
  {
    id: 'pain-relief',
    theme: 'health',
    heard: 'Doctors take women’s pain less seriously.',
    verdict: 'mostly-true',
    truth:
      'In about 17,600 emergency visits for pain, 38% of women and 47% of men were prescribed pain relief, at the same reported pain level.',
    detail:
      'In controlled experiments, people shown the same expressions of pain rated it slightly lower in women, by about 2.5 points out of 100.',
    strength: 'moderate',
    source: source(
      'Guzikevits M, Gordon-Hecker T, Rekhtman D, Salameh S, et al.',
      2024,
      'PNAS, 121(33), e2401331121',
      '10.1073/pnas.2401331121',
      'Hospital records and an experiment',
      '21,851 patients and 109 nurses, Israel and United States',
    ),
    counter: source(
      'Zhang L, Losin EAR, Ashar YK, Koban L, Wager TD',
      2021,
      'The Journal of Pain, 22(9), 1048–1059',
      '10.1016/j.jpain.2021.03.001',
      'Experiments',
      '250 lay observers, United States',
    ),
    caveat:
      'Hospital records are observational, and the experiments used lay observers rather than clinicians.',
  },
  {
    id: 'drug-reactions',
    theme: 'health',
    heard: 'Women suffer more side effects from medicines.',
    verdict: 'mostly-true',
    truth:
      'Of 86 approved drugs, 76 reached higher levels in women’s blood; when that was the case, women had more side effects 96% of the time.',
    detail:
      'Worldwide, 60% of reported adverse reactions concern women, while serious and fatal reports are proportionally more often men’s.',
    strength: 'moderate',
    source: source(
      'Zucker I, Prendergast BJ',
      2020,
      'Biology of Sex Differences, 11, 32',
      '10.1186/s13293-020-00308-5',
      'Review of drug data',
      '86 drugs approved in the United States',
    ),
    counter: source(
      'Watson S, Caster O, Rochon PA, den Ruijter H',
      2019,
      'EClinicalMedicine, 17, 100188',
      '10.1016/j.eclinm.2019.10.001',
      'Global reporting database',
      'Over 15 million reports from 131 countries',
    ),
    caveat: 'Spontaneous reports reflect who uses which drugs and who reports, not true rates.',
  },
  {
    id: 'crash-safety',
    theme: 'health',
    heard: 'Cars are designed for men, so women are hurt more in crashes.',
    verdict: 'contested',
    truth:
      'In US crashes from 1998 to 2008, belted women drivers had 47% higher odds of serious injury than comparable men.',
    detail:
      'A later analysis that accounted for vehicle size and crash type found the excess mainly in moderate leg and arm injuries, with no difference for serious injuries elsewhere.',
    strength: 'moderate',
    source: source(
      'Bose D, Segui-Gomez M, Crandall JR',
      2011,
      'American Journal of Public Health, 101(12), 2368–2373',
      '10.2105/AJPH.2011.300275',
      'Crash database analysis',
      '21,771 drivers, United States',
    ),
    counter: source(
      'Brumbelow ML, Jermakian JS',
      2022,
      'Traffic Injury Prevention, 23(1), 11–16',
      '10.1080/15389588.2021.2004312',
      'Crash database analysis',
      'Crashes from 1998 to 2015, United States',
    ),
    caveat:
      'Neither study shows that women die more often in comparable crashes. Women more often drive smaller, lighter cars.',
  },
];
