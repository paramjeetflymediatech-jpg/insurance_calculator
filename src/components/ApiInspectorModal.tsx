import React, { useState } from 'react';
import {
  X,
  Code2,
  Copy,
  Check,
  Globe,
  Key,
  Send,
  Clock
} from 'lucide-react';
import { ApiConfig, InsuranceApiQuoteRequest, InsuranceApiResponse } from '../types/insurance';

interface ApiInspectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  apiConfig: ApiConfig;
  onSaveApiConfig: (config: ApiConfig) => void;
  lastRequest: InsuranceApiQuoteRequest | null;
  lastResponse: InsuranceApiResponse | null;
  onTriggerFetch: () => void;
  isLoading: boolean;
}

export const ApiInspectorModal: React.FC<ApiInspectorModalProps> = ({
  isOpen,
  onClose,
  apiConfig,
  onSaveApiConfig,
  lastRequest,
  lastResponse,
  onTriggerFetch,
  isLoading
}) => {
  const [configDraft, setConfigDraft] = useState<ApiConfig>({ ...apiConfig });
  const [copiedTab, setCopiedTab] = useState<'request' | 'response' | null>(null);
  const [activeJsonTab, setActiveJsonTab] = useState<'request' | 'response'>('request');

  if (!isOpen) return null;

  const handleCopy = async (text: string, tab: 'request' | 'response') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTab(tab);
      setTimeout(() => setCopiedTab(null), 2000);
    } catch {
      // ignore
    }
  };

  const handleSaveAndTest = () => {
    onSaveApiConfig(configDraft);
    onTriggerFetch();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="api-modal-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
    >
      <div className="bg-white rounded-2xl max-w-3xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-5 bg-slate-900 text-white flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-emerald-500/20 text-emerald-400 rounded-xl border border-emerald-500/30">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 id="api-modal-title" className="text-base sm:text-lg font-bold text-white">
                  Insurance Carrier API Configuration & Payload Inspector
                </h2>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-bold ${configDraft.mode === 'live' ? 'bg-amber-400 text-slate-950' : 'bg-emerald-400/20 text-emerald-300'}`}>
                  {configDraft.mode === 'live' ? 'LIVE API' : 'DEMO MODE'}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Configure your insurance company API endpoint. Customer parameters are passed in the request and returned as dynamic plans.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg"
            aria-label="Close API inspector"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Configuration Panel */}
        <div className="p-5 bg-slate-50 border-b border-slate-200 space-y-4 text-xs">
          {/* Mode Switcher */}
          <div>
            <label className="block font-bold text-slate-800 mb-1.5 uppercase tracking-wider text-[11px]">
              API Operating Mode:
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label
                className={`flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${
                  configDraft.mode === 'demo'
                    ? 'bg-emerald-50 border-emerald-600 text-emerald-950 ring-1 ring-emerald-600'
                    : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <input
                  type="radio"
                  name="apiMode"
                  checked={configDraft.mode === 'demo'}
                  onChange={() => setConfigDraft({ ...configDraft, mode: 'demo' })}
                  className="mt-0.5 text-emerald-600"
                />
                <div>
                  <span className="font-bold text-xs block">Demo Data Mode (Active)</span>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    Generates dynamic Canadian carrier quotes instantly based on customer details.
                  </span>
                </div>
              </label>

              <label
                className={`flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${
                  configDraft.mode === 'live'
                    ? 'bg-amber-50 border-amber-600 text-amber-950 ring-1 ring-amber-600'
                    : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <input
                  type="radio"
                  name="apiMode"
                  checked={configDraft.mode === 'live'}
                  onChange={() => setConfigDraft({ ...configDraft, mode: 'live' })}
                  className="mt-0.5 text-amber-600"
                />
                <div>
                  <span className="font-bold text-xs block">Live Insurance API Mode</span>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    Sends customer JSON payload directly to your carrier or aggregator endpoint.
                  </span>
                </div>
              </label>
            </div>
          </div>

          {/* Endpoint URL & Key Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="api-endpoint" className="block font-semibold text-slate-700 mb-1">
                Carrier API Endpoint URL:
              </label>
              <div className="relative">
                <Globe className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="url"
                  id="api-endpoint"
                  placeholder="https://api.insurance-provider.com/v1/quotes"
                  value={configDraft.endpointUrl}
                  onChange={(e) => setConfigDraft({ ...configDraft, endpointUrl: e.target.value })}
                  className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-mono text-slate-900 focus:outline-emerald-600"
                />
              </div>
            </div>

            <div>
              <label htmlFor="api-key" className="block font-semibold text-slate-700 mb-1">
                API Bearer Token / Key:
              </label>
              <div className="relative">
                <Key className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  id="api-key"
                  placeholder="Bearer token or API secret"
                  value={configDraft.apiKey}
                  onChange={(e) => setConfigDraft({ ...configDraft, apiKey: e.target.value })}
                  className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-mono text-slate-900 focus:outline-emerald-600"
                />
              </div>
            </div>
          </div>

          {/* Save & Test Button */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-2 text-slate-500 text-[11px]">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>
                {lastResponse ? `Last call completed in ${lastResponse.latencyMs}ms (${lastResponse.source})` : 'Ready to fetch'}
              </span>
            </div>

            <button
              type="button"
              onClick={handleSaveAndTest}
              disabled={isLoading}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg transition-colors flex items-center gap-1.5 text-xs"
            >
              <Send className="w-3.5 h-3.5 text-emerald-400" />
              <span>{isLoading ? 'Fetching Quotes...' : 'Save & Trigger API Call'}</span>
            </button>
          </div>
        </div>

        {/* JSON Payload Inspector */}
        <div className="p-5 flex-1 overflow-y-auto space-y-3">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <div className="flex space-x-2">
              <button
                type="button"
                onClick={() => setActiveJsonTab('request')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  activeJsonTab === 'request'
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Customer Outgoing Payload (Request)
              </button>
              <button
                type="button"
                onClick={() => setActiveJsonTab('response')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  activeJsonTab === 'response'
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Carrier Return Payload (Response)
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                const text =
                  activeJsonTab === 'request'
                    ? JSON.stringify(lastRequest, null, 2)
                    : JSON.stringify(lastResponse, null, 2);
                handleCopy(text, activeJsonTab);
              }}
              className="text-xs text-slate-600 hover:text-slate-900 px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 flex items-center gap-1 font-medium transition-colors"
            >
              {copiedTab === activeJsonTab ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
              <span>{copiedTab === activeJsonTab ? 'Copied!' : 'Copy JSON'}</span>
            </button>
          </div>

          {activeJsonTab === 'request' && (
            <div>
              <p className="text-[11px] text-slate-500 mb-1.5">
                Exact JSON body sent to the insurance carrier API containing customer details:
              </p>
              <pre className="p-3.5 bg-slate-900 text-emerald-400 rounded-xl text-xs font-mono overflow-x-auto max-h-64 border border-slate-800">
                {JSON.stringify(lastRequest || {}, null, 2)}
              </pre>
            </div>
          )}

          {activeJsonTab === 'response' && (
            <div>
              <p className="text-[11px] text-slate-500 mb-1.5">
                JSON response received from the API (Source: {lastResponse?.source || 'N/A'}, Latency: {lastResponse?.latencyMs || 0}ms):
              </p>
              <pre className="p-3.5 bg-slate-900 text-emerald-400 rounded-xl text-xs font-mono overflow-x-auto max-h-64 border border-slate-800">
                {JSON.stringify(lastResponse || {}, null, 2)}
              </pre>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold rounded-lg text-xs transition-colors"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
};
