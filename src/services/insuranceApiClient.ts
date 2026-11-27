import {
  ApiConfig,
  InsuranceApiQuoteRequest,
  InsuranceApiResponse,
  QuoteBreakdown
} from '../types/insurance';
import { DemoQuoteGenerator } from './demoQuoteGenerator';

export class InsuranceApiClient {
  /**
   * Primary entry point for obtaining insurance quotes.
   * If config.mode is 'live', calls the external insurance carrier API.
   * If config.mode is 'demo', generates dynamic demo data responding to customer parameters.
   */
  public static async fetchQuotes(
    request: InsuranceApiQuoteRequest,
    config: ApiConfig
  ): Promise<InsuranceApiResponse> {
    const startTime = performance.now();
    const requestId = `req_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

    // 1. LIVE CARRIER API MODE
    if (config.mode === 'live') {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 12000); // 12 second API timeout

        const response = await fetch(config.endpointUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization': `Bearer ${config.apiKey}`
          },
          body: JSON.stringify(request),
          signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          throw new Error(`Carrier API returned HTTP ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        const latencyMs = Math.round(performance.now() - startTime);

        // Normalize carrier API response structure
        const quotes: QuoteBreakdown[] = Array.isArray(data)
          ? data
          : data.quotes || data.plans || [];

        return {
          requestId,
          status: 'success',
          timestamp: new Date().toISOString(),
          source: 'carrier_api',
          parameters: request,
          quotes,
          latencyMs
        };
      } catch (err: any) {
        const latencyMs = Math.round(performance.now() - startTime);
        console.warn(`[InsuranceApiClient] Live API call failed: ${err.message}. Falling back to demo data engine.`);

        // Graceful fallback to dynamic demo generator with notice
        const fallbackQuotes = DemoQuoteGenerator.generateQuotes(request);
        return {
          requestId,
          status: 'error',
          message: `Could not reach live API at ${config.endpointUrl} (${err.message}). Displaying dynamic demo quote response.`,
          timestamp: new Date().toISOString(),
          source: 'demo_engine',
          parameters: request,
          quotes: fallbackQuotes,
          latencyMs
        };
      }
    }

    // 2. DEMO MODE (Dynamic Demo Data Generator)
    // Simulates realistic carrier network latency for realistic UX
    await new Promise((resolve) => setTimeout(resolve, config.timeoutMs || 450));
    const latencyMs = Math.round(performance.now() - startTime);

    const quotes = DemoQuoteGenerator.generateQuotes(request);

    return {
      requestId,
      status: 'success',
      timestamp: new Date().toISOString(),
      source: 'demo_engine',
      parameters: request,
      quotes,
      latencyMs
    };
  }
}
