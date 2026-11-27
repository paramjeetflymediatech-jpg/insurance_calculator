import {
  CalculatorInputs,
  Currency,
  Policy,
  Provider,
  QuoteBreakdown
} from '../types/insurance';
import { CURRENCY_MAP } from '../data/providersData';
import { DemoQuoteGenerator } from './demoQuoteGenerator';

export class InsuranceCalculatorService {
  /**
   * Calculate quotes dynamically using the Demo Quote Engine
   */
  public static calculateAllQuotes(inputs: CalculatorInputs): QuoteBreakdown[] {
    return DemoQuoteGenerator.generateQuotes({
      category: inputs.category,
      coverageAmount: inputs.coverageAmount,
      paymentFrequency: inputs.paymentFrequency,
      destinationProvince: inputs.destinationProvince,
      primaryAge: inputs.primaryAge,
      hasSecondaryTraveler: inputs.hasSecondaryTraveler,
      secondaryAge: inputs.secondaryAge,
      tripDurationDays: inputs.tripDurationDays,
      preExistingConditionOption: inputs.preExistingConditionOption,
      voluntaryDeductible: inputs.voluntaryDeductible,
      isSmoker: inputs.isSmoker
    });
  }

  /**
   * Canadian Actuarial Calculation for a single policy
   */
  public static calculatePolicyQuote(
    policy: Policy,
    provider: Provider,
    inputs: CalculatorInputs
  ): QuoteBreakdown {
    // 1. Clamp Coverage to policy bounds
    const actualCoverage = Math.max(
      policy.minCoverage,
      Math.min(policy.maxCoverage, inputs.coverageAmount)
    );

    // 2. Determine Age Multiplier for Canadian Travel/Super Visa Bracket
    const getAgeFactor = (age: number): number => {
      if (age < 25) return 0.65;
      if (age <= 40) return 0.75;
      if (age <= 60) return 1.0;
      if (age <= 64) return 1.45;
      if (age <= 69) return 1.85;
      if (age <= 74) return 2.45;
      if (age <= 79) return 3.55;
      if (age <= 85) return 5.20;
      return 7.80; // 86+
    };

    const primaryAgeFactor = getAgeFactor(inputs.primaryAge);
    const secondaryAgeFactor = inputs.hasSecondaryTraveler ? getAgeFactor(inputs.secondaryAge) : 0;

    // 3. Pre-Existing Conditions Loading
    let preExistingFactor = 1.0;
    if (inputs.preExistingConditionOption === 'stable_90') {
      preExistingFactor = 1.22; // 22% loading for shortest 90-day stability
    } else if (inputs.preExistingConditionOption === 'stable_120') {
      preExistingFactor = 1.16; // 16% loading
    } else if (inputs.preExistingConditionOption === 'stable_180') {
      preExistingFactor = 1.10; // 10% loading for 180-day stability
    }

    // 4. Base Daily Rate per $1,000 Sum Insured
    const coverageThousands = actualCoverage / 1000;
    const baseUnitDaily = coverageThousands * policy.baseDailyRatePerThousand;

    const primaryDailyRate = baseUnitDaily * primaryAgeFactor * preExistingFactor;
    const secondaryDailyRate = inputs.hasSecondaryTraveler
      ? baseUnitDaily * secondaryAgeFactor * preExistingFactor
      : 0;

    const combinedDailyRate = primaryDailyRate + secondaryDailyRate;

    // 5. Trip Duration in Days (Super Visa = 365 days by IRCC law)
    const days = inputs.category === 'super_visa' ? 365 : Math.max(1, inputs.tripDurationDays);
    const unadjustedTotal = combinedDailyRate * days;

    // 6. Companion / Couple Discount (5% off when buying for 2 parents)
    const companionDiscount = inputs.hasSecondaryTraveler ? unadjustedTotal * 0.05 : 0;

    // 7. Deductible Discount Ladder
    // $0: 0%, $100: 3%, $250: 5%, $500: 10%, $1000: 15%, $2500: 20%, $5000: 30%, $10000: 40%
    let deductibleDiscountPercent = 0;
    const ded = inputs.voluntaryDeductible;
    if (ded >= 10000) deductibleDiscountPercent = 40;
    else if (ded >= 5000) deductibleDiscountPercent = 30;
    else if (ded >= 2500) deductibleDiscountPercent = 20;
    else if (ded >= 1000) deductibleDiscountPercent = 15;
    else if (ded >= 500) deductibleDiscountPercent = 10;
    else if (ded >= 250) deductibleDiscountPercent = 5;
    else if (ded >= 100) deductibleDiscountPercent = 3;

    const preDeductibleTotal = unadjustedTotal - companionDiscount;
    const deductibleSavingsAmount = (preDeductibleTotal * deductibleDiscountPercent) / 100;
    const afterDeductibleTotal = Math.max(100, preDeductibleTotal - deductibleSavingsAmount);

    // 8. Add-on Riders
    const policySelectedRiders = inputs.selectedRiders[policy.id] || [];
    let ridersTotal = 0;
    for (const rider of policy.availableRiders) {
      if (policySelectedRiders.includes(rider.id)) {
        if (rider.flatAnnualCost) {
          ridersTotal += rider.flatAnnualCost;
        } else if (rider.annualCostMultiplier) {
          ridersTotal += afterDeductibleTotal * rider.annualCostMultiplier;
        }
      }
    }

    const totalAnnualPremium = Math.round(afterDeductibleTotal + ridersTotal);

    // 9. Monthly Payment Financing Structure (Key Insure Horizons & Super Visa feature)
    // Deposit = 2 months prorated + $50 administration fee
    // Installments = 10 equal monthly payments
    const monthlyDepositAmount = Math.round((totalAnnualPremium / 12) * 2 + 50);
    const remainingToFinance = totalAnnualPremium - monthlyDepositAmount;
    const monthlyInstallmentAmount = Math.round(remainingToFinance / 10);

    const periodicPremium =
      inputs.paymentFrequency === 'monthly' && policy.monthlyPaymentSupported
        ? monthlyInstallmentAmount
        : totalAnnualPremium;

    // 10. Intelligent Value Score (0 - 100)
    // Benchmark cost efficiency + claim ratio + direct billing + stability length
    const claimSettlementScore = Math.min(100, (provider.claimSettlementRatio - 95) * 20); // 99% -> 80, 100% -> 100
    const benchmarkExpected = coverageThousands * policy.baseDailyRatePerThousand * days * 1.5;
    const costEfficiencyScore = Math.max(20, Math.min(100, (benchmarkExpected / Math.max(totalAnnualPremium, 1)) * 60));

    let featuresScore = 70;
    if (provider.directBillingAvailable) featuresScore += 10;
    if (provider.fullRefundOnVisaDenial) featuresScore += 10;
    if (policy.preExistingStabilityDays <= 120) featuresScore += 10;
    if (policy.monthlyPaymentSupported) featuresScore += 5;
    featuresScore = Math.min(100, featuresScore);

    const valueScore = Math.round(
      costEfficiencyScore * 0.35 +
      claimSettlementScore * 0.30 +
      featuresScore * 0.35
    );

    return {
      policyId: policy.id,
      policy,
      provider,
      primaryDailyRate: Number(primaryDailyRate.toFixed(2)),
      secondaryDailyRate: Number(secondaryDailyRate.toFixed(2)),
      totalDailyRate: Number(combinedDailyRate.toFixed(2)),
      basePremium: Math.round(unadjustedTotal),
      preExistingLoading: Math.round(unadjustedTotal * (preExistingFactor - 1)),
      companionDiscount: Math.round(companionDiscount),
      deductibleDiscountPercent,
      deductibleSavingsAmount: Math.round(deductibleSavingsAmount),
      ridersTotal: Math.round(ridersTotal),
      totalAnnualPremium,
      monthlyDepositAmount,
      monthlyInstallmentAmount,
      periodicPremium,
      valueScore,
      claimSettlementScore: Math.round(claimSettlementScore),
      featuresScore: Math.round(featuresScore),
      costEfficiencyScore: Math.round(costEfficiencyScore),
      savingsVsHighest: 0
    };
  }

  /**
   * Currency formatter helper with symbol and rate
   */
  public static formatCurrency(amount: number, currency: Currency): string {
    const config = CURRENCY_MAP[currency] || CURRENCY_MAP.CAD;
    const converted = amount * config.rateVsCAD;

    return new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-CA', {
      style: 'currency',
      currency: config.code,
      maximumFractionDigits: 0
    }).format(converted);
  }
}
