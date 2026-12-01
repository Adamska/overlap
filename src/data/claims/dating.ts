import type { Claim } from '@/types/claims';
import { source } from './source';

export const datingClaims: Claim[] = [
  {
    id: 'talk-more',
    theme: 'dating',
    heard: 'Women talk three times as much as men.',
    verdict: 'false',
    truth:
      'Recorded through ordinary days, women spoke about 16,200 words a day and men about 15,700.',
    detail:
      'A preregistered study pooling 22 samples and 2,197 people aged 10 to 94 found women speak about 1,100 more words a day, a negligible difference (d = 0.13) that changes with age.',
    strength: 'strong',
    source: source(
      'Mehl MR, Vazire S, Ramírez-Esparza N, Slatcher RB, Pennebaker JW',
      2007,
      'Science, 317(5834), 82',
      '10.1126/science.1139940',
      'Audio sampling of daily life',
      '396 university students, United States and Mexico',
    ),
    counter: source(
      'Tidwell CA, Danvers AF, Pfeifer VA, Abel DB, et al.',
      2025,
      'Journal of Personality and Social Psychology, 128(2), 367–391',
      '10.1037/pspp0000534',
      'Registered report',
      '2,197 people in 22 samples, four countries',
    ),
    caveat:
      'Individuals range from under 100 to over 120,000 words a day, a spread that dwarfs the difference between the sexes.',
  },
  {
    id: 'looks-money',
    theme: 'dating',
    heard: 'Men want beauty, women want money.',
    verdict: 'contested',
    truth:
      'Asked about an ideal partner, men rate looks and women rate earning prospects as slightly more important, in 45 countries (d ≈ 0.3).',
    detail:
      'With real partners the difference disappears: attractiveness predicts attraction about equally for both sexes, and earning prospects barely matter to either.',
    strength: 'strong',
    source: source(
      'Walter KV, Conroy-Beam D, Buss DM, Asao K, et al.',
      2020,
      'Psychological Science, 31(4), 408–423',
      '10.1177/0956797620904154',
      'Cross-cultural survey',
      '14,399 people in 45 countries',
    ),
    counter: source(
      'Eastwick PW, Luchies LB, Finkel EJ, Hunt LL',
      2014,
      'Psychological Bulletin, 140(3), 623–665',
      '10.1037/a0032432',
      'Meta-analysis',
      '97 samples of real partners and dates',
    ),
    caveat:
      'What people say they want and whom they are drawn to are measured differently, and the two answers diverge.',
  },
  {
    id: 'who-leaves',
    theme: 'dating',
    heard: 'Men are the ones who walk out of relationships.',
    verdict: 'mostly-false',
    truth: 'In a nationally representative US panel, women wanted 69% of divorces.',
    detail:
      'For couples who were not married, the split was not distinguishable from half and half.',
    strength: 'limited',
    source: source(
      'Rosenfeld MJ',
      2018,
      'Social Networks and the Life Course, Springer, 221–243',
      '10.1007/978-3-319-71544-5_11',
      'Longitudinal panel (book chapter)',
      '2,538 adults; 92 divorces recorded, United States',
    ),
    caveat:
      'A chapter in an edited volume rather than a journal article, resting on 92 divorces. Older US studies found a similar two-thirds share.',
  },
  {
    id: 'sex-drive',
    theme: 'dating',
    heard: 'Men want sex more than women.',
    verdict: 'true',
    truth:
      'On average men report a stronger sex drive (g = 0.69 across 621,463 people), and the two distributions still overlap by about three quarters.',
    detail:
      'Correcting for biased self-reporting shrinks the gap to 0.54. Roughly one woman in four has a stronger drive than the average man.',
    strength: 'strong',
    source: source(
      'Frankenbach J, Weber M, Loschelder DD, Kilger H, Friese M',
      2022,
      'Psychological Bulletin, 148(9–10), 621–661',
      '10.1037/bul0000366',
      'Meta-analysis',
      '211 studies, 621,463 people',
    ),
    caveat:
      'Drive is measured by self-report: thoughts, desire, frequency. It says nothing about any one couple.',
  },
  {
    id: 'orgasm-gap',
    theme: 'dating',
    heard: 'The orgasm gap is down to female biology.',
    verdict: 'mostly-false',
    truth:
      '95% of heterosexual men but 65% of heterosexual women said they usually or always reach orgasm during sex; for lesbian women the figure was 86%.',
    detail:
      'Women reached orgasm more often when sex included more kissing, manual and oral stimulation. The gap belongs mostly to heterosexual sex, not to women as such.',
    strength: 'moderate',
    source: source(
      'Frederick DA, John HKS, Garcia JR, Lloyd EA',
      2018,
      'Archives of Sexual Behavior, 47(1), 273–288',
      '10.1007/s10508-017-0939-z',
      'Online survey',
      '52,588 US adults',
    ),
    caveat:
      'Self-reported recall from a large online sample; the groups of lesbian and bisexual respondents are much smaller.',
  },
  {
    id: 'dating-age',
    theme: 'dating',
    heard: 'On dating sites women are most sought after young, men later in life.',
    verdict: 'mostly-true',
    truth:
      'On one US dating site, women were most messaged at the youngest age allowed and less so every year to 60; men were most sought after around 50.',
    detail:
      'Both men and women wrote, on average, to people about 25% more sought after than themselves.',
    strength: 'moderate',
    source: source(
      'Bruch EE, Newman MEJ',
      2018,
      'Science Advances, 4(8), eaap9815',
      '10.1126/sciadv.aap9815',
      'Analysis of messaging data',
      'Heterosexual users of one site in four US cities, January 2014',
    ),
    caveat:
      'One platform, one month, one country. Desirability here means being written to, not being liked.',
  },
  {
    id: 'loneliness',
    theme: 'dating',
    heard: 'One sex is clearly lonelier than the other.',
    verdict: 'false',
    truth:
      'Across 399,798 people from childhood to old age, the difference in loneliness between the sexes was close to zero (g = 0.07).',
    detail: 'The small differences that exist shift with age and with how the sample was drawn.',
    strength: 'strong',
    source: source(
      'Maes M, Qualter P, Vanhalst J, Van den Noortgate W, Goossens L',
      2019,
      'European Journal of Personality, 33(6), 642–654',
      '10.1002/per.2220',
      'Meta-analysis',
      '751 effect sizes, 399,798 people',
    ),
    caveat:
      'Most studies use questionnaires; asking about loneliness by name may lead some people to under-report it.',
  },
  {
    id: 'jealousy',
    theme: 'dating',
    heard: 'Men are jealous of sex, women of emotional affairs.',
    verdict: 'contested',
    truth:
      'The difference is large when people must pick which betrayal is worse, and much smaller when they rate each one separately.',
    detail:
      'A meta-analysis of 54 articles found that under forced choice both sexes were more upset by emotional infidelity, and the sex difference held mainly in US student samples.',
    strength: 'strong',
    source: source(
      'Sagarin BJ, Martin AL, Coutinho SA, Edlund JE, et al.',
      2012,
      'Evolution and Human Behavior, 33(6), 595–614',
      '10.1016/j.evolhumbehav.2012.02.006',
      'Meta-analysis',
      'Studies of continuous jealousy ratings',
    ),
    counter: source(
      'Carpenter CJ',
      2012,
      'Psychology of Women Quarterly, 36(1), 25–37',
      '10.1177/0361684311414537',
      'Meta-analysis',
      '54 articles, 172 effect sizes',
    ),
    caveat:
      'Two meta-analyses reach different conclusions; the answer depends on how the question is asked.',
  },
];
