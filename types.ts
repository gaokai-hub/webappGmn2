export enum DistributionType {
  NORMAL = 'Normal Distribution',
  UNIFORM = 'Uniform Distribution',
  EXPONENTIAL = 'Exponential Distribution',
  POISSON = 'Poisson Distribution'
}

export interface SimulationParams {
  mean?: number;
  stdDev?: number;
  min?: number;
  max?: number;
  lambda?: number;
  sampleSize: number;
}

export interface BinData {
  range: string;
  count: number;
  min: number;
  max: number;
}

export interface StatSummary {
  mean: number;
  median: number;
  stdDev: number;
  min: number;
  max: number;
  variance?: number;
  skewness?: number;
  kurtosis?: number;
  mode?: number[];
  count?: number;
}

export interface CIResult {
  id: number;
  mean: number;
  lower: number;
  upper: number;
  captured: boolean;
}

export interface HypothesisParams {
  nullMean: number;
  sampleMean: number;
  sampleStdDev: number;
  sampleSize: number;
  alpha: number;
  testType: 'two-tailed' | 'left-tailed' | 'right-tailed';
}

export interface HypothesisResult {
  tStatistic: number;
  pValue: number;
  rejected: boolean;
  criticalValue: number;
}
