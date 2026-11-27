import React, { useState } from 'react';
import {
  Currency,
  Policy,
  QuoteBreakdown
} from '../types/insurance';
import { InsuranceCalculatorService } from '../services/calculatorEngine';
import {
  ShieldCheck,
  Check,
  Info,
  Plus,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Zap,
  Building2
} from 'lucide-react';

interface PolicyCardProps {
  quote: QuoteBreakdown;
  isCompared: boolean;
  onToggleCompare: (policyId: string) => void;
  currency: Currency;
  onOpenDetails: (policy: Policy) => void;
  onToggleRider: (policyId: string, riderId: string) => void;
  selectedRiders: string[];
}

export const PolicyCard: React.FC<PolicyCardProps> = ({
  quote,
  isCompared,
  onToggleCompare,
  currency,
  onOpenDetails,
  onToggleRider,
  selectedRiders
}) => {
  const [showRiders, setShowRiders] = useState(false);
  const { policy, provider } = quote;

  return (
    <div
      className={`bg-white rounded-2xl border transition-all duration-200 flex flex-col justify-between overflow-hidden shadow-xs hover:shadow-md ${
        isCompared
          ? 'border-emerald-700 ring-2 ring-emerald-600/20 shadow-emerald-700/10'
          : 'border-slate-200 hover:border-emerald-500'
      }`}
    >
      {/* Top Banner with Provider & Badge */}
      <div className="p-5 pb-4 border-b border-slate-100">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="text-2xl p-2 bg-emerald-50 border border-emerald-200/80 rounded-xl flex items-center justify-center">
              {provider.logo}
            </div>
            <div>
              <div className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                {provider.name}
              </div>
              <h3 className="text-base font-extrabold text-slate-900 leading-tight">
                {policy.name}
              </h3>
            </div>
          </div>

          {policy.badge && (
            <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-700 text-white shadow-2xs">
              <Zap className="w-3 h-3 text-amber-300" /> {policy.badge}
            </span>
          )}
        </div>

        <p className="text-xs text-slate-500 mt-2 line-clamp-2">
          {policy.tagline}
        </p>

        {/* Pricing Box (Monthly vs Full Payment) */}
        <div className="mt-4 p-3 bg-slate-50/90 rounded-xl border border-slate-200/90">
          {policy.monthlyPaymentSupported ? (
            <div className="flex items-baseline justify-between">
              <div>
                <div className="text-2xl font-black text-emerald-800 font-mono tracking-tight">
                  {InsuranceCalculatorService.formatCurrency(quote.monthlyInstallmentAmount, currency)}
                  <span className="text-xs font-normal text-slate-500">/mo</span>
                </div>
                <div className="text-[11px] text-slate-600 font-medium">
                  Deposit: {InsuranceCalculatorService.formatCurrency(quote.monthlyDepositAmount, currency)} • 10 payments
                </div>
              </div>

              <div className="text-right">
                <div className="text-xs font-bold text-slate-900 font-mono">
                  {InsuranceCalculatorService.formatCurrency(quote.totalAnnualPremium, currency)}
                </div>
                <div className="text-[10px] text-slate-400">Total 365 Days</div>
              </div>
            </div>
          ) : (
            <div className="flex items-baseline justify-between">
              <div>
                <div className="text-2xl font-black text-emerald-800 font-mono tracking-tight">
                  {InsuranceCalculatorService.formatCurrency(quote.totalAnnualPremium, currency)}
                </div>
                <div className="text-[11px] text-slate-500 font-medium">
                  Full 1-Year (365 Days) Total
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs font-bold text-slate-900 font-mono">
                  ${quote.totalDailyRate}/day
                </span>
                <div className="text-[10px] text-slate-400">Daily rate</div>
              </div>
            </div>
          )}

          {quote.savingsVsHighest > 0 && (
            <div className="mt-2 text-[10px] text-emerald-800 bg-emerald-50 border border-emerald-200/60 font-semibold px-2 py-0.5 rounded-md flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-emerald-600" />
              <span>Save {InsuranceCalculatorService.formatCurrency(quote.savingsVsHighest, currency)} vs higher quotes</span>
            </div>
          )}
        </div>
      </div>

      {/* Core Highlights */}
      <div className="p-5 py-4 space-y-2.5 flex-1 text-xs">
        {/* Reliability Badges */}
        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <div className="bg-slate-50 border border-slate-200/70 p-2 rounded-lg">
            <div className="text-slate-500">Claim Ratio</div>
            <div className="font-bold text-emerald-800 flex items-center gap-1 mt-0.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> {provider.claimSettlementRatio}%
            </div>
          </div>
          <div className="bg-slate-50 border border-slate-200/70 p-2 rounded-lg">
            <div className="text-slate-500">Direct Billing</div>
            <div className="font-bold text-slate-800 flex items-center gap-1 mt-0.5">
              <Building2 className="w-3.5 h-3.5 text-emerald-700" />
              {provider.directBillingAvailable ? 'Yes (Clinics)' : 'Reimburse'}
            </div>
          </div>
        </div>

        {/* Key Features Bullet List */}
        <ul className="space-y-1.5 pt-1">
          {policy.keyHighlights.slice(0, 3).map((hl, idx) => (
            <li key={idx} className="flex items-start gap-2 text-slate-700">
              <Check className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
              <span className="line-clamp-1">{hl}</span>
            </li>
          ))}
        </ul>

        {/* Canadian Super Visa Specific Tag Row */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded text-[10px] font-bold">
            100% IRCC Approved
          </span>
          <span className="bg-amber-50 text-amber-900 border border-amber-200 px-2 py-0.5 rounded text-[10px] font-medium">
            {policy.preExistingStabilityDays}d Pre-Existing Stability
          </span>
          <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[10px] font-medium">
            {policy.hospitalRoomCover}
          </span>
        </div>
      </div>

      {/* Optional Riders Drawer Toggle */}
      {policy.availableRiders.length > 0 && (
        <div className="px-5 pb-3">
          <button
            type="button"
            onClick={() => setShowRiders(!showRiders)}
            className="w-full text-left text-xs font-semibold text-slate-600 hover:text-emerald-800 flex items-center justify-between py-1.5 border-t border-slate-100 transition-colors"
          >
            <span>
              Optional Add-ons ({selectedRiders.length}/{policy.availableRiders.length} Active)
            </span>
            {showRiders ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>

          {showRiders && (
            <div className="space-y-1.5 mt-2 pt-2 border-t border-dashed border-slate-200">
              {policy.availableRiders.map((rider) => {
                const isChecked = selectedRiders.includes(rider.id);
                return (
                  <label
                    key={rider.id}
                    className={`flex items-start space-x-2 p-1.5 rounded-md text-[11px] cursor-pointer transition-colors ${
                      isChecked ? 'bg-emerald-50 text-emerald-950 font-medium' : 'hover:bg-slate-50 text-slate-600'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => onToggleRider(policy.id, rider.id)}
                      className="rounded text-emerald-700 focus:ring-emerald-500 mt-0.5"
                    />
                    <div className="flex-1">
                      <div>{rider.name}</div>
                      <div className="text-[10px] text-slate-400">{rider.shortDesc}</div>
                    </div>
                  </label>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Action Footer */}
      <div className="p-4 bg-slate-50/90 border-t border-slate-200/80 flex items-center gap-2">
        <button
          type="button"
          onClick={() => onToggleCompare(quote.policyId)}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
            isCompared
              ? 'bg-emerald-700 text-white shadow-xs hover:bg-emerald-800'
              : 'bg-white text-slate-700 border border-slate-300 hover:border-emerald-600 hover:text-emerald-800'
          }`}
        >
          {isCompared ? (
            <>
              <Check className="w-3.5 h-3.5" /> Pinned to Compare
            </>
          ) : (
            <>
              <Plus className="w-3.5 h-3.5" /> Pin to Compare
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => onOpenDetails(policy)}
          className="p-2 text-slate-500 hover:text-slate-800 hover:bg-white rounded-lg border border-transparent hover:border-slate-300 transition-colors"
          title="Inspect Canadian Policy Wording & Exclusions"
          aria-label="View Full Policy Details"
        >
          <Info className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
