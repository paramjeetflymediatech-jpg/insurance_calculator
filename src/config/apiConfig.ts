import { ApiConfig } from '../types/insurance';

export const DEFAULT_API_CONFIG: ApiConfig = {
  mode: 'demo', // 'demo' generates dynamic demo data from inputs; 'live' sends customer details to real API
  endpointUrl: 'https://api.insurehorizons.ca/v1/carrier-quotes',
  apiKey: 'demo_carrier_key_live_ready',
  timeoutMs: 650
};
