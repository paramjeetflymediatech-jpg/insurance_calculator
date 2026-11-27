import { Provider } from '../types/insurance';

export const PROVIDERS_DATA: Provider[] = [
  {
    id: 'prov-tugo',
    name: 'TuGo Travel Insurance',
    shortName: 'TuGo',
    logo: '🍁',
    badge: 'Canada #1 Super Visa Underwriter',
    brandColor: '#0E671B', // Insure Horizons Forest Green
    establishedYear: 1964,
    claimSettlementRatio: 99.2,
    underwriter: 'Industrial Alliance Insurance and Financial Services Inc.',
    networkHospitals: 14200,
    customerRating: 4.9,
    reviewsCount: 38400,
    supportHours: '24/7 Canadian Emergency Assistance',
    headquarters: 'Richmond, BC, Canada',
    directBillingAvailable: true,
    irccApproved: true,
    fullRefundOnVisaDenial: true
  },
  {
    id: 'prov-manulife',
    name: 'Manulife Financial',
    shortName: 'Manulife',
    logo: '🏢',
    badge: 'Canada’s Largest Insurer',
    brandColor: '#059669', // Emerald Green
    establishedYear: 1887,
    claimSettlementRatio: 99.5,
    underwriter: 'The Manufacturers Life Insurance Company',
    networkHospitals: 16500,
    customerRating: 4.8,
    reviewsCount: 52100,
    supportHours: '24/7 Dedicated Claims Line',
    headquarters: 'Toronto, ON, Canada',
    directBillingAvailable: true,
    irccApproved: true,
    fullRefundOnVisaDenial: true
  },
  {
    id: 'prov-travelance',
    name: 'Travelance Insurance',
    shortName: 'Travelance',
    logo: '🛡️',
    badge: 'Best Monthly Payment Option',
    brandColor: '#1d4ed8', // Blue
    establishedYear: 2002,
    claimSettlementRatio: 98.6,
    underwriter: 'Berkley Insurance Company (Canadian Branch)',
    networkHospitals: 11800,
    customerRating: 4.7,
    reviewsCount: 24600,
    supportHours: 'Mon-Sun 8am - 10pm EST',
    headquarters: 'Markham, ON, Canada',
    directBillingAvailable: true,
    irccApproved: true,
    fullRefundOnVisaDenial: true
  },
  {
    id: 'prov-allianz',
    name: 'Allianz Global Assistance',
    shortName: 'Allianz',
    logo: '🌐',
    badge: 'Highest Coverage Limits ($1M)',
    brandColor: '#0284c7', // Sky Blue
    establishedYear: 1890,
    claimSettlementRatio: 98.9,
    underwriter: 'Allianz Global Risks US Insurance Company',
    networkHospitals: 15400,
    customerRating: 4.7,
    reviewsCount: 41200,
    supportHours: '24/7 Global VIP Assistance',
    headquarters: 'Kitchener, ON, Canada',
    directBillingAvailable: true,
    irccApproved: true,
    fullRefundOnVisaDenial: true
  },
  {
    id: 'prov-gms',
    name: 'GMS (Group Medical Services)',
    shortName: 'GMS',
    logo: '🏥',
    badge: 'Non-Profit Canadian Health Carrier',
    brandColor: '#7c3aed', // Purple
    establishedYear: 1949,
    claimSettlementRatio: 99.1,
    underwriter: 'Group Medical Services Canada',
    networkHospitals: 12900,
    customerRating: 4.8,
    reviewsCount: 19800,
    supportHours: '24/7 Live Emergency Line',
    headquarters: 'Regina, SK, Canada',
    directBillingAvailable: true,
    irccApproved: true,
    fullRefundOnVisaDenial: true
  },
  {
    id: 'prov-21st',
    name: '21st Century Insurance (MSH)',
    shortName: '21st Century',
    logo: '⭐',
    badge: 'Best For Pre-Existing Conditions',
    brandColor: '#d97706', // Amber
    establishedYear: 1979,
    claimSettlementRatio: 98.4,
    underwriter: 'Berkley Insurance Company',
    networkHospitals: 11200,
    customerRating: 4.6,
    reviewsCount: 17300,
    supportHours: '24/7 Toll-free Canada & USA',
    headquarters: 'Toronto, ON, Canada',
    directBillingAvailable: true,
    irccApproved: true,
    fullRefundOnVisaDenial: true
  }
];

export const CURRENCY_MAP = {
  CAD: { code: 'CAD', symbol: '$', rateVsCAD: 1.0 },
  USD: { code: 'USD', symbol: '$', rateVsCAD: 0.72 },
  INR: { code: 'INR', symbol: '₹', rateVsCAD: 62.4 },
  EUR: { code: 'EUR', symbol: '€', rateVsCAD: 0.68 },
  GBP: { code: 'GBP', symbol: '£', rateVsCAD: 0.57 },
} as const;

export const BROKER_CONTACT = {
  brokerageName: 'Insure Horizons Inc.',
  leadAdvisor: 'Jas Hans, Certified Insurance Advisor',
  address: '275 Lakepointe Dr, Chestermere, AB T1X 0R2, Canada',
  phone: '587-572-7000',
  tollFree: '1-800-572-7001',
  email: 'info@insurehorizons.com',
  bookingUrl: 'https://connect.insurehorizons.com/widget/bookings/discovery-meeting-jas',
  licensing: 'Licensed General & Life Insurance Broker in Alberta, Ontario, & British Columbia'
};
