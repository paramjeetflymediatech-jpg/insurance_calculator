export type ProductGroupId = 'travel' | 'life' | 'health';

export type ProductId =
  | 'super_visa'
  | 'visitors'
  | 'visitors_to_canada'
  | 'visitor-to-canada'
  | 'travel'
  | 'student'
  | 'term_life'
  | 'whole_life'
  | 'universal_life'
  | 'no_medical_life'
  | 'child_life'
  | 'critical_illness'
  | 'disability'
  | 'health_dental';

export interface ProductOption {
  label: string;
  value: string;
}

export interface ProductQuestion {
  id: string;
  label: string;
  type: 'number' | 'select' | 'date';
  required?: boolean;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
  hint?: string;
  showWhen?: { questionId: string; value: string };
  options?: ProductOption[];
}

export interface InsuranceProduct {
  id: ProductId;
  group: ProductGroupId;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  highlight: string;
  questions: ProductQuestion[];
  defaults: Record<string, string>;
}

export interface ProductQuoteOption {
  id: string;
  provider: string;
  providerMark: string;
  plan: string;
  summary: string;
  monthlyEstimate: number;
  totalEstimate: number;
  priceLabel: string;
  coverageLabel: string;
  highlights: string[];
  fitLabel: string;
  variation: number;
  underwriter?: string;
  monthlyAvailable?: boolean;
  irccApproved?: boolean;
}
