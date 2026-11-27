import React, { useState } from 'react';
import {
  Currency,
  QuoteBreakdown
} from '../types/insurance';
import { InsuranceCalculatorService } from '../services/calculatorEngine';
import {
  BarChart3,
  TrendingDown,
  Layers,
  Sparkles,
  Calendar
} from 'lucide-react';

interface VisualAnalyticsProps {
  quotes: QuoteBreakdown[];
  currency: Currency;
}

export const VisualAnalytics: React.FC<VisualAnalyticsProps> = ({
  quotes,
  currency
}) => {
  const [activeChart, setActiveChart] = useState<'comparison' | 'cashflow' | 'breakdown'>('comparison');

  if (quotes.length === 0) return null;

  const maxPremium = Math.max(...quotes.map((q) => q.totalAnnualPremium), 1);

  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7">
      {/* Header & Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-slate-100 gap-3">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-emerald-700" />
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              Canadian Underwriter Analytics & Visual Comparison
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Compare monthly cashflow, total premiums, deductible sensitivity, and underwriter value ratings.
          </p>
        </div>

        {/* Chart View Switcher */}
        <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-semibold">
          {[
            { id: 'comparison', label: 'Premium vs Value Score', icon: <Sparkles className="w-3.5 h-3.5" /> },
            { id: 'cashflow', label: 'Monthly Cashflow Plan', icon: <Calendar className="w-3.5 h-3.5" /> },
            { id: 'breakdown', label: 'Cost Composition', icon: <Layers className="w-3.5 h-3.5" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveChart(tab.id as any)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                activeChart === tab.id
                  ? 'bg-white text-emerald-800 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* CHART 1: Premium vs Value Score Bar Comparison */}
      {activeChart === 'comparison' && (
        <div className="mt-6 space-y-4">
          <p className="text-xs text-slate-500">
            A high value score indicates competitive daily pricing combined with verified direct Canadian clinic billing and high underwriter CSR.
          </p>

          <div className="space-y-3">
            {quotes.map((q) => {
              const premiumPercent = Math.round((q.totalAnnualPremium / maxPremium) * 100);
              return (
                <div key={q.policyId} className="bg-slate-50/70 p-3.5 rounded-xl border border-slate-200/80">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs mb-2 gap-1">
                    <div className="flex items-center gap-2">
                      <span className="text-base">{q.provider.logo}</span>
                      <span className="font-bold text-slate-900">{q.policy.name}</span>
                      <span className="text-slate-500 font-medium">({q.provider.name})</span>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="font-mono font-bold text-emerald-800 text-sm">
                        {InsuranceCalculatorService.formatCurrency(q.totalAnnualPremium, currency)}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono font-bold bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded text-[11px]">
                        Score: {q.valueScore}/100
                      </span>
                    </div>
                  </div>

                  {/* Dual Bar: Premium & Score */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px] font-mono">
                    <div>
                      <div className="flex justify-between text-slate-500 mb-0.5">
                        <span>Total 365-Day Cost:</span>
                        <span>{premiumPercent}% of highest quote</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-emerald-700 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${premiumPercent}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-slate-500 mb-0.5">
                        <span>Underwriter Value Score:</span>
                        <span className="text-emerald-800 font-bold">{q.valueScore}/100</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-amber-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${q.valueScore}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* CHART 2: Monthly Cashflow Plan */}
      {activeChart === 'cashflow' && (
        <div className="mt-6 space-y-4">
          <div className="bg-emerald-50/70 p-3.5 rounded-xl border border-emerald-200 text-xs text-emerald-950 flex items-start gap-2">
            <TrendingDown className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <strong>Super Visa Monthly Financing Overview:</strong> Rather than paying $2,500-$4,000 upfront today, Canadian monthly plans allow you to pay a 2-month refundable deposit upon policy issuance, followed by 10 predictable monthly debits.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {quotes.map((q) => (
              <div key={q.policyId} className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <span>{q.provider.logo}</span>
                    <span className="font-bold text-slate-900 line-clamp-1">{q.policy.name}</span>
                  </div>

                  <div className="mt-3 space-y-2">
                    <div className="flex justify-between items-center py-1 border-b border-slate-200">
                      <span className="text-slate-600">Monthly Support:</span>
                      <span className={`font-bold ${q.policy.monthlyPaymentSupported ? 'text-emerald-800' : 'text-slate-400'}`}>
                        {q.policy.monthlyPaymentSupported ? 'Yes (Supported)' : 'Full Upfront Only'}
                      </span>
                    </div>

                    {q.policy.monthlyPaymentSupported ? (
                      <>
                        <div className="flex justify-between items-center py-1 border-b border-slate-200">
                          <span className="text-slate-600">Initial Deposit:</span>
                          <span className="font-bold text-slate-900 font-mono">
                            {InsuranceCalculatorService.formatCurrency(q.monthlyDepositAmount, currency)}
                          </span>
                        </div>

                        <div className="flex justify-between items-center py-1 border-b border-slate-200">
                          <span className="text-slate-600">10 Monthly Payments:</span>
                          <span className="font-mono text-emerald-800 font-bold">
                            {InsuranceCalculatorService.formatCurrency(q.monthlyInstallmentAmount, currency)}/mo
                          </span>
                        </div>
                      </>
                    ) : (
                      <div className="py-3 text-slate-400 text-center italic">
                        Requires full upfront payment of {InsuranceCalculatorService.formatCurrency(q.totalAnnualPremium, currency)}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-4 pt-2 bg-emerald-100/70 p-2 rounded-lg text-center text-emerald-950 font-bold text-xs">
                  Full 365-Day Sum: {InsuranceCalculatorService.formatCurrency(q.totalAnnualPremium, currency)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CHART 3: Cost Composition */}
      {activeChart === 'breakdown' && (
        <div className="mt-6 space-y-4">
          <p className="text-xs text-slate-500">
            Understand how daily actuarial rates, pre-existing condition loadings, and deductible savings form the final quote.
          </p>

          <div className="space-y-4">
            {quotes.map((q) => (
              <div key={q.policyId} className="bg-slate-50/70 p-4 rounded-xl border border-slate-200 text-xs">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bold text-slate-900 flex items-center gap-1.5">
                    {q.provider.logo} {q.policy.name}
                  </span>
                  <span className="font-mono font-bold text-emerald-800 text-sm">
                    {InsuranceCalculatorService.formatCurrency(q.totalAnnualPremium, currency)}
                  </span>
                </div>

                {/* Legend Chips */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono mt-2">
                  <div className="p-2 bg-white rounded-lg border border-slate-200">
                    <span className="text-slate-400 block text-[10px]">Daily Rate:</span>
                    <span className="font-bold text-slate-900">${q.totalDailyRate}/day</span>
                  </div>
                  <div className="p-2 bg-white rounded-lg border border-slate-200">
                    <span className="text-slate-400 block text-[10px]">Pre-Existing Loading:</span>
                    <span className="font-bold text-amber-700">+{InsuranceCalculatorService.formatCurrency(q.preExistingLoading, currency)}</span>
                  </div>
                  <div className="p-2 bg-white rounded-lg border border-slate-200">
                    <span className="text-slate-400 block text-[10px]">Deductible Savings:</span>
                    <span className="font-bold text-emerald-700">-{InsuranceCalculatorService.formatCurrency(q.deductibleSavingsAmount, currency)} ({q.deductibleDiscountPercent}%)</span>
                  </div>
                  <div className="p-2 bg-white rounded-lg border border-slate-200">
                    <span className="text-slate-400 block text-[10px]">Couple Discount:</span>
                    <span className="font-bold text-emerald-700">-{InsuranceCalculatorService.formatCurrency(q.companionDiscount, currency)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
