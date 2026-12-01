import type { Claim } from '@/types/claims';
import { source } from './source';

export const biologyClaims: Claim[] = [
  {
    id: 'variability',
    theme: 'biology',
    heard: 'Men are more variable: more at the very top and the very bottom.',
    verdict: 'mostly-true',
    truth:
      'Across 1.6 million students, girls’ grades were 6.3% higher on average and 10.8% less spread out than boys’.',
    detail:
      'The difference in spread was smaller in science and maths, where the top tenth of students was evenly split between girls and boys.',
    strength: 'strong',
    source: source(
      'O’Dea RE, Lagisz M, Jennions MD, Nakagawa S',
      2018,
      'Nature Communications, 9, 3777',
      '10.1038/s41467-018-06292-0',
      'Meta-analysis',
      '227 studies, 1,646,787 students',
    ),
    caveat:
      'These are school and university grades, not standardised tests, and the size of the gap in spread depends on the subject.',
  },
  {
    id: 'brain-dimorphism',
    theme: 'biology',
    heard: 'Men and women have different brains.',
    verdict: 'mostly-false',
    truth:
      'Men’s brains are about 11% larger on average; once size is accounted for, sex explains around 1% of the variation in brain structure.',
    detail:
      'In 5,216 UK adults the difference in total volume was large (d = 1.41), yet the two distributions still overlapped by about half, and most regional differences shrank by 85% after adjusting for size.',
    strength: 'strong',
    source: source(
      'Eliot L, Ahmed A, Khan H, Patel J',
      2021,
      'Neuroscience & Biobehavioral Reviews, 125, 667–697',
      '10.1016/j.neubiorev.2021.02.026',
      'Synthesis of three decades of studies',
      'Brain-imaging and post-mortem research',
    ),
    counter: source(
      'Ritchie SJ, Cox SR, Shen X, Lombardo MV, et al.',
      2018,
      'Cerebral Cortex, 28(8), 2959–2975',
      '10.1093/cercor/bhy109',
      'Brain imaging',
      '5,216 adults aged 44 to 77, United Kingdom',
    ),
    caveat:
      'Some small regional differences survive the size adjustment. “Different” is true of size; “two kinds of brain” is not.',
  },
  {
    id: 'hemispheres',
    theme: 'biology',
    heard: 'Women use both halves of the brain for language, men only one.',
    verdict: 'false',
    truth:
      'Pooling 14 brain-imaging studies of 819 people, the sexes did not differ significantly in how language is split between the hemispheres.',
    detail:
      'A review of 40 years of research finds any male asymmetry advantage very small and unrelated to differences in thinking.',
    strength: 'moderate',
    source: source(
      'Sommer IEC, Aleman A, Bouma A, Kahn RS',
      2004,
      'Brain, 127(8), 1845–1852',
      '10.1093/brain/awh207',
      'Meta-analysis',
      '14 studies, 377 men and 442 women',
    ),
    counter: source(
      'Hirnstein M, Hugdahl K, Hausmann M',
      2019,
      'Laterality, 24(2), 204–252',
      '10.1080/1357650X.2018.1497044',
      'Critical review',
      'Four decades of research',
    ),
    caveat:
      'The meta-analysis is small and dates from 2004. Tiny, not zero, is the honest summary.',
  },
  {
    id: 'testosterone',
    theme: 'biology',
    heard: 'Testosterone makes men aggressive.',
    verdict: 'mostly-false',
    truth:
      'Testosterone levels correlate only weakly with aggression (r = 0.05), and raising testosterone experimentally had no significant effect.',
    detail:
      'Short-term rises in testosterone during competition show a somewhat stronger, still small, link in men.',
    strength: 'strong',
    source: source(
      'Geniole SN, Bird BM, McVittie JS, Purcell RB, et al.',
      2020,
      'Hormones and Behavior, 123, 104644',
      '10.1016/j.yhbeh.2019.104644',
      'Meta-analysis',
      'Studies of baseline, changing and administered testosterone',
    ),
    caveat:
      'A non-significant effect is not proof of no effect, and the link differs between groups such as offenders.',
  },
  {
    id: 'toys',
    theme: 'biology',
    heard: 'Boys and girls prefer different toys from birth.',
    verdict: 'contested',
    truth:
      'Children’s preference for toys typed to their own gender is large (d ≈ 1.6 to 1.8) and grows with age.',
    detail:
      'Girls exposed to high prenatal androgens play more with boy-typed toys, even when parents encourage girl-typed play. No pooled figure exists for infants, so “from birth” is not supported.',
    strength: 'strong',
    source: source(
      'Davis JTM, Hines M',
      2020,
      'Archives of Sexual Behavior, 49(2), 373–394',
      '10.1007/s10508-019-01624-7',
      'Meta-analysis',
      '75 studies, children aged 3 months to 11 years',
    ),
    counter: source(
      'Pasterski VL, Geffner ME, Brain C, Hindmarsh P, et al.',
      2005,
      'Child Development, 76(1), 264–278',
      '10.1111/j.1467-8624.2005.00843.x',
      'Comparison with unaffected siblings',
      'Children aged 3 to 10, United Kingdom',
    ),
    caveat:
      'A gap that grows with age fits both a biological head start and years of socialisation.',
  },
  {
    id: 'sport-gap',
    theme: 'biology',
    heard: 'The best women athletes are about 10% slower or weaker than the best men.',
    verdict: 'mostly-true',
    truth:
      'World-record gaps sit at about 8 to 12% in most events, above 12% where upper-body power dominates, and under 5% in ultra-endurance swimming.',
    detail:
      'A consensus statement for the American College of Sports Medicine puts the range at 10 to 30% depending on the event.',
    strength: 'moderate',
    source: source(
      'Sandbakk Ø, Solli GS, Holmberg H-C',
      2018,
      'International Journal of Sports Physiology and Performance, 13(1), 2–8',
      '10.1123/ijspp.2017-0196',
      'Review of world records',
      'World-record performances',
    ),
    counter: source(
      'Hunter SK, Angadi SS, Bhargava A, Harper J, et al.',
      2023,
      'Medicine & Science in Sports & Exercise, 55(12), 2328–2360',
      '10.1249/MSS.0000000000003300',
      'Consensus statement',
      'Review of the physiology literature',
    ),
    caveat:
      'These are gaps between record holders; they say nothing about the athlete next to you.',
  },
  {
    id: 'multitasking',
    theme: 'biology',
    heard: 'Women are better at multitasking.',
    verdict: 'no-data',
    truth:
      'A controlled study of 96 adults found no difference on any of ten multitasking measures.',
    detail:
      'An earlier study of 240 people found a small female advantage on one task. Two small studies cannot settle it either way.',
    strength: 'limited',
    source: source(
      'Hirsch P, Koch I, Karbach J',
      2019,
      'PLOS ONE, 14(8), e0220150',
      '10.1371/journal.pone.0220150',
      'Laboratory experiment',
      '48 women and 48 men, Germany',
    ),
    counter: source(
      'Stoet G, O’Connor DB, Conner M, Laws KR',
      2013,
      'BMC Psychology, 1, 18',
      '10.1186/2050-7283-1-18',
      'Laboratory experiments',
      '240 and 94 adults, United Kingdom',
    ),
    caveat:
      'Neither study could detect a small difference. The popular claim has no solid evidence behind it.',
  },
];
