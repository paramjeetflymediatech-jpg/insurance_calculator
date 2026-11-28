import { InsuranceProduct, ProductGroupId } from '../types/products';

const numberQuestion = (id: string, label: string, min: number, max: number, suffix: string, hint?: string) =>
  ({ id, label, type: 'number' as const, min, max, suffix, hint, required: true });

const selectQuestion = (id: string, label: string, options: [string, string][], hint?: string) =>
  ({ id, label, type: 'select' as const, options: options.map(([label, value]) => ({ label, value })), hint, required: true });

const age = (label = 'Your age') => numberQuestion('age', label, 0, 90, 'years');
const province = (label = 'Province of residence') => selectQuestion('province', label, [
  ['Alberta', 'AB'], ['British Columbia', 'BC'], ['Ontario', 'ON'], ['Quebec', 'QC'],
  ['Manitoba', 'MB'], ['Saskatchewan', 'SK'], ['Nova Scotia', 'NS'], ['Other', 'other']
]);
const coverage = (options: [string, string][], hint = 'Choose the amount of coverage you want.') =>
  selectQuestion('coverage', 'Coverage amount', options, hint);
const smoker = () => selectQuestion('smoker', 'Do you use tobacco or nicotine?', [['No', 'no'], ['Yes', 'yes']]);

export const PRODUCT_GROUPS: { id: ProductGroupId; name: string; description: string }[] = [
  { id: 'travel', name: 'Travel & visitors', description: 'Medical protection for a visit, a study term, or a trip away.' },
  { id: 'life', name: 'Life & family', description: 'Help protect your family’s plans and financial security.' },
  { id: 'health', name: 'Health & income', description: 'Support for health costs, a serious diagnosis, or time away from work.' }
];

export const INSURANCE_PRODUCTS: InsuranceProduct[] = [
  {
    id: 'super_visa', group: 'travel', name: 'Super Visa insurance', shortName: 'Super Visa',
    description: 'Emergency medical cover for parents and grandparents visiting Canada.', icon: 'Maple', highlight: 'IRCC requirements',
    questions: [age('Visitor age'), selectQuestion('travelers', 'Who needs coverage?', [['One visitor', '1'], ['Two visitors', '2']]), { ...numberQuestion('age2', 'Second visitor age', 18, 90, 'years'), showWhen: { questionId: 'travelers', value: '2' } }, coverage([['$100,000', '100000'], ['$150,000', '150000'], ['$300,000', '300000'], ['$500,000', '500000']]), selectQuestion('days', 'Coverage duration', [['365 days', '365']], 'Super Visa plans are typically purchased for at least one year.'), selectQuestion('preexisting', 'Pre-existing medical conditions', [['No', 'no'], ['Yes', 'yes']]), selectQuestion('deductible', 'Preferred deductible', [['$0', '0'], ['$100', '100'], ['$500', '500'], ['$1,000', '1000']]), province('Province visitor will stay in')],
    defaults: { age: '65', travelers: '1', age2: '62', coverage: '100000', days: '365', preexisting: 'no', deductible: '0', province: 'AB' }
  },
  {
    id: 'visitors_to_canada', group: 'travel', name: 'Visitors to Canada', shortName: 'Visitors to Canada',
    description: 'Emergency medical coverage for visiting family, new arrivals, and guests.', icon: 'Plane', highlight: 'Flexible trip length',
    questions: [age('Visitor age'), numberQuestion('days', 'How long is the visit?', 1, 365, 'days'), coverage([['$25,000', '25000'], ['$50,000', '50000'], ['$100,000', '100000'], ['$150,000', '150000']]), selectQuestion('visitorStatus', 'Visitor type', [['Visiting family', 'family'], ['New arrival to Canada', 'arrival'], ['Work or study permit holder', 'permit']]), selectQuestion('preexisting', 'Pre-existing medical conditions', [['No', 'no'], ['Yes', 'yes']]), province('Province visitor will stay in')],
    defaults: { age: '45', days: '60', coverage: '50000', visitorStatus: 'family', preexisting: 'no', province: 'AB' }
  },
  {
    id: 'travel', group: 'travel', name: 'Travel insurance', shortName: 'Travel',
    description: 'Emergency medical cover for your next trip inside or outside Canada.', icon: 'Globe', highlight: 'Single-trip cover',
    questions: [age(), selectQuestion('destination', 'Where are you travelling?', [['Within Canada', 'canada'], ['United States', 'usa'], ['Worldwide, excluding the US', 'worldwide']]), numberQuestion('days', 'Trip length', 1, 365, 'days'), coverage([['$100,000', '100000'], ['$250,000', '250000'], ['$500,000', '500000']]), selectQuestion('tripCancellation', 'Add trip cancellation protection?', [['No, medical only', 'no'], ['Yes, include cancellation', 'yes']]),
    { id: 'startDate', label: 'Departure date', type: 'date', required: true, hint: 'Choose an upcoming departure date.' }],
    defaults: { age: '35', destination: 'worldwide', days: '14', coverage: '100000', tripCancellation: 'no', startDate: '' }
  },
  {
    id: 'student', group: 'travel', name: 'International student', shortName: 'Student',
    description: 'Health coverage for international students studying in Canada.', icon: 'GraduationCap', highlight: 'Study-term protection',
    questions: [age('Student age'), province(), selectQuestion('studyLevel', 'Study program', [['College or university', 'postsecondary'], ['Language school', 'language'], ['High school', 'highschool']]), numberQuestion('months', 'Length of study', 1, 48, 'months'), coverage([['$50,000', '50000'], ['$100,000', '100000'], ['$250,000', '250000']])],
    defaults: { age: '22', province: 'AB', studyLevel: 'postsecondary', months: '12', coverage: '100000' }
  },
  {
    id: 'term_life', group: 'life', name: 'Term life insurance', shortName: 'Term life',
    description: 'Affordable protection for a set period, such as while raising a family or paying a mortgage.', icon: 'Shield', highlight: 'Flexible terms',
    questions: [age(), coverage([['$100,000', '100000'], ['$250,000', '250000'], ['$500,000', '500000'], ['$1,000,000', '1000000']]), selectQuestion('term', 'Coverage term', [['10 years', '10'], ['20 years', '20'], ['30 years', '30']]), smoker(), selectQuestion('health', 'Health profile', [['Generally healthy', 'standard'], ['Managing a health condition', 'complex']]), province()],
    defaults: { age: '35', coverage: '500000', term: '20', smoker: 'no', health: 'standard', province: 'AB' }
  },
  {
    id: 'whole_life', group: 'life', name: 'Whole life insurance', shortName: 'Whole life',
    description: 'Permanent life coverage with guaranteed premiums and potential cash value.', icon: 'Heart', highlight: 'Lifetime coverage',
    questions: [age(), coverage([['$25,000', '25000'], ['$100,000', '100000'], ['$250,000', '250000'], ['$500,000', '500000']]), smoker(), selectQuestion('goal', 'What matters most?', [['Lifetime protection', 'protection'], ['Estate planning', 'estate'], ['Long-term savings value', 'savings']]), province()],
    defaults: { age: '40', coverage: '100000', smoker: 'no', goal: 'protection', province: 'AB' }
  },
  {
    id: 'universal_life', group: 'life', name: 'Universal life insurance', shortName: 'Universal life',
    description: 'Permanent life protection with flexible premiums and an investment component.', icon: 'Sparkles', highlight: 'Flexible premiums',
    questions: [age(), coverage([['$100,000', '100000'], ['$250,000', '250000'], ['$500,000', '500000'], ['$1,000,000', '1000000']]), smoker(), selectQuestion('paymentStyle', 'Premium preference', [['Keep payments predictable', 'level'], ['Allow flexible payments', 'flexible']]), selectQuestion('goal', 'Primary goal', [['Protect my family', 'protection'], ['Estate and legacy planning', 'estate'], ['Build tax-deferred value', 'cashvalue']]), province()],
    defaults: { age: '40', coverage: '250000', smoker: 'no', paymentStyle: 'level', goal: 'protection', province: 'AB' }
  },
  {
    id: 'no_medical_life', group: 'life', name: 'No medical life insurance', shortName: 'No medical',
    description: 'Life coverage options with simplified health questions and no medical exam.', icon: 'FileCheck', highlight: 'Simplified application',
    questions: [age(), coverage([['$10,000', '10000'], ['$25,000', '25000'], ['$50,000', '50000'], ['$75,000', '75000']]), smoker(), selectQuestion('purpose', 'What would you like to protect?', [['Final expenses', 'final_expenses'], ['Small debt or legacy gift', 'debt'], ['Coverage after a health change', 'health']]), province()],
    defaults: { age: '60', coverage: '25000', smoker: 'no', purpose: 'final_expenses', province: 'AB' }
  },
  {
    id: 'child_life', group: 'life', name: 'Children’s life insurance', shortName: 'Child life',
    description: 'A modest permanent plan designed to give a child a financial head start.', icon: 'Baby', highlight: 'For growing families',
    questions: [numberQuestion('age', 'Child age', 0, 17, 'years'), numberQuestion('parentAge', 'Parent or guardian age', 18, 80, 'years'), coverage([['$10,000', '10000'], ['$25,000', '25000'], ['$50,000', '50000'], ['$100,000', '100000']]), selectQuestion('goal', 'Family’s main goal', [['Future insurability', 'insurability'], ['Savings value over time', 'savings'], ['Final expenses protection', 'expenses']]), province()],
    defaults: { age: '5', parentAge: '35', coverage: '25000', goal: 'insurability', province: 'AB' }
  },
  {
    id: 'critical_illness', group: 'health', name: 'Critical illness insurance', shortName: 'Critical illness',
    description: 'A lump-sum benefit can help with expenses after a covered diagnosis.', icon: 'HeartPulse', highlight: 'Lump-sum benefit',
    questions: [age(), coverage([['$25,000', '25000'], ['$50,000', '50000'], ['$100,000', '100000'], ['$250,000', '250000']]), selectQuestion('term', 'Coverage term', [['10 years', '10'], ['20 years', '20'], ['To age 75', '75']]), smoker(), province()],
    defaults: { age: '35', coverage: '50000', term: '20', smoker: 'no', province: 'AB' }
  },
  {
    id: 'disability', group: 'health', name: 'Disability insurance', shortName: 'Disability',
    description: 'Monthly income protection if illness or injury keeps you from working.', icon: 'BriefcaseMedical', highlight: 'Protect your income',
    questions: [age(), numberQuestion('income', 'Monthly income before tax', 1000, 40000, '$', 'An estimate of your personal monthly income.'), selectQuestion('benefitPercent', 'Income to protect', [['50% of income', '50'], ['60% of income', '60'], ['70% of income', '70']]), selectQuestion('waitingPeriod', 'Waiting period before benefits begin', [['30 days', '30'], ['90 days', '90'], ['120 days', '120']]), selectQuestion('occupation', 'Occupation type', [['Office or professional', 'low'], ['Skilled or mixed duties', 'medium'], ['Physical or high-risk work', 'high']]), province()],
    defaults: { age: '35', income: '6000', benefitPercent: '60', waitingPeriod: '90', occupation: 'low', province: 'AB' }
  },
  {
    id: 'health_dental', group: 'health', name: 'Health & dental insurance', shortName: 'Health & dental',
    description: 'Supplementary coverage for prescriptions, dental care, vision, and more.', icon: 'Plus', highlight: 'Everyday health costs',
    questions: [age(), selectQuestion('household', 'Who needs coverage?', [['Just me', '1'], ['Me and my partner', '2'], ['Family with children', '3']]), selectQuestion('planLevel', 'Coverage level', [['Core medical', 'core'], ['Medical and dental', 'standard'], ['Enhanced medical and dental', 'enhanced']]), selectQuestion('prescriptions', 'Prescription needs', [['Some regular prescriptions', 'regular'], ['No regular prescriptions', 'none']]), province()],
    defaults: { age: '35', household: '1', planLevel: 'standard', prescriptions: 'none', province: 'AB' }
  }
];

export const getProduct = (id: string | undefined) => {
  if (!id) return undefined;
  const normalized = id.toLowerCase().replace(/-/g, '_');
  return INSURANCE_PRODUCTS.find((product) => {
    if (product.id === id || product.id === normalized) return true;
    if (product.id === 'visitors_to_canada' && (normalized === 'visitors' || normalized === 'visitor_to_canada')) return true;
    return false;
  });
};
