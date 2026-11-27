export type InsuranceCategory = 'super_visa' | 'visitor' | 'travel' | 'life' | 'health';

export type Currency = 'CAD' | 'USD' | 'INR' | 'EUR' | 'GBP';

export interface CurrencyConfig {
  code: Currency;
  symbol: string;
  rateVsCAD: number;
}

export interface Provider {
  id: string;
  name: string;
  shortName: string;
  logo: string;
  badge?: string;
  brandColor: string;
  establishedYear: number;
  claimSettlementRatio: number; // e.g. 99.1 (%)
  underwriter: string; // e.g. "The Manufacturers Life Insurance Company" or "Industrial Alliance"
  networkHospitals: number;
  customerRating: number; // out of 5
  reviewsCount: number;
  supportHours: string;
  headquarters: string;
  directBillingAvailable: boolean; // Direct pay to Canadian clinics/hospitals without out-of-pocket cash
  irccApproved: boolean; // Meets 100% IRCC Super Visa requirements
  fullRefundOnVisaDenial: boolean; // 100% money-back guarantee if Canadian visa is refused
}

export interface PolicyRider {
  id: string;
  name: string;
  shortDesc: string;
  annualCostMultiplier?: number;
  flatAnnualCost?: number;
  category: InsuranceCategory;
  recommendedFor: string;
}

export interface Policy {
  id: string;
  providerId: string;
  name: string;
  category: InsuranceCategory;
  tier: 'Essential' | 'Standard' | 'Comprehensive' | 'Elite';
  tagline: string;
  badge?: 'Best Seller' | 'Lowest Price' | 'Top Rated' | 'Zero Deductible Pick' | 'Pre-Existing Recommended' | 'Popular';
  minCoverage: number;
  maxCoverage: number;
  defaultCoverage: number;
  baseDailyRatePerThousand: number; // Canadian travel insurance standard actuarial unit
  
  // Canadian Super Visa / Visitor Key Specs
  meetsIrccMandate: boolean;
  hospitalRoomCover: string; // e.g. "Semi-Private Room" or "Standard Private"
  icuCoverageLimit: string; // "Up to Policy Maximum"
  preExistingStabilityDays: number; // e.g. 90, 120, 180 days stability requirement
  preExistingCoverIncluded: boolean;
  prescriptionDrugsLimit: number; // e.g. $10,000 or full sum
  repatriationOfRemainsLimit: number; // e.g. $15,000 to $25,000 (Mandatory for Super Visa)
  emergencyDentalLimit: number; // e.g. $4,000
  ambulanceCoverLimit: string; // "Ground & Air 100%"
  sideTripsCovered: boolean; // Covers trips to USA and other countries during Canada visit
  covid19Covered: boolean;
  followUpVisitsCovered: boolean;
  accidentalDeathLimit: number; // e.g. $25,000 to $50,000

  // Deductibles available and their discount percentages
  deductiblesOffered: number[]; // [0, 100, 250, 500, 1000, 2500, 5000, 10000]
  monthlyPaymentSupported: boolean; // Super Visa monthly deposit + installments

  availableRiders: PolicyRider[];
  keyHighlights: string[];
  exclusions: string[];
  pros: string[];
  cons: string[];
}

export type PaymentFrequency = 'full' | 'monthly';

export interface CalculatorInputs {
  category: InsuranceCategory;
  coverageAmount: number;
  paymentFrequency: PaymentFrequency;
  destinationProvince: string; // e.g. 'AB' (Alberta), 'ON' (Ontario), 'BC' (British Columbia)
  
  // Super Visa / Visitor / Travel demographics
  primaryAge: number;
  hasSecondaryTraveler: boolean;
  secondaryAge: number;
  tripDurationDays: number; // 365 for Super Visa
  preExistingConditionOption: 'none' | 'stable_90' | 'stable_120' | 'stable_180';
  voluntaryDeductible: number; // 0, 250, 500, 1000, 2500, 5000, 10000
  isSmoker: boolean;

  // Selected Riders per policy
  selectedRiders: Record<string, string[]>;
}

export interface QuoteBreakdown {
  policyId: string;
  policy: Policy;
  provider: Provider;
  
  primaryDailyRate: number;
  secondaryDailyRate: number;
  totalDailyRate: number;
  
  basePremium: number;
  preExistingLoading: number;
  companionDiscount: number; // 5% discount for 2 travelers
  deductibleDiscountPercent: number;
  deductibleSavingsAmount: number;
  ridersTotal: number;
  
  totalAnnualPremium: number; // Total for policy duration
  monthlyDepositAmount: number; // For monthly payment plan (typically 2-3 months downpayment)
  monthlyInstallmentAmount: number; // 10-12 monthly payments
  periodicPremium: number; // Active price based on paymentFrequency selection
  
  valueScore: number;
  claimSettlementScore: number;
  featuresScore: number;
  costEfficiencyScore: number;
  
  savingsVsHighest: number;
}

export interface InsuranceApiQuoteRequest {
  category: InsuranceCategory;
  coverageAmount: number;
  paymentFrequency: PaymentFrequency;
  destinationProvince: string;
  primaryAge: number;
  hasSecondaryTraveler: boolean;
  secondaryAge?: number;
  tripDurationDays: number;
  preExistingConditionOption: 'none' | 'stable_90' | 'stable_120' | 'stable_180';
  voluntaryDeductible: number;
  isSmoker: boolean;
}

export interface InsuranceApiResponse {
  requestId: string;
  status: 'success' | 'error';
  message?: string;
  timestamp: string;
  source: 'demo_engine' | 'carrier_api';
  parameters: InsuranceApiQuoteRequest;
  quotes: QuoteBreakdown[];
  latencyMs: number;
}

export interface ApiConfig {
  mode: 'demo' | 'live';
  endpointUrl: string;
  apiKey: string;
  timeoutMs: number;
}

