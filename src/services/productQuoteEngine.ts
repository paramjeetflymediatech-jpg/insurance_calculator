import { INSURANCE_PRODUCTS, getProduct } from '../data/insuranceProducts';
import { ProductId, ProductQuoteOption } from '../types/products';

const CARRIERS = {
  travel: [
    { provider: 'TuGo', mark: 'T', fit: 'Travel specialist' },
    { provider: 'Manulife', mark: 'M', fit: 'Broad plan choice' },
    { provider: 'Travelance', mark: 'Tr', fit: 'Flexible options' },
    { provider: '21st Century', mark: '21', fit: 'Pre-existing options' }
  ],
  life: [
    { provider: 'Manulife', mark: 'M', fit: 'Broad plan choice' },
    { provider: 'RBC Insurance', mark: 'RBC', fit: 'Flexible coverage' },
    { provider: 'Assumption Life', mark: 'A', fit: 'Personalized options' },
    { provider: 'Beneva', mark: 'B', fit: 'Canadian protection' }
  ],
  health: [
    { provider: 'Manulife', mark: 'M', fit: 'Broad plan choice' },
    { provider: 'GMS', mark: 'GMS', fit: 'Health coverage options' },
    { provider: 'RBC Insurance', mark: 'RBC', fit: 'Flexible coverage' },
    { provider: 'Beneva', mark: 'B', fit: 'Canadian protection' }
  ]
} as const;

const numeric = (answers: Record<string, string>, key: string, fallback: number) => {
  const value = Number(answers[key]);
  return Number.isFinite(value) && value > 0 ? value : fallback;
};

const ageFactor = (age: number) => {
  if (age < 25) return 0.72;
  if (age < 35) return 0.84;
  if (age < 45) return 1;
  if (age < 55) return 1.45;
  if (age < 65) return 2.35;
  if (age < 75) return 3.9;
  return 6.4;
};

/**
 * Produces illustrative comparison amounts for the local demo experience.
 * These values are not carrier rates or underwriting decisions.
 */
export const generateProductQuotes = (productId: ProductId, answers: Record<string, string>): ProductQuoteOption[] => {
  const product = getProduct(productId);
  if (!product) return [];

  const age = numeric(answers, 'age', 35);
  const coverage = numeric(answers, 'coverage', 100000);
  const smokerFactor = answers.smoker === 'yes' ? 1.55 : 1;
  const healthFactor = answers.health === 'complex' ? 1.45 : 1;
  const preExistingFactor = answers.preexisting === 'yes' ? 1.38 : 1;
  const deductibleFactor = 1 - Math.min(.25, numeric(answers, 'deductible', 0) / 10000);
  const group = CARRIERS[product.group];
  let monthlyBase: number;
  let totalBase: number;
  let priceLabel = 'Estimated monthly premium';
  let coverageLabel: string;
  let summary: string;

  if (product.group === 'travel') {
    const days = numeric(answers, 'days', productId === 'super_visa' ? 365 : 30);
    const durationMonths = Math.max(days / 30, 1);
    const dailyRatePerThousand = productId === 'travel' ? .22 : productId === 'student' ? .075 : .035;
    const secondAgeFactor = ageFactor(numeric(answers, 'age2', age));
    const travelerFactor = answers.travelers === '2' ? (ageFactor(age) + secondAgeFactor) * .95 / ageFactor(age) : 1;
    const destinationFactor = answers.destination === 'usa' ? 1.28 : answers.destination === 'worldwide' ? 1.12 : 1;
    const cancellationFactor = answers.tripCancellation === 'yes' ? 1.28 : 1;
    const medicalFactor = ageFactor(age) * preExistingFactor * destinationFactor * cancellationFactor;
    totalBase = Math.max(60, (coverage / 1000) * dailyRatePerThousand * days * medicalFactor * travelerFactor * deductibleFactor);
    monthlyBase = totalBase / durationMonths;
    priceLabel = productId === 'student' ? 'Estimated monthly premium' : 'Estimated trip total';
    const destinationName = answers.destination === 'usa'
      ? 'United States'
      : answers.destination === 'worldwide'
        ? 'worldwide'
        : 'within Canada';
    summary = productId === 'student'
      ? `${answers.months || 12}-month study term · ${answers.province || 'Canada'}`
      : productId === 'travel'
        ? `${days}-day trip · ${destinationName}`
        : `${days}-day visit · ${answers.province || 'Canada'}`;
    coverageLabel = `${coverage.toLocaleString('en-CA', { style: 'currency', currency: 'CAD', maximumFractionDigits: 0 })} emergency medical`;
    if (productId === 'student') {
      monthlyBase = Math.max(38, coverage / 100000 * 48 * ageFactor(age) * (answers.studyLevel === 'highschool' ? .92 : 1));
      totalBase = monthlyBase * numeric(answers, 'months', 12);
      summary = `${answers.months || 12}-month study term · ${answers.province || 'Canada'}`;
    }
  } else if (productId === 'health_dental') {
    const householdFactor = answers.household === '3' ? 2.35 : answers.household === '2' ? 1.72 : 1;
    const levelFactor = answers.planLevel === 'enhanced' ? 1.55 : answers.planLevel === 'core' ? .72 : 1;
    const prescriptionFactor = answers.prescriptions === 'regular' ? 1.12 : 1;
    monthlyBase = (answers.planLevel === 'enhanced' ? 152 : answers.planLevel === 'core' ? 72 : 105)
      * householdFactor * (0.75 + ageFactor(age) * .25) * levelFactor * prescriptionFactor;
    totalBase = monthlyBase * 12;
    coverageLabel = `${answers.planLevel || 'standard'} plan · ${answers.household === '3' ? 'family' : answers.household === '2' ? 'couple' : 'individual'}`;
    summary = `${answers.province || 'Canada'} · supplementary health benefits`;
  } else if (productId === 'disability') {
    const protectedIncome = numeric(answers, 'income', 6000) * numeric(answers, 'benefitPercent', 60) / 100;
    const occupationFactor = answers.occupation === 'high' ? 1.75 : answers.occupation === 'medium' ? 1.3 : 1;
    const waitFactor = numeric(answers, 'waitingPeriod', 90) === 30 ? 1.3 : numeric(answers, 'waitingPeriod', 90) === 120 ? .9 : 1;
    monthlyBase = protectedIncome * .018 * ageFactor(age) * occupationFactor * waitFactor;
    totalBase = monthlyBase * 12;
    coverageLabel = `About ${Math.round(protectedIncome).toLocaleString('en-CA', { style: 'currency', currency: 'CAD', maximumFractionDigits: 0 })}/month benefit`;
    summary = `${answers.waitingPeriod || 90}-day waiting period · ${answers.province || 'Canada'}`;
  } else {
    const units = coverage / 100000;
    const categoryRate: Record<string, number> = {
      term_life: 11, whole_life: 67, universal_life: 48, no_medical_life: 42,
      child_life: 10, critical_illness: 19
    };
    let productFactor = categoryRate[productId] || 15;
    if (productId === 'term_life') productFactor *= numeric(answers, 'term', 20) / 20;
    if (productId === 'critical_illness') productFactor *= numeric(answers, 'term', 20) / 20;
    if (productId === 'child_life') productFactor *= .85 * (0.8 + ageFactor(numeric(answers, 'parentAge', 35)) * .2);
    monthlyBase = Math.max(8, units * productFactor * ageFactor(age) * smokerFactor * healthFactor);
    totalBase = monthlyBase * 12;
    coverageLabel = `${coverage.toLocaleString('en-CA', { style: 'currency', currency: 'CAD', maximumFractionDigits: 0 })} benefit`;
    summary = `${answers.province || 'Canada'} · ${answers.term ? `${answers.term}-year term` : 'coverage estimate'}`;
  }

  const variation = [0.91, 1, 1.1, 1.22];
  const highlights = product.group === 'travel'
    ? ['Emergency medical benefits', '24/7 assistance services', 'Plan limits and exclusions apply']
    : product.group === 'life'
      ? ['Coverage matched to your selected amount', 'Options vary by eligibility', 'Medical underwriting may apply']
      : productId === 'disability'
        ? ['Income replacement options', 'Benefit periods vary by plan', 'Occupation and health affect eligibility']
        : ['Choose a benefit level that fits', 'Plan maximums and waiting periods vary', 'Eligibility and exclusions apply'];

  return group.map((carrier, index) => {
    const factor = variation[index];
    const monthlyEstimate = Math.max(8, Math.round(monthlyBase * factor));
    const totalEstimate = Math.max(monthlyEstimate, Math.round(totalBase * factor));
    return {
      id: `${productId}-${carrier.mark.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
      provider: carrier.provider,
      providerMark: carrier.mark,
      plan: `${product.shortName} coverage option`,
      summary,
      monthlyEstimate,
      totalEstimate,
      priceLabel,
      coverageLabel,
      highlights,
      fitLabel: carrier.fit,
      variation: factor
    };
  });
};

export const buildProductAnswersSummary = (productId: ProductId, answers: Record<string, string>) => {
  const product = INSURANCE_PRODUCTS.find((item) => item.id === productId);
  return product?.questions
    .filter((question) => answers[question.id] && (!question.showWhen || answers[question.showWhen.questionId] === question.showWhen.value))
    .map((question) => {
      const raw = answers[question.id];
      const option = question.options?.find((item) => item.value === raw);
      return `${question.label}: ${option?.label || raw}${question.suffix && !option ? ` ${question.suffix}` : ''}`;
    }) || [];
};
