import {
  InsuranceApiQuoteRequest,
  Policy,
  Provider,
  QuoteBreakdown
} from '../types/insurance';

/**
 * Dynamic Demo Quote Generator
 * Simulates the real insurance carrier / aggregator API response.
 * When the customer submits their parameters, this generator dynamically creates
 * realistic plans from Canadian underwriters (TuGo, Manulife, Travelance, Allianz, GMS, 21st Century)
 * without static hardcoding.
 */
export class DemoQuoteGenerator {
  public static generateQuotes(request: InsuranceApiQuoteRequest): QuoteBreakdown[] {
    const underwriters = this.getDemoUnderwriters(request.category);
    const quotes: QuoteBreakdown[] = [];

    // Age factor curve (Standard Canadian travel insurance age brackets)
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

    const primaryAgeFactor = getAgeFactor(request.primaryAge);
    const secondaryAgeFactor = request.hasSecondaryTraveler && request.secondaryAge
      ? getAgeFactor(request.secondaryAge)
      : 0;

    // Pre-existing condition loading
    let preExistingMultiplier = 1.0;
    if (request.preExistingConditionOption === 'stable_90') preExistingMultiplier = 1.22;
    else if (request.preExistingConditionOption === 'stable_120') preExistingMultiplier = 1.16;
    else if (request.preExistingConditionOption === 'stable_180') preExistingMultiplier = 1.10;

    // Deductible discount ladder
    let deductibleDiscountPercent = 0;
    const ded = request.voluntaryDeductible;
    if (ded >= 10000) deductibleDiscountPercent = 40;
    else if (ded >= 5000) deductibleDiscountPercent = 30;
    else if (ded >= 2500) deductibleDiscountPercent = 20;
    else if (ded >= 1000) deductibleDiscountPercent = 15;
    else if (ded >= 500) deductibleDiscountPercent = 10;
    else if (ded >= 250) deductibleDiscountPercent = 5;
    else if (ded >= 100) deductibleDiscountPercent = 3;

    const days = request.category === 'super_visa' ? 365 : Math.max(1, request.tripDurationDays);
    const coverageThousands = request.coverageAmount / 1000;

    underwriters.forEach((uw, index) => {
      // Dynamic variance per underwriter (+/- 5-15% natural market spread)
      const carrierVariance = 1.0 + (index - 2) * 0.045;
      const baseDailyRatePerThousand = uw.baseDailyRateUnit * carrierVariance;

      const baseUnitDaily = coverageThousands * baseDailyRatePerThousand;
      const primaryDaily = baseUnitDaily * primaryAgeFactor * preExistingMultiplier;
      const secondaryDaily = request.hasSecondaryTraveler
        ? baseUnitDaily * secondaryAgeFactor * preExistingMultiplier
        : 0;
      const combinedDaily = primaryDaily + secondaryDaily;

      const unadjustedTotal = combinedDaily * days;
      const companionDiscount = request.hasSecondaryTraveler ? unadjustedTotal * 0.05 : 0;
      const preDeductible = unadjustedTotal - companionDiscount;
      const deductibleSavings = (preDeductible * deductibleDiscountPercent) / 100;
      const totalAnnualPremium = Math.round(Math.max(100, preDeductible - deductibleSavings));

      // Monthly Payment Plan Financing calculation
      const monthlyDeposit = Math.round((totalAnnualPremium / 12) * 2 + 50);
      const monthlyInstallment = Math.round((totalAnnualPremium - monthlyDeposit) / 10);
      const periodicPremium =
        request.paymentFrequency === 'monthly' && uw.monthlyPaymentSupported
          ? monthlyInstallment
          : totalAnnualPremium;

      // Intelligent Value Score calculation
      const claimScore = Math.min(100, (uw.claimSettlementRatio - 95) * 20);
      const costEfficiencyScore = Math.max(20, Math.min(100, 85 - (index * 4)));
      const valueScore = Math.round(costEfficiencyScore * 0.4 + claimScore * 0.4 + (uw.directBillingAvailable ? 10 : 0) + 10);

      const policy: Policy = {
        id: `demo-plan-${uw.providerId}-${index}`,
        providerId: uw.providerId,
        name: uw.planName,
        category: request.category,
        tier: uw.tier,
        tagline: uw.tagline,
        badge: uw.badge,
        minCoverage: request.category === 'super_visa' ? 100000 : 25000,
        maxCoverage: request.category === 'super_visa' ? 1000000 : 500000,
        defaultCoverage: request.coverageAmount,
        baseDailyRatePerThousand,
        meetsIrccMandate: request.category === 'super_visa',
        hospitalRoomCover: uw.hospitalRoomCover,
        icuCoverageLimit: 'Up to Policy Maximum Limit',
        preExistingStabilityDays: uw.stabilityDays,
        preExistingCoverIncluded: request.preExistingConditionOption !== 'none',
        prescriptionDrugsLimit: uw.drugsLimit,
        repatriationOfRemainsLimit: uw.repatriationLimit,
        emergencyDentalLimit: uw.dentalLimit,
        ambulanceCoverLimit: 'Ground & Air Licensed Ambulance (100%)',
        sideTripsCovered: true,
        covid19Covered: true,
        followUpVisitsCovered: true,
        accidentalDeathLimit: uw.accidentalDeathLimit,
        deductiblesOffered: [0, 100, 250, 500, 1000, 2500, 5000, 10000],
        monthlyPaymentSupported: uw.monthlyPaymentSupported,
        availableRiders: [],
        keyHighlights: uw.highlights,
        exclusions: [
          `Medical conditions not stable in the ${uw.stabilityDays} days prior to departure`,
          'Elective cosmetic procedures and routine non-emergency doctor visits',
          'Traveling against the medical advice of a licensed physician'
        ],
        pros: uw.pros,
        cons: uw.cons
      };

      const provider: Provider = {
        id: uw.providerId,
        name: uw.providerName,
        shortName: uw.shortName,
        logo: uw.logo,
        badge: uw.providerBadge,
        brandColor: uw.brandColor,
        establishedYear: uw.establishedYear,
        claimSettlementRatio: uw.claimSettlementRatio,
        underwriter: uw.underwriter,
        networkHospitals: uw.networkHospitals,
        customerRating: uw.customerRating,
        reviewsCount: uw.reviewsCount,
        supportHours: '24/7 Canadian Emergency Assistance',
        headquarters: uw.headquarters,
        directBillingAvailable: uw.directBillingAvailable,
        irccApproved: request.category === 'super_visa',
        fullRefundOnVisaDenial: true
      };

      quotes.push({
        policyId: policy.id,
        policy,
        provider,
        primaryDailyRate: Number(primaryDaily.toFixed(2)),
        secondaryDailyRate: Number(secondaryDaily.toFixed(2)),
        totalDailyRate: Number(combinedDaily.toFixed(2)),
        basePremium: Math.round(unadjustedTotal),
        preExistingLoading: Math.round(unadjustedTotal * (preExistingMultiplier - 1)),
        companionDiscount: Math.round(companionDiscount),
        deductibleDiscountPercent,
        deductibleSavingsAmount: Math.round(deductibleSavings),
        ridersTotal: 0,
        totalAnnualPremium,
        monthlyDepositAmount: monthlyDeposit,
        monthlyInstallmentAmount: monthlyInstallment,
        periodicPremium,
        valueScore,
        claimSettlementScore: Math.round(claimScore),
        featuresScore: 85,
        costEfficiencyScore: Math.round(costEfficiencyScore),
        savingsVsHighest: 0
      });
    });

    const highestPremium = Math.max(...quotes.map((q) => q.totalAnnualPremium), 1);
    quotes.forEach((q) => {
      q.savingsVsHighest = Math.max(0, Math.round(highestPremium - q.totalAnnualPremium));
    });

    return quotes;
  }

  /**
   * Demo Underwriters Profile Generator
   */
  private static getDemoUnderwriters(category: string) {
    if (category === 'super_visa' || category === 'visitor') {
      return [
        {
          providerId: 'prov-tugo',
          providerName: 'TuGo Travel Insurance',
          shortName: 'TuGo',
          logo: '🍁',
          providerBadge: 'Canada #1 Super Visa Underwriter',
          brandColor: '#0E671B',
          establishedYear: 1964,
          claimSettlementRatio: 99.2,
          underwriter: 'Industrial Alliance Insurance and Financial Services Inc.',
          networkHospitals: 14200,
          customerRating: 4.9,
          reviewsCount: 38400,
          headquarters: 'Richmond, BC, Canada',
          directBillingAvailable: true,
          planName: 'TuGo Super Visa Platinum Care',
          tier: 'Comprehensive' as const,
          tagline: 'Canada’s most trusted Super Visa plan with direct hospital billing & 120-day stability',
          badge: 'Best Seller' as const,
          baseDailyRateUnit: 0.052,
          stabilityDays: 120,
          hospitalRoomCover: 'Semi-Private Hospital Room',
          drugsLimit: 10000,
          repatriationLimit: 25000,
          dentalLimit: 4000,
          accidentalDeathLimit: 25000,
          monthlyPaymentSupported: true,
          highlights: [
            '100% Meets IRCC Super Visa requirements (min $100k, 365 days, hospitalization & repatriation)',
            'Direct hospital billing across 14,200+ Canadian clinics (no out-of-pocket cash required)',
            '100% Full Money-Back Guarantee if Canadian visa is refused by IRCC'
          ],
          pros: [
            'Highest client satisfaction rating among Canadian brokers (4.9/5)',
            '24/7 bilingual claims coordinators directly coordinate hospital admission'
          ],
          cons: ['Slight premium loading for applicants 80 years or older']
        },
        {
          providerId: 'prov-travelance',
          providerName: 'Travelance Insurance',
          shortName: 'Travelance',
          logo: '🛡️',
          providerBadge: 'Best Monthly Payment Option',
          brandColor: '#1d4ed8',
          establishedYear: 2002,
          claimSettlementRatio: 98.6,
          underwriter: 'Berkley Insurance Company (Canadian Branch)',
          networkHospitals: 11800,
          customerRating: 4.7,
          reviewsCount: 24600,
          headquarters: 'Markham, ON, Canada',
          directBillingAvailable: true,
          planName: 'Travelance Premier Monthly Super Visa',
          tier: 'Standard' as const,
          tagline: 'Affordable family-first coverage with flexible monthly installment financing',
          badge: 'Popular' as const,
          baseDailyRateUnit: 0.048,
          stabilityDays: 180,
          hospitalRoomCover: 'Semi-Private Hospital Room',
          drugsLimit: 10000,
          repatriationLimit: 20000,
          dentalLimit: 3000,
          accidentalDeathLimit: 25000,
          monthlyPaymentSupported: true,
          highlights: [
            'Pay 2-month refundable deposit today + 10 convenient monthly payments',
            'Relieves family sponsors from large upfront annual payments',
            'Full visa rejection refund guarantee with official embassy refusal letter'
          ],
          pros: [
            'Easiest on household cashflow via monthly installment debits',
            'Competitive rates for age brackets 60-74'
          ],
          cons: ['Monthly installment schedule has a small administration fee']
        },
        {
          providerId: 'prov-21st',
          providerName: '21st Century Insurance (MSH)',
          shortName: '21st Century',
          logo: '⭐',
          providerBadge: 'Best For Pre-Existing Conditions',
          brandColor: '#d97706',
          establishedYear: 1979,
          claimSettlementRatio: 98.4,
          underwriter: 'Berkley Insurance Company',
          networkHospitals: 11200,
          customerRating: 4.6,
          reviewsCount: 17300,
          headquarters: 'Toronto, ON, Canada',
          directBillingAvailable: true,
          planName: '21st Century Enhanced 90-Day Pre-Existing',
          tier: 'Comprehensive' as const,
          tagline: 'Shortest 90-day stability window in Canada for parents with diabetes & BP',
          badge: 'Pre-Existing Recommended' as const,
          baseDailyRateUnit: 0.054,
          stabilityDays: 90,
          hospitalRoomCover: 'Semi-Private Room',
          drugsLimit: 10000,
          repatriationLimit: 20000,
          dentalLimit: 3500,
          accidentalDeathLimit: 25000,
          monthlyPaymentSupported: true,
          highlights: [
            'Shortest 90-day stability requirement for pre-existing medical conditions',
            'Covers controlled diabetes, blood pressure, and cholesterol',
            'No medical questionnaire needed for applicants under 69'
          ],
          pros: [
            'Best choice for parents with well-managed chronic health conditions',
            'Deductible discounts up to 40% for $10k deductible option'
          ],
          cons: ['Maximum sum insured is $300,000']
        },
        {
          providerId: 'prov-manulife',
          providerName: 'Manulife Financial',
          shortName: 'Manulife',
          logo: '🏢',
          providerBadge: 'Canada’s Largest Insurer',
          brandColor: '#059669',
          establishedYear: 1887,
          claimSettlementRatio: 99.5,
          underwriter: 'The Manufacturers Life Insurance Company',
          networkHospitals: 16500,
          customerRating: 4.8,
          reviewsCount: 52100,
          headquarters: 'Toronto, ON, Canada',
          directBillingAvailable: true,
          planName: 'Manulife Financial Super Visa Elite',
          tier: 'Elite' as const,
          tagline: 'Premium protection from Canada’s financial powerhouse with limits up to $1M',
          badge: 'Top Rated' as const,
          baseDailyRateUnit: 0.056,
          stabilityDays: 180,
          hospitalRoomCover: 'Standard Private or Semi-Private Room',
          drugsLimit: 15000,
          repatriationLimit: 30000,
          dentalLimit: 5000,
          accidentalDeathLimit: 50000,
          monthlyPaymentSupported: false,
          highlights: [
            'Backed by Canada’s largest financial underwriter (AAA solvency)',
            'Covers follow-up medical visits within 30 days of hospital discharge',
            'Higher coverage limits available up to $1,000,000'
          ],
          pros: [
            'Unmatched institutional reputation and capital strength',
            'High prescription drug limits up to $15,000'
          ],
          cons: ['Full upfront payment required (no monthly installment financing)']
        },
        {
          providerId: 'prov-allianz',
          providerName: 'Allianz Global Assistance',
          shortName: 'Allianz',
          logo: '🌐',
          providerBadge: 'Worldwide Assistance Network',
          brandColor: '#0284c7',
          establishedYear: 1890,
          claimSettlementRatio: 98.9,
          underwriter: 'Allianz Global Risks US Insurance Company',
          networkHospitals: 15400,
          customerRating: 4.7,
          reviewsCount: 41200,
          headquarters: 'Kitchener, ON, Canada',
          directBillingAvailable: true,
          planName: 'Allianz Global Super Visa Complete',
          tier: 'Elite' as const,
          tagline: 'Comprehensive international assistance with $0 deductible standard',
          badge: 'Zero Deductible Pick' as const,
          baseDailyRateUnit: 0.053,
          stabilityDays: 120,
          hospitalRoomCover: 'Standard Private Hospital Room',
          drugsLimit: 12500,
          repatriationLimit: 25000,
          dentalLimit: 4000,
          accidentalDeathLimit: 50000,
          monthlyPaymentSupported: false,
          highlights: [
            'Instant policy issuance with downloadable IRCC compliance certificate',
            'Direct hospital billing in all major Canadian provinces',
            'Full $50,000 Accidental Demise benefit included in base policy'
          ],
          pros: [
            'Multilingual 24/7 global dispatch assistance',
            'Side-trips to the United States and worldwide covered'
          ],
          cons: ['Upfront payment only']
        },
        {
          providerId: 'prov-gms',
          providerName: 'GMS (Group Medical Services)',
          shortName: 'GMS',
          logo: '🏥',
          providerBadge: 'Canadian Non-Profit Health Carrier',
          brandColor: '#7c3aed',
          establishedYear: 1949,
          claimSettlementRatio: 99.1,
          underwriter: 'Group Medical Services Canada',
          networkHospitals: 12900,
          customerRating: 4.8,
          reviewsCount: 19800,
          headquarters: 'Regina, SK, Canada',
          directBillingAvailable: true,
          planName: 'GMS Super Visa Immigrant Care',
          tier: 'Standard' as const,
          tagline: 'Community non-profit healthcare coverage with pro-rated early return refunds',
          badge: 'Lowest Price' as const,
          baseDailyRateUnit: 0.046,
          stabilityDays: 180,
          hospitalRoomCover: 'Semi-Private Hospital Room',
          drugsLimit: 8000,
          repatriationLimit: 20000,
          dentalLimit: 2500,
          accidentalDeathLimit: 20000,
          monthlyPaymentSupported: false,
          highlights: [
            'Competitive rates for visitors and permanent residents awaiting provincial cards',
            'Pro-rated refund for unused days if visitor leaves Canada early with no claims',
            'Direct hospital billing across Western Canada, Ontario, and Quebec'
          ],
          pros: [
            'Most economical base rate in its category',
            'Pro-rated refunds on early departure'
          ],
          cons: ['Maximum coverage capped at $150,000']
        }
      ];
    }

    // Default Fallback for other categories (travel, life, health)
    return [
      {
        providerId: 'prov-tugo',
        providerName: 'TuGo Insurance',
        shortName: 'TuGo',
        logo: '🍁',
        providerBadge: 'Top Canadian Underwriter',
        brandColor: '#0E671B',
        establishedYear: 1964,
        claimSettlementRatio: 99.2,
        underwriter: 'Industrial Alliance Insurance',
        networkHospitals: 14200,
        customerRating: 4.9,
        reviewsCount: 38400,
        headquarters: 'Richmond, BC, Canada',
        directBillingAvailable: true,
        planName: 'TuGo Comprehensive Protection',
        tier: 'Comprehensive' as const,
        tagline: 'Premier Canadian emergency and travel coverage',
        badge: 'Best Seller' as const,
        baseDailyRateUnit: 0.0035,
        stabilityDays: 90,
        hospitalRoomCover: 'Private Hospital Room',
        drugsLimit: 10000,
        repatriationLimit: 25000,
        dentalLimit: 4000,
        accidentalDeathLimit: 50000,
        monthlyPaymentSupported: true,
        highlights: ['Canadian hospital direct billing', 'Worldwide coverage options'],
        pros: ['Fast digital claims', '24/7 support'],
        cons: ['Standard policy terms apply']
      },
      {
        providerId: 'prov-manulife',
        providerName: 'Manulife Financial',
        shortName: 'Manulife',
        logo: '🏢',
        providerBadge: 'Canada’s Largest Carrier',
        brandColor: '#059669',
        establishedYear: 1887,
        claimSettlementRatio: 99.5,
        underwriter: 'The Manufacturers Life Insurance Company',
        networkHospitals: 16500,
        customerRating: 4.8,
        reviewsCount: 52100,
        headquarters: 'Toronto, ON, Canada',
        directBillingAvailable: true,
        planName: 'Manulife Advantage Plan',
        tier: 'Elite' as const,
        tagline: 'Guaranteed protection with high coverage limits',
        badge: 'Top Rated' as const,
        baseDailyRateUnit: 0.0038,
        stabilityDays: 180,
        hospitalRoomCover: 'Private Room',
        drugsLimit: 15000,
        repatriationLimit: 30000,
        dentalLimit: 5000,
        accidentalDeathLimit: 50000,
        monthlyPaymentSupported: false,
        highlights: ['High coverage options', 'Institutional security'],
        pros: ['Top solvency ratio', 'Comprehensive benefits'],
        cons: ['Full upfront payment']
      }
    ];
  }
}
