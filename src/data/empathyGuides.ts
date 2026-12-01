import type { EmpathyGuide } from '@/types/atlas';

/**
 * Everyday friction points read through the research. Each side describes a tendency with a
 * large overlap between the sexes; either description can fit either partner.
 */
export const empathyGuides: readonly EmpathyGuide[] = [
  {
    id: 'fix-it',
    title: 'Fix-it mode and active listening',
    friction: 'One of you describes a bad day. The other answers with a plan.',
    sides: [
      {
        label: 'Offers a fix',
        looksLike:
          'You wanted company in the problem and received a three-step solution. It can land as "you handled it wrong".',
        underneath:
          'For many people, offering solutions is meant as care: they take your problem on as their own.',
        tryThis:
          'Ask one question before answering: "Do you want ideas, or do you want me to listen?"',
      },
      {
        label: 'Wants to be heard',
        looksLike:
          'They circle the same problem and wave away every suggestion. It can look as if they do not want it solved.',
        underneath:
          'Talking a problem through brings closeness and support. Sharing alone may not make the feeling fade, but being understood is valued in itself.',
        tryThis:
          'Say which you need at the start: "I don’t need a fix, I need ten minutes of your ear."',
      },
    ],
    evidence:
      'Three studies tested the idea that men and women live in different communication cultures when comforting each other. Similarities outweighed differences, and the authors called the two-cultures idea a myth.',
    nuance:
      'Fixers and listeners come in both sexes. Asking which one is wanted works for everyone.',
    sources: [
      { label: 'MacGeorge et al., 2004, Sex Roles', doi: '10.1023/B:SERS.0000015549.88984.8d' },
      { label: 'Rimé, 2009, Emotion Review', doi: '10.1177/1754073908097189' },
    ],
  },
  {
    id: 'thermal-cycles',
    title: 'Thermal and fatigue cycles',
    friction: 'One of you is cold and tired this week. The other cannot see what has changed.',
    sides: [
      {
        label: 'Runs cool, runs on a cycle',
        looksLike:
          'A cardigan in July, a hand on the thermostat, energy that is high one week and low the next.',
        underneath:
          'Lower heat production on average, a body clock that runs slightly fast and early, and for many women a cycle that raises body temperature in its second half.',
        tryThis:
          'Name the pattern rather than defending it: "this is my low-energy week" is information, not an excuse.',
      },
      {
        label: 'Runs warm, runs steady',
        looksLike:
          'Windows open in winter, honest puzzlement that the room is "freezing", the same energy on any day of the month.',
        underneath:
          'Higher heat production on average and no monthly temperature swing. From where they sit the room really is comfortable.',
        tryThis:
          'Treat the other report as a reading from a different instrument, and split the difference by a degree or a layer.',
      },
    ],
    evidence:
      'Women are 1.74 times as likely to be dissatisfied with a given room temperature. In one experiment each extra degree raised women’s maths scores by 1.76% while men’s barely moved. Real menstrual cycles average 29.3 days, and only 13% last exactly 28.',
    nuance:
      'Most studies find no difference in the temperature people call ideal; what differs is how much a departure from it costs. Many men run cold and many women do not.',
    sources: [
      { label: 'Karjalainen, 2012, Indoor Air', doi: '10.1111/j.1600-0668.2011.00747.x' },
      { label: 'Chang & Kajackaite, 2019, PLOS ONE', doi: '10.1371/journal.pone.0216362' },
      { label: 'Bull et al., 2019, npj Digital Medicine', doi: '10.1038/s41746-019-0152-7' },
      { label: 'Duffy et al., 2011, PNAS', doi: '10.1073/pnas.1010666108' },
      { label: 'Baker & Driver, 2007, Sleep Medicine', doi: '10.1016/j.sleep.2006.09.011' },
    ],
  },
  {
    id: 'decompression',
    title: 'Stress decompression styles',
    friction: 'You both come home frayed. One wants to talk. One wants silence.',
    sides: [
      {
        label: 'Pulls close',
        looksLike:
          'Wants to go through the day the moment the door closes, and reads silence as distance.',
        underneath:
          'Support from someone trusted can dampen the body’s stress response, so waiting can feel like holding a breath.',
        tryThis: 'Ask for a time, not for right now: "Can I have you at eight?"',
      },
      {
        label: 'Pulls away',
        looksLike:
          'Goes quiet and reaches for a screen, a run or the garage. It can read as shutting you out.',
        underneath:
          'For some people, time alone is how they calm down; withdrawing need not be about you.',
        tryThis:
          'Announce the return: "I need forty minutes, then I’m yours" turns a wall into a door.',
      },
    ],
    evidence:
      'Tend-and-befriend theory proposes that affiliation under threat is a stress response in its own right, alongside fight-or-flight. In the coping literature women seek emotional support more than men, and the difference is modest.',
    nuance:
      'Coping differences are among the smallest in the atlas, with about nine people in ten in the shared zone. Plenty of couples have these roles reversed.',
    sources: [
      { label: 'Taylor et al., 2000, Psychological Review', doi: '10.1037/0033-295X.107.3.411' },
      { label: 'Tamres, Janicki & Helgeson, 2002, PSPR', doi: '10.1207/S15327957PSPR0601_1' },
      {
        label: 'Heinrichs et al., 2003, Biological Psychiatry',
        doi: '10.1016/S0006-3223(03)00465-7',
      },
    ],
  },
  {
    id: 'self-advocacy',
    title: 'Medical self-advocacy',
    friction: 'Something is wrong, and the appointment ends with "it is probably stress".',
    sides: [
      {
        label: 'Symptoms that miss the textbook',
        looksLike:
          'Breathless, nauseous, an ache between the shoulder blades: nothing like the chest-clutching scene from films.',
        underneath:
          'Two in five women having a heart attack feel no chest pain. In one emergency department, women with acute abdominal pain waited a median 65 minutes for pain relief; men waited 49.',
        tryThis:
          'Say the fear aloud: "I’m worried this is my heart." Then ask what else it could be and what would rule it out.',
      },
      {
        label: 'Distress that hides',
        looksLike: 'Says "I’m fine", sleeps badly, drinks a little more, snaps a little faster.',
        underneath:
          'Depressed men more often report anger, heavy drinking or risk-taking; counting these, men and women are depressed at similar rates.',
        tryThis:
          'Describe behaviour, not feelings: sleep, drinking, temper. Those are symptoms too, and easier to say.',
      },
    ],
    evidence:
      'In 1.1 million US heart-attack records, 42% of women and 31% of men arrived without chest pain. In a national survey, alcohol dependence was twice as common in men and depression nearly twice as common in women.',
    nuance:
      'Most women with a heart attack do have chest pain, and many men are depressed in the textbook way. Bring a list and bring a second person, whoever you are.',
    sources: [
      { label: 'Canto et al., 2012, JAMA', doi: '10.1001/jama.2012.199' },
      {
        label: 'Chen et al., 2008, Academic Emergency Medicine',
        doi: '10.1111/j.1553-2712.2008.00100.x',
      },
      { label: 'Eaton et al., 2012, Journal of Abnormal Psychology', doi: '10.1037/a0024780' },
      { label: 'van Oosterhout et al., 2020, JAHA', doi: '10.1161/JAHA.119.014733' },
      {
        label: 'Martin, Neighbors & Griffith, 2013, JAMA Psychiatry',
        doi: '10.1001/jamapsychiatry.2013.1985',
      },
    ],
  },
  {
    id: 'mental-load',
    title: 'The invisible mental load',
    friction: 'The argument is about an empty milk carton. It is not about the milk.',
    sides: [
      {
        label: 'Carries the list',
        looksLike:
          'Irritable over small things: the permission slip, the dentist, the birthday present.',
        underneath:
          'Each small thing is the visible tip of a running list: noticing, planning, checking. This background work is taxing and often invisible to both partners.',
        tryThis:
          'Hand over territories, not tasks: "school admin is yours" includes remembering that it exists.',
      },
      {
        label: 'Waits to be asked',
        looksLike:
          '"Just tell me what to do and I’ll do it", said sincerely and heard as one more job.',
        underneath:
          'Willing, and unaware that asking to be told leaves the noticing exactly where it was. Much of this work is invisible even to the person doing it.',
        tryThis:
          'Own the anticipating: pick one area and be the one who notices before it becomes urgent.',
      },
    ],
    evidence:
      'Across 29 countries women do about two and a half more hours of unpaid work a day. Interviews with 35 couples found a further layer of anticipating and monitoring, carried mostly by women, while decisions themselves were shared about equally.',
    nuance:
      'The interview study is small and qualitative. In some households the list-carrier is the man, and the same handover works.',
    sources: [
      { label: 'Daminger, 2019, American Sociological Review', doi: '10.1177/0003122419859007' },
      { label: 'Miranda, 2011, OECD Working Papers', doi: '10.1787/5kghrjm8s142-en' },
    ],
  },
];
