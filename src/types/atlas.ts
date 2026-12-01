export type Group = 'women' | 'men';

export type ChapterId = 'physiology' | 'psychology' | 'society';

export type ViewMode = 'curve' | 'crowd';

export type EtiologyKey = 'biology' | 'culture' | 'structure';

export type EffectBasis = 'reported' | 'derived';

export type StudyDesign =
  | 'Meta-analysis'
  | 'Registry study'
  | 'Cohort study'
  | 'Cross-national survey'
  | 'Population survey'
  | 'Questionnaire study'
  | 'Historical demography'
  | 'Laboratory experiment'
  | 'Field experiment'
  | 'Regulatory analysis'
  | 'Administrative data'
  | 'Time-use surveys'
  | 'Systematic review';

export interface TraitAxis {
  label: string;
  low: string;
  high: string;
  /** Completes "the woman ___ in 61 pairs", e.g. "has the stronger grip". */
  comparative: string;
}

/** Two bell curves on a measured trait. `d` is Cohen's d, positive when women score higher. */
/** Means and standard deviations in the measure's own units, when the source reports them. */
export interface RealUnits {
  symbol: string;
  digits: number;
  women: { mean: number; sd: number };
  men: { mean: number; sd: number };
}

export interface DistributionEffect {
  kind: 'distribution';
  d: number;
  basis: EffectBasis;
  axis: TraitAxis;
  units?: RealUnits;
  /** Men's standard deviation divided by women's, when the source reports unequal spread. */
  sdRatio?: number;
}

/** Two proportions, drawn as a latent tendency crossing a shared threshold. */
export interface RateEffect {
  kind: 'rate';
  women: number;
  men: number;
  /** Completes "Out of 100 women, 42 ___". */
  event: string;
  axis: TraitAxis;
}

/** A gap between two averages or two shares where the source reports no spread. */
export interface GapEffect {
  kind: 'gap';
  women: number;
  men: number;
  measure: string;
  unit: string;
  /** True when the two values are shares of a single whole and sum to 100. */
  composition?: boolean;
}

export type Effect = DistributionEffect | RateEffect | GapEffect;

/** How much the evidence points to one kind of cause: an editorial reading, not a measurement. */
export type DriverLevel = 'major' | 'partial' | 'minor' | 'none';

export interface EtiologyWeights {
  biology: DriverLevel;
  culture: DriverLevel;
  structure: DriverLevel;
  rationale: Record<EtiologyKey, string>;
  /** Sources behind each rationale, when the sentence rests on a specific paper. */
  sources?: Partial<Record<EtiologyKey, SourceRef[]>>;
}

export interface Citation {
  authors: string;
  year: number;
  title: string;
  journal: string;
  doi: string;
  design: StudyDesign;
  sampleSize: number | null;
  sampleLabel: string;
  countries: string;
  /** Set when the source is not a peer-reviewed research article. */
  publication?: 'working paper' | 'commentary';
}

export interface CompetingExplanation {
  lens: string;
  claim: string;
  source: string;
  doi: string;
}

export interface Study {
  id: string;
  chapter: ChapterId;
  topic: string;
  /** Whom the sample describes; children are labelled girls and boys. */
  population?: 'adults' | 'children';
  /** The three-second takeaway, free of jargon. */
  headline: string;
  /** Hand-written one-sentence translation; generated from the effect when omitted. */
  translation?: string;
  /** Two or three sentences of context a curious reader needs. */
  context: string;
  effect: Effect;
  /** How the effect figure was obtained from the source. */
  effectNote: string;
  /** The interval the source reports around its estimate, in words, when it reports one. */
  uncertainty?: string;
  /** Omitted when there is no single difference whose origin could be weighed. */
  etiology?: EtiologyWeights;
  etiologyNote?: string;
  citation: Citation;
  /** Sample drawn mostly from Western, educated, industrialised, rich, democratic societies. */
  weird: boolean;
  caveat: string;
  competing?: CompetingExplanation[];
}

export interface Chapter {
  id: ChapterId;
  numeral: string;
  title: string;
  summary: string;
}

export interface PlainSummary {
  /** One sentence a non-specialist can repeat at dinner. */
  translation: string;
  /** Short label for the primary statistic, e.g. "83% overlap". */
  statLabel: string;
  statValue: string;
}

export interface SourceRef {
  label: string;
  doi: string;
}

export interface Perspective {
  label: string;
  looksLike: string;
  underneath: string;
  tryThis: string;
}

export interface EmpathyGuide {
  id: string;
  title: string;
  friction: string;
  sides: [Perspective, Perspective];
  evidence: string;
  nuance: string;
  sources: SourceRef[];
}

export interface MosaicTrait {
  id: string;
  label: string;
  low: string;
  high: string;
  d: number;
  studyId: string;
}

export interface MosaicProfile {
  group: Group;
  seed: number;
  /** One pooled-SD z-score per trait, measured from the midpoint between the two group means. */
  scores: number[];
}
