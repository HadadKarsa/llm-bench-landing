export type LicenseType = 'proprietary' | 'open-weight';

export type SortKey =
  | 'overall'
  | 'gpqa'
  | 'sweBench'
  | 'math500'
  | 'liveCode'
  | 'tokensPerSec'
  | 'blendedPrice';

export type SortDirection = 'asc' | 'desc';

export interface BenchmarkScores {
  /** Weighted composite score (0-100) */
  overall: number;
  /** GPQA Diamond scientific reasoning (%) */
  gpqa: number;
  /** SWE-bench Verified software engineering (%) */
  sweBench: number;
  /** MATH-500 competition mathematics (%) */
  math500: number;
  /** LiveCodeBench competitive coding (%) */
  liveCode: number;
}

export interface LLMModel {
  id: string;
  name: string;
  provider: string;
  license: LicenseType;
  releaseDate: string;
  contextWindowK: number;
  scores: BenchmarkScores;
  /** Median output generation speed in tokens/sec */
  tokensPerSec: number;
  /** Time to first token in seconds */
  ttftSec: number;
  /** USD per 1M input tokens */
  inputPricePerM: number;
  /** USD per 1M output tokens */
  outputPricePerM: number;
  /** 3:1 input-to-output blended USD per 1M tokens */
  blendedPricePerM: number;
  notes: string;
}

export interface MetricDefinition {
  key: keyof BenchmarkScores;
  label: string;
  shortLabel: string;
  weight: number;
  description: string;
}
