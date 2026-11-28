import { INSURANCE_PRODUCTS, getProduct } from '../data/insuranceProducts';
import { ProductId, ProductQuoteOption } from '../types/products';

interface CarrierConfig {
  provider: string;
  mark: string;
  plan: string;
  underwriter: string;
  fit: string;
  variation: number;
  monthlyAvailable?: boolean;
  irccApproved?: boolean;
  highlights?: string[];
}

const SUPER_VISA_CARRIERS: CarrierConfig[] = [
  {
    provider: 'Travelance',
    mark: 'Tr',
    plan: 'Premier Super Visa Plan',
    underwriter: 'Berkley Insurance Company',
    fit: 'Best monthly payment option · $0 deductible available',
    variation: 0.94,
    monthlyAvailable: true,
    irccApproved: true,
    highlights: [
      'Direct billing to hospitals across all Canadian provinces',
      'Stable pre-existing conditions covered (120-day stability)',
      'Emergency ambulance, ICU & diagnostic testing included',
      'Full refund if Super Visa is refused by IRCC'
    ]
  },
  {
    provider: 'TuGo',
    mark: 'T',
    plan: 'Super Visa Comprehensive Plan',
    underwriter: 'Industrial Alliance Insurance',
    fit: 'Canada’s #1 Super Visa underwriter · 24/7 Canadian claims',
    variation: 1.02,
    monthlyAvailable: true,
    irccApproved: true,
    highlights: [
      'Direct hospital payment network nationwide in Canada',
      'Prescription drugs & doctor consultations covered',
      'COVID-19 treatment & emergency healthcare included',
      '100% refund guarantee upon visa refusal with official letter'
    ]
  },
  {
    provider: '21st Century',
    mark: '21',
    plan: 'Enhanced Super Visa Plan',
    underwriter: 'Manulife Financial / Berkley',
    fit: 'Top recommendation for stable pre-existing conditions',
    variation: 0.98,
    monthlyAvailable: true,
    irccApproved: true,
    highlights: [
      'Flexible pre-existing stability period options (120/180 days)',
      'Walk-in clinic and emergency outpatient services covered',
      'Emergency dental pain relief and accidental tooth repair',
      'Side trips to the USA and international transit included'
    ]
  },
  {
    provider: 'Destination Canada',
    mark: 'DC',
    plan: 'Destination Super Visa Medical',
    underwriter: 'The Co-operators Life Insurance Company',
    fit: 'Underwritten by The Co-operators · Fast claims settlement',
    variation: 0.96,
    monthlyAvailable: true,
    irccApproved: true,
    highlights: [
      'Backed by Canadian mutual insurer The Co-operators',
      'Emergency medical air evacuation & repatriation coverage',
      'Prescription medications up to 30-day emergency supply',
      'Complies with all IRCC Super Visa entry requirements'
    ]
  },
  {
    provider: 'Allianz Global Assistance',
    mark: 'AZ',
    plan: 'Allianz Super Visa Medical',
    underwriter: 'Allianz Global Risks US Insurance',
    fit: 'Worldwide network · Up to $1M coverage options',
    variation: 1.06,
    monthlyAvailable: false,
    irccApproved: true,
    highlights: [
      'Direct care coordination across major Canadian hospitals',
      '24/7 multilingual emergency assistance hotline',
      'Emergency return home and family bedside attendance',
      'Zero deductible option available on all coverage levels'
    ]
  },
  {
    provider: 'GMS (Group Medical Services)',
    mark: 'GMS',
    plan: 'Immigrants & Visitors Super Visa',
    underwriter: 'Group Medical Services Canada',
    fit: 'Regina-based non-profit Canadian health carrier',
    variation: 0.99,
    monthlyAvailable: false,
    irccApproved: true,
    highlights: [
      'Direct billing available at major Canadian medical centers',
      'Coverage extends to side trips outside Canada',
      'In-hospital medical care, surgery & anesthesia included',
      'Fast online and mobile claim submission portal'
    ]
  },
  {
    provider: 'Trustone / Ingle',
    mark: 'TS',
    plan: 'Trustone Association Plus',
    underwriter: 'Berkley Insurance Company',
    fit: 'Popular budget-friendly monthly installment plan',
    variation: 0.92,
    monthlyAvailable: true,
    irccApproved: true,
    highlights: [
      'Affordable initial deposit with monthly payment option',
      'Covers emergency illness & accidental bodily injury',
      'Trip break allowed without canceling the policy',
      'Meets all IRCC Super Visa entry guidelines'
    ]
  },
  {
    provider: 'MSH International',
    mark: 'MSH',
    plan: 'Discover Canada Super Visa Plan',
    underwriter: 'MSH Americas (Calgary / Toronto)',
    fit: 'International visitor specialist · Comprehensive ICU',
    variation: 0.97,
    monthlyAvailable: true,
    irccApproved: true,
    highlights: [
      'Tailored specifically for visiting parents and grandparents',
      'Hospital accommodation & intensive care covered up to limit',
      'Family bedside visit reimbursement if hospitalized',
      'Digital direct billing claim access'
    ]
  },
  {
    provider: 'Travelshield',
    mark: 'TSH',
    plan: 'Starr Super Visa Protection',
    underwriter: 'Starr Insurance & Reinsurance Limited',
    fit: 'Underwritten by Starr · High limits & low deductibles',
    variation: 0.95,
    monthlyAvailable: true,
    irccApproved: true,
    highlights: [
      'Emergency hospitalization, surgery & physician visits',
      'Prescription drugs & ground ambulance included',
      'Accidental death & dismemberment benefit',
      '100% refundable prior to effective coverage start date'
    ]
  },
  {
    provider: 'Manulife Financial',
    mark: 'M',
    plan: 'Manulife Enhanced VTC Plan',
    underwriter: 'The Manufacturers Life Insurance Company',
    fit: 'Canada’s largest life & medical insurer',
    variation: 1.09,
    monthlyAvailable: false,
    irccApproved: true,
    highlights: [
      'Backed by Canada’s largest financial institution',
      'Direct billing and 24/7 priority emergency support',
      'Accidental dental coverage and diagnostic lab tests',
      'Seamless policy extensions if family stay is prolonged'
    ]
  }
];

const VISITORS_CARRIERS: CarrierConfig[] = [
  { provider: 'Travelance', mark: 'Tr', plan: 'Essential Visitors Plan', underwriter: 'Berkley Insurance Company', fit: 'Popular flexible day rates · $0 deductible', variation: 0.94, highlights: ['Emergency medical hospitalization & doctor care', 'Direct billing across major Canadian clinics', 'Walk-in clinic and emergency outpatient visits', 'Full refund before policy start date'] },
  { provider: 'TuGo', mark: 'T', plan: 'Visitors to Canada Plan', underwriter: 'Industrial Alliance', fit: 'Canada’s #1 visitor underwriter · Comprehensive', variation: 1.02, highlights: ['Direct billing across all Canadian provinces', 'Emergency dental & ambulance services', 'Prescription drugs up to $10,000 limit', 'COVID-19 and accidental injury covered'] },
  { provider: '21st Century', mark: '21', plan: 'Basic Visitors Plan', underwriter: 'Manulife / Berkley', fit: 'Top pre-existing conditions stability options', variation: 0.97, highlights: ['Flexible stability periods for chronic health conditions', 'Emergency medical treatment & physician visits', 'Side trips outside Canada covered', 'Fast digital policy delivery'] },
  { provider: 'Destination Canada', mark: 'DC', plan: 'Destination Visitors Plan', underwriter: 'The Co-operators', fit: 'Underwritten by The Co-operators · Affordable', variation: 0.96, highlights: ['Emergency hospitalization and ICU care', 'Prescription drugs & diagnostic lab imaging', 'Air evacuation and return of remains', 'Coverage starts upon arrival in Canada'] },
  { provider: 'Allianz Global Assistance', mark: 'AZ', plan: 'Visitors Medical Care', underwriter: 'Allianz Global Risks', fit: 'Worldwide network · 24/7 emergency response', variation: 1.05, highlights: ['Direct hospital coordination nationwide', '24/7 assistance team in English & French', 'Emergency return home benefit included', 'No deductible options available'] },
  { provider: 'GMS (Group Medical Services)', mark: 'GMS', plan: 'Visitors Medical Plan', underwriter: 'Group Medical Services', fit: 'Non-profit Canadian insurer · Fast claims app', variation: 0.99, highlights: ['Direct pay to Canadian hospitals and physicians', 'Covers unexpected medical emergencies', 'Prescription drugs & ambulance included', 'Fast online claim submission'] },
  { provider: 'Travcare', mark: 'TC', plan: 'Comprehensive Visitors Plan', underwriter: 'Berkley Insurance Company', fit: 'Budget-friendly protection · Instant issuance', variation: 0.93, highlights: ['Emergency outpatient and walk-in clinic care', 'Hospital accommodation up to chosen limit', 'Paramedical services (physio, chiro) covered', 'Instant digital policy certificate'] }
];

const STUDENT_CARRIERS: CarrierConfig[] = [
  { provider: 'Allianz Global Assistance', mark: 'AZ', plan: 'International Student Plan Plus', underwriter: 'Allianz Global Risks', fit: 'Preferred by Canadian universities & colleges', variation: 0.96, highlights: ['Meets all Canadian university & college requirements', 'Emergency medical, mental health & counseling', 'Annual eye exam & emergency dental benefits', 'Prescription drugs & diagnostic testing included'] },
  { provider: 'TuGo', mark: 'T', plan: 'Student Health Protection', underwriter: 'Industrial Alliance', fit: 'Direct billing at campus & city clinics', variation: 1.02, highlights: ['Direct payment at campus and Canadian clinics', 'Mental wellness, paramedical & physio included', 'Accidental dental and corrective surgery', 'Side trips during school breaks covered'] },
  { provider: 'MSH International', mark: 'MSH', plan: 'Student Platinum Plan', underwriter: 'MSH Americas', fit: 'Comprehensive coverage · Low deductibles', variation: 0.98, highlights: ['Extensive coverage for academic year or semester', 'Hospitalization, ICU & physician visits covered', 'Prescription drugs & vaccine coverage options', 'Multilingual 24/7 student emergency line'] },
  { provider: 'Travelance', mark: 'Tr', plan: 'Student Standard Plan', underwriter: 'Berkley Insurance', fit: 'Budget-friendly student protection', variation: 0.93, highlights: ['Emergency medical hospitalization & clinic visits', 'Accidental bodily injury & ambulance transport', 'Emergency dental pain relief included', 'Policy valid for up to 365 days with extension'] },
  { provider: 'Destination Canada', mark: 'DC', plan: 'Student Inbound Health', underwriter: 'The Co-operators', fit: 'Underwritten by The Co-operators', variation: 0.97, highlights: ['Full emergency healthcare across Canada', 'Medical evacuation & family visit allowance', 'Diagnostic X-rays, ultrasounds & laboratory tests', 'Fast online policy renewal'] },
  { provider: 'Manulife Financial', mark: 'M', plan: 'Inbound Student Plan', underwriter: 'The Manufacturers Life', fit: 'Canada’s leading health insurer', variation: 1.05, highlights: ['Nationwide direct billing provider network', 'Emergency medical, doctor visits & prescription drugs', 'Tutorial services if hospitalized during term', 'COVID-19 treatment and hospital stay included'] }
];

const TRAVEL_CARRIERS: CarrierConfig[] = [
  { provider: 'TuGo', mark: 'T', plan: 'Worldwide Travel Medical', underwriter: 'Industrial Alliance', fit: 'Canada’s #1 travel medical specialist', variation: 1.0, highlights: ['Emergency medical up to $10,000,000 CAD', 'COVID-19 medical coverage included', '24/7 Canadian emergency assistance line', 'Optional trip cancellation and baggage add-ons'] },
  { provider: 'Allianz Global Assistance', mark: 'AZ', plan: 'Classic Travel Care', underwriter: 'Allianz Global Risks', fit: 'Worldwide assistance in over 70 countries', variation: 1.05, highlights: ['Comprehensive emergency hospital & doctor coverage', 'Emergency medical transportation and repatriation', 'Dental emergency and prescription drug benefits', 'Direct billing where available abroad'] },
  { provider: 'Manulife Financial', mark: 'M', plan: 'Global Travel Protection', underwriter: 'The Manufacturers Life', fit: 'Canada’s largest life & medical insurer', variation: 1.08, highlights: ['Up to $10M emergency medical coverage', '24/7 worldwide emergency medical assistance', 'Hospitalization, ambulance & physician visits', 'Trip interruption & travel delay protection'] },
  { provider: 'Blue Cross Canada', mark: 'BC', plan: 'Travel Emergency Medical', underwriter: 'Canassurance / Blue Cross', fit: 'Canada’s most recognized health brand', variation: 0.98, highlights: ['Emergency hospital & medical expenses abroad', '24/7 assistance team coordinating care', 'No medical questionnaire for eligible ages', 'Emergency return to Canada assistance'] },
  { provider: 'GMS (Group Medical Services)', mark: 'GMS', plan: 'Travel Star Emergency', underwriter: 'Group Medical Services', fit: 'Flexible deductible discounts & family rates', variation: 0.95, highlights: ['Coverage for unexpected medical emergencies', 'Deductible savings up to 50%', 'Emergency dental & paramedical treatments', 'Easy online claims processing'] }
];

const LIFE_CARRIERS: CarrierConfig[] = [
  { provider: 'Manulife Financial', mark: 'M', plan: 'Family Life Protection', underwriter: 'The Manufacturers Life Insurance Company', fit: 'Canada’s largest insurer · High financial strength', variation: 1.02, highlights: ['Guaranteed level premiums for policy term', 'Convertible to permanent life insurance without exam', 'Living benefit advance in case of terminal illness', 'Fast digital application with instant decisions'] },
  { provider: 'Canada Life', mark: 'CL', plan: 'My Term Life Plan', underwriter: 'The Canada Life Assurance Company', fit: 'Canada’s oldest insurer (Est. 1847) · Outstanding stability', variation: 0.98, highlights: ['Guaranteed death benefit paid tax-free to family', 'Flexible terms from 10 to 30 years', 'Disability waiver of premium option available', 'Comprehensive underwriting with competitive rates'] },
  { provider: 'Sun Life Financial', mark: 'SL', plan: 'SunTerm Life Insurance', underwriter: 'Sun Life Assurance Company of Canada', fit: 'Top tier Canadian brand · Flexible conversion options', variation: 1.05, highlights: ['Guaranteed level death benefit', 'Renewable and convertible to age 75', 'Optional child term protection rider', 'Trusted Canadian household insurer since 1865'] },
  { provider: 'RBC Insurance', mark: 'RBC', plan: 'YourTerm Protection', underwriter: 'RBC Life Insurance Company', fit: 'Backed by Royal Bank of Canada · Streamlined issue', variation: 0.97, highlights: ['Backed by Canada’s largest financial institution', 'Pick your exact term between 10 and 40 years', 'Option to convert to permanent coverage later', 'Quick simplified issue for qualified applicants'] },
  { provider: 'Beneva', mark: 'B', plan: 'Flexi-Term Life Plan', underwriter: 'Beneva (La Capitale + SSQ)', fit: 'Largest Canadian mutual insurer · Competitive premiums', variation: 0.94, highlights: ['Very competitive non-smoker rates', 'Guaranteed premium schedule for term duration', 'Accidental death and dismemberment rider', 'Flexible multi-coverage household discount'] },
  { provider: 'Industrial Alliance', mark: 'iA', plan: 'Pick-A-Term Life', underwriter: 'Industrial Alliance Insurance (iA Financial)', fit: 'Custom tailored terms · Leading family coverage', variation: 0.96, highlights: ['Tailor coverage to your mortgage or family milestones', 'High non-medical limits for healthy applicants', 'Extreme disability benefit rider included', 'Guaranteed tax-free lump-sum payout'] },
  { provider: 'Assumption Life', mark: 'A', plan: 'FlexTerm Life Option', underwriter: 'Assumption Mutual Life', fit: 'Personalized underwriting · Simplified health questions', variation: 0.99, highlights: ['Simplified issue without fluids or paramedical exams', 'Quick approvals within 48 to 72 hours', 'Convertible to permanent whole life', 'Competitive rates across all age brackets'] },
  { provider: 'Equitable Life', mark: 'EQ', plan: 'Equimax Protection', underwriter: 'The Equitable Life Insurance Company of Canada', fit: 'Canadian mutual insurer dedicated to policyholders', variation: 1.01, highlights: ['100% mutual company owned by policyholders', 'Strong history of dividend and cash-value growth', 'Guaranteed level premiums throughout the policy', 'Optional critical illness protection rider'] }
];

const HEALTH_CARRIERS: CarrierConfig[] = [
  { provider: 'Manulife Financial', mark: 'M', plan: 'CoverMe Health & Dental', underwriter: 'The Manufacturers Life Insurance Company', fit: 'Canada’s #1 individual health plan choice', variation: 1.02, highlights: ['Prescription drugs, dental checkups & cleanings', 'Vision care, eye exams & prescription glasses', 'Paramedical: massage, physiotherapy & chiro', 'Travel emergency medical benefits included'] },
  { provider: 'GMS (Group Medical Services)', mark: 'GMS', plan: 'Personal Health & Dental', underwriter: 'Group Medical Services Canada', fit: 'Regina-based health specialist · Fast direct pay', variation: 0.95, highlights: ['Direct pay card accepted by dentists & pharmacies', 'Prescription drug coverage up to chosen tier', 'Dental care: basic, major & orthodontic options', 'Hospital cash and ambulance transport coverage'] },
  { provider: 'Blue Cross Canada', mark: 'BC', plan: 'Elements Health & Dental', underwriter: 'Canadian Association of Blue Cross Plans', fit: 'Most widely recognized Canadian health card', variation: 0.98, highlights: ['Electronic pay-direct card at 99% of Canadian pharmacies', 'Comprehensive dental preventive and basic care', 'Specialist consultations and medical equipment', 'No waiting period on core preventative benefits'] },
  { provider: 'Sun Life Financial', mark: 'SL', plan: 'Personal Health Plan', underwriter: 'Sun Life Assurance Company of Canada', fit: 'Comprehensive coverage · Digital Lumino health app', variation: 1.05, highlights: ['Digital claims submission via Lumino Health app', 'Prescription drug and dental maintenance', 'Psychological, counseling & paramedical coverage', 'Access to virtual doctors and second medical opinions'] },
  { provider: 'Canada Life', mark: 'CL', plan: 'Freedom to Choose Health', underwriter: 'The Canada Life Assurance Company', fit: 'Guaranteed acceptance options available', variation: 1.01, highlights: ['Guaranteed acceptance options with no medical exam', 'Prescription medication coverage with direct pay', 'Vision care, chiropractic, and orthopedic appliances', 'Emergency medical coverage outside your home province'] },
  { provider: 'RBC Insurance', mark: 'RBC', plan: 'Professional Disability & Health', underwriter: 'RBC Life Insurance Company', fit: 'Premier income replacement for professionals', variation: 0.99, highlights: ['Monthly tax-free income replacement if unable to work', 'Own-occupation definition of disability options', 'Cost of living adjustment (COLA) protection', 'Future insurability guaranteed increase options'] },
  { provider: 'Beneva', mark: 'B', plan: 'Integrated Health & Critical Illness', underwriter: 'Beneva Insurance', fit: 'Comprehensive mutual protection package', variation: 0.94, highlights: ['Tax-free lump sum payment upon diagnosis of condition', 'Supplementary dental & health benefit options', 'Covers cancer, heart attack, stroke & 20+ conditions', 'Return of premium rider if no claim occurs'] }
];

const numeric = (answers: Record<string, string>, key: string, fallback: number) => {
  const value = Number(answers[key]);
  return Number.isFinite(value) && value > 0 ? value : fallback;
};

const ageFactor = (age: number) => {
  if (age < 25) return 0.68;
  if (age < 35) return 0.80;
  if (age < 45) return 0.96;
  if (age < 55) return 1.35;
  if (age < 60) return 1.85;
  if (age < 65) return 2.45;
  if (age < 70) return 3.40;
  if (age < 75) return 4.90;
  if (age < 80) return 7.20;
  return 10.50;
};

export const generateProductQuotes = (productId: ProductId, answers: Record<string, string>): ProductQuoteOption[] => {
  const product = getProduct(productId);
  if (!product) return [];

  const primaryAge = numeric(answers, 'age', productId === 'super_visa' ? 60 : 35);
  const secondaryAge = numeric(answers, 'age2', productId === 'super_visa' ? 55 : 35);
  const isCouple = answers.travelers === '2';
  const coverage = numeric(answers, 'coverage', productId === 'super_visa' ? 100000 : 100000);
  const smokerFactor = answers.smoker === 'yes' ? 1.55 : 1;
  const healthFactor = answers.health === 'complex' ? 1.45 : 1;
  const preExistingFactor = answers.preexisting === 'yes' ? 1.25 : 1;

  // Deductible discount calculation
  const deductibleVal = numeric(answers, 'deductible', 0);
  let deductibleDiscount = 0;
  if (deductibleVal >= 10000) deductibleDiscount = 0.40;
  else if (deductibleVal >= 5000) deductibleDiscount = 0.30;
  else if (deductibleVal >= 2500) deductibleDiscount = 0.20;
  else if (deductibleVal >= 1000) deductibleDiscount = 0.15;
  else if (deductibleVal >= 500) deductibleDiscount = 0.08;
  else if (deductibleVal >= 100) deductibleDiscount = 0.03;
  const deductibleFactor = 1 - deductibleDiscount;

  let carriers: CarrierConfig[];
  let monthlyBase: number;
  let totalBase: number;
  let priceLabel = 'Estimated monthly premium';
  let coverageLabel = `${coverage.toLocaleString('en-CA', { style: 'currency', currency: 'CAD', maximumFractionDigits: 0 })} emergency medical`;
  let summary = '';

  if (productId === 'super_visa') {
    carriers = SUPER_VISA_CARRIERS;
    const days = 365;
    // Standard Canadian Super Visa daily baseline per $1000 coverage
    const dailyBaseRatePerK = 0.040;
    const p1Daily = (coverage / 1000) * dailyBaseRatePerK * ageFactor(primaryAge) * preExistingFactor * deductibleFactor;
    const p2Daily = isCouple ? (coverage / 1000) * dailyBaseRatePerK * ageFactor(secondaryAge) * preExistingFactor * deductibleFactor : 0;
    const coupleDiscount = isCouple ? 0.95 : 1.0;
    const totalDaily = (p1Daily + p2Daily) * coupleDiscount;

    totalBase = Math.max(700, Math.round(totalDaily * days));
    monthlyBase = Math.max(65, Math.round(totalBase / 12));
    priceLabel = isCouple ? 'Estimated monthly payment (2 applicants)' : 'Estimated monthly payment';

    summary = isCouple
      ? `365-day Super Visa · ${answers.province || 'AB'} · 2 visitors (ages ${primaryAge} & ${secondaryAge}) · $${deductibleVal} deductible · IRCC Approved`
      : `365-day Super Visa · ${answers.province || 'AB'} · Visitor age ${primaryAge} · $${deductibleVal} deductible · IRCC Approved`;
  } else if (productId === 'visitors_to_canada' || (product.group === 'travel' && productId !== 'student' && productId !== 'travel')) {
    carriers = VISITORS_CARRIERS;
    const days = numeric(answers, 'days', 60);
    const durationMonths = Math.max(days / 30, 1);
    const dailyBaseRatePerK = 0.038;
    totalBase = Math.max(50, (coverage / 1000) * dailyBaseRatePerK * days * ageFactor(primaryAge) * preExistingFactor * deductibleFactor);
    monthlyBase = totalBase / durationMonths;
    priceLabel = 'Estimated trip total';
    summary = `${days}-day visit · ${answers.province || 'Canada'} · Age ${primaryAge}`;
  } else if (productId === 'travel') {
    carriers = TRAVEL_CARRIERS;
    const days = numeric(answers, 'days', 14);
    const destinationFactor = answers.destination === 'usa' ? 1.35 : answers.destination === 'worldwide' ? 1.15 : 1.0;
    const cancellationFactor = answers.tripCancellation === 'yes' ? 1.30 : 1.0;
    totalBase = Math.max(45, (coverage / 1000) * 0.22 * days * ageFactor(primaryAge) * destinationFactor * cancellationFactor);
    monthlyBase = totalBase;
    priceLabel = 'Estimated trip total';
    const destName = answers.destination === 'usa' ? 'United States' : answers.destination === 'worldwide' ? 'worldwide' : 'within Canada';
    summary = `${days}-day trip · ${destName} · Departure date: ${answers.startDate || 'upcoming'}`;
  } else if (productId === 'student') {
    carriers = STUDENT_CARRIERS;
    const months = numeric(answers, 'months', 12);
    monthlyBase = Math.max(42, (coverage / 100000) * 52 * ageFactor(primaryAge) * (answers.studyLevel === 'highschool' ? 0.92 : 1.0));
    totalBase = monthlyBase * months;
    priceLabel = 'Estimated monthly premium';
    summary = `${months}-month study term · ${answers.province || 'Canada'} · Student age ${primaryAge}`;
  } else if (productId === 'health_dental') {
    carriers = HEALTH_CARRIERS;
    const householdFactor = answers.household === '3' ? 2.35 : answers.household === '2' ? 1.72 : 1.0;
    const levelFactor = answers.planLevel === 'enhanced' ? 1.55 : answers.planLevel === 'core' ? 0.72 : 1.0;
    const rxFactor = answers.prescriptions === 'regular' ? 1.15 : 1.0;
    monthlyBase = (answers.planLevel === 'enhanced' ? 155 : answers.planLevel === 'core' ? 75 : 108)
      * householdFactor * (0.75 + ageFactor(primaryAge) * 0.25) * levelFactor * rxFactor;
    totalBase = monthlyBase * 12;
    coverageLabel = `${answers.planLevel || 'standard'} plan · ${answers.household === '3' ? 'family' : answers.household === '2' ? 'couple' : 'individual'}`;
    summary = `${answers.province || 'Canada'} · supplementary health & dental benefits`;
  } else if (productId === 'disability') {
    carriers = HEALTH_CARRIERS.filter((c) => c.provider === 'RBC Insurance' || c.provider === 'Manulife Financial' || c.provider === 'Canada Life' || c.provider === 'Beneva');
    const protectedIncome = numeric(answers, 'income', 6000) * (numeric(answers, 'benefitPercent', 60) / 100);
    const occupationFactor = answers.occupation === 'high' ? 1.75 : answers.occupation === 'medium' ? 1.30 : 1.0;
    const waitFactor = numeric(answers, 'waitingPeriod', 90) === 30 ? 1.30 : numeric(answers, 'waitingPeriod', 90) === 120 ? 0.90 : 1.0;
    monthlyBase = protectedIncome * 0.018 * ageFactor(primaryAge) * occupationFactor * waitFactor;
    totalBase = monthlyBase * 12;
    coverageLabel = `About ${Math.round(protectedIncome).toLocaleString('en-CA', { style: 'currency', currency: 'CAD', maximumFractionDigits: 0 })}/month benefit`;
    summary = `${answers.waitingPeriod || 90}-day waiting period · ${answers.province || 'Canada'}`;
  } else {
    // Life products
    carriers = LIFE_CARRIERS;
    const units = coverage / 100000;
    const categoryRate: Record<string, number> = {
      term_life: 11, whole_life: 67, universal_life: 48, no_medical_life: 42,
      child_life: 10, critical_illness: 19
    };
    let productFactor = categoryRate[productId] || 15;
    if (productId === 'term_life') productFactor *= numeric(answers, 'term', 20) / 20;
    if (productId === 'critical_illness') productFactor *= numeric(answers, 'term', 20) / 20;
    if (productId === 'child_life') productFactor *= 0.85 * (0.8 + ageFactor(numeric(answers, 'parentAge', 35)) * 0.2);
    monthlyBase = Math.max(8, units * productFactor * ageFactor(primaryAge) * smokerFactor * healthFactor);
    totalBase = monthlyBase * 12;
    coverageLabel = `${coverage.toLocaleString('en-CA', { style: 'currency', currency: 'CAD', maximumFractionDigits: 0 })} benefit`;
    summary = `${answers.province || 'Canada'} · ${answers.term ? `${answers.term}-year term` : 'coverage estimate'}`;
  }

  return carriers.map((carrier) => {
    const monthlyEstimate = Math.max(8, Math.round(monthlyBase * carrier.variation));
    const totalEstimate = Math.max(monthlyEstimate, Math.round(totalBase * carrier.variation));

    const defaultHighlights = carrier.highlights || (
      product.group === 'travel'
        ? [
            `Hospitalization, surgery & ICU covered up to ${coverageLabel}`,
            'Direct billing across major Canadian medical facilities',
            'Emergency dental pain relief & prescription drugs included',
            'Full refund guarantee if Super Visa is refused by IRCC'
          ]
        : [
            'Guaranteed death benefit paid tax-free to family',
            'Coverage matched to your selected protection amount',
            'Convertible to permanent options as your needs evolve',
            'Direct underwriting by trusted Canadian carrier'
          ]
    );

    return {
      id: `${productId}-${carrier.provider.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
      provider: carrier.provider,
      providerMark: carrier.mark,
      plan: carrier.plan,
      underwriter: carrier.underwriter,
      summary,
      monthlyEstimate,
      totalEstimate,
      priceLabel,
      coverageLabel,
      highlights: defaultHighlights,
      fitLabel: carrier.fit,
      variation: carrier.variation,
      monthlyAvailable: carrier.monthlyAvailable,
      irccApproved: carrier.irccApproved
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
