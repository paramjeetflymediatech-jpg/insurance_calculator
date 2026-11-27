import React, { useState } from 'react';
import {
  Currency,
  Policy,
  Provider
} from '../types/insurance';
import { PROVIDERS_DATA } from '../data/providersData';
import { InsuranceCalculatorService } from '../services/calculatorEngine';
import {
  X,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  Calculator,
  Calendar
} from 'lucide-react';

interface PolicyDetailModalProps {
  policy: Policy | null;
  onClose: () => void;
  currency: Currency;
  onOpenBooking: () => void;
}

export const PolicyDetailModal: React.FC<PolicyDetailModalProps> = ({
  policy,
  onClose,
  currency,
  onOpenBooking
}) => {
  const [activeTab, setActiveTab] = useState<'benefits' | 'stability' | 'refund' | 'simulation'>('benefits');
  const [simulatedClaimAmount, setSimulatedClaimAmount] = useState<number>(15000);

  if (!policy) return null;

  const provider: Provider =
    PROVIDERS_DATA.find((p) => p.id === policy.providerId) || PROVIDERS_DATA[0];

  const estimatedInsurerPays = Math.max(0, simulatedClaimAmount - 0); // Assuming standard deductible $0
  const estimatedUserShare = simulatedClaimAmount - estimatedInsurerPays;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-policy-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
    >
      <div className="bg-white rounded-2xl max-w-3xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-150">
        {/* Modal Top Header with Insure Horizons Emerald Styling */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-emerald-900 via-emerald-800 to-green-800 text-white flex items-start justify-between relative">
          <div className="flex items-center space-x-3 sm:space-x-4">
            <div className="text-3xl p-3 bg-white/10 rounded-xl backdrop-blur-md border border-white/10">
              {provider.logo}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                  {provider.name}
                </span>
                <span className="bg-emerald-600/80 text-emerald-100 text-[10px] px-2 py-0.5 rounded-full font-bold">
                  {policy.tier} Plan
                </span>
                {policy.meetsIrccMandate && (
                  <span className="bg-amber-400 text-slate-950 text-[10px] px-2 py-0.5 rounded-full font-black">
                    IRCC Certified
                  </span>
                )}
              </div>
              <h2 id="modal-policy-title" className="text-lg sm:text-xl font-extrabold text-white leading-tight">
                {policy.name}
              </h2>
              <p className="text-xs text-emerald-100 mt-1">
                {policy.tagline}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-emerald-200 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Underwriter Trust Stats Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-slate-100/80 p-3 sm:px-6 border-b border-slate-200 text-xs">
          <div>
            <span className="text-slate-500 block text-[11px]">Underwriter:</span>
            <span className="font-bold text-slate-900 line-clamp-1">{provider.underwriter}</span>
          </div>
          <div>
            <span className="text-slate-500 block text-[11px]">Claim Settlement:</span>
            <span className="font-bold text-emerald-800 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> {provider.claimSettlementRatio}%
            </span>
          </div>
          <div>
            <span className="text-slate-500 block text-[11px]">Direct Hospital Billing:</span>
            <span className="font-bold text-slate-900">
              {provider.directBillingAvailable ? 'Yes (All Canadian Clinics)' : 'Reimbursement'}
            </span>
          </div>
          <div>
            <span className="text-slate-500 block text-[11px]">Visa Refusal Policy:</span>
            <span className="font-bold text-emerald-800">
              {provider.fullRefundOnVisaDenial ? '100% Full Refund' : 'Standard Terms'}
            </span>
          </div>
        </div>

        {/* Modal Tab Switcher */}
        <div className="flex border-b border-slate-200 px-5 bg-white text-xs font-semibold overflow-x-auto no-scrollbar">
          {[
            { id: 'benefits', label: 'IRCC Mandated Inclusions' },
            { id: 'stability', label: 'Pre-Existing Stability Clause' },
            { id: 'refund', label: 'Refund & Cancellation Policy' },
            { id: 'simulation', label: 'Canadian Claim Simulator' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-3 px-3.5 border-b-2 whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'border-emerald-700 text-emerald-800 font-bold'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Modal Body Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4 flex-1 text-sm text-slate-700">
          {/* TAB 1: IRCC Inclusions */}
          {activeTab === 'benefits' && (
            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2.5">
                  Core Inclusions & Hospitalization Benefits
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {policy.keyHighlights.map((hl, i) => (
                    <div key={i} className="flex items-start gap-2 bg-emerald-50/50 p-2.5 rounded-lg border border-emerald-100 text-xs">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span className="font-medium text-slate-800">{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sub-Limits Grid */}
              <div className="mt-4 pt-4 border-t border-slate-200">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2.5">
                  Standard Super Visa Policy Sub-Limits
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                    <span className="text-slate-500 block text-[11px]">Hospital Room:</span>
                    <span className="font-bold text-slate-900">{policy.hospitalRoomCover}</span>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                    <span className="text-slate-500 block text-[11px]">Repatriation of Remains:</span>
                    <span className="font-bold text-slate-900 font-mono">
                      {InsuranceCalculatorService.formatCurrency(policy.repatriationOfRemainsLimit, currency)}
                    </span>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                    <span className="text-slate-500 block text-[11px]">Emergency Dental:</span>
                    <span className="font-bold text-slate-900 font-mono">
                      {InsuranceCalculatorService.formatCurrency(policy.emergencyDentalLimit, currency)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Pros & Cons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 pt-4 border-t border-slate-200">
                <div className="bg-emerald-50/70 p-3.5 rounded-xl border border-emerald-200">
                  <h5 className="text-xs font-bold text-emerald-950 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" /> Plan Advantages
                  </h5>
                  <ul className="space-y-1.5 text-xs text-emerald-900">
                    {policy.pros.map((p, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-emerald-600 font-bold">•</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-amber-50/70 p-3.5 rounded-xl border border-amber-200">
                  <h5 className="text-xs font-bold text-amber-950 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-700" /> Plan Watchouts
                  </h5>
                  <ul className="space-y-1.5 text-xs text-amber-900">
                    {policy.cons.map((c, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-amber-600 font-bold">•</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Stability Clause */}
          {activeTab === 'stability' && (
            <div className="space-y-4">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs space-y-2">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-700" />
                  <span className="font-bold text-slate-900 text-sm">
                    {policy.preExistingStabilityDays}-Day Stability Clause Definition
                  </span>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  In Canadian travel and Super Visa insurance, a pre-existing condition (such as high blood pressure, cholesterol, or Type-2 diabetes) is considered <strong>stable</strong> if, during the {policy.preExistingStabilityDays} days prior to the policy effective date:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-slate-700">
                  <li>There has been no new medical diagnosis or treatment prescribed.</li>
                  <li>There has been no change in medication or dosage (routine generic brand substitutions are permitted).</li>
                  <li>There have been no hospitalizations or specialist referrals recommended.</li>
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold text-red-900 uppercase tracking-wider mb-2">
                  General Exclusions
                </h4>
                <ul className="space-y-2 text-xs">
                  {policy.exclusions.map((ex, idx) => (
                    <li key={idx} className="flex items-start gap-2 bg-red-50/50 p-2.5 rounded-lg border border-red-100 text-red-900">
                      <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* TAB 3: Refund Policy */}
          {activeTab === 'refund' && (
            <div className="space-y-3 text-xs">
              <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200 text-emerald-950 space-y-2">
                <span className="font-bold text-sm block">100% Full Refund on Canadian Visa Refusal</span>
                <p>
                  If Immigration, Refugees and Citizenship Canada (IRCC) refuses your parent or grandparent’s Super Visa application, you are entitled to a <strong>100% full refund</strong> of all premiums paid.
                </p>
                <div className="text-[11px] text-emerald-800">
                  <strong>Requirements:</strong> Simply submit a copy of the official IRCC refusal letter to our office prior to or shortly after the effective date.
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                <span className="font-bold text-slate-900 block">Early Return Pro-Rated Refund</span>
                <p className="text-slate-600">
                  If the visitor returns to their home country before the 365-day policy period expires and has had zero claims filed under the policy, a pro-rated refund for the unused days will be processed (subject to underwriter administrative fee, usually $25-$50).
                </p>
              </div>
            </div>
          )}

          {/* TAB 4: Canadian Claim Simulator */}
          {activeTab === 'simulation' && (
            <div className="space-y-4">
              <div className="bg-emerald-50/60 p-4 rounded-xl border border-emerald-200 text-xs">
                <div className="flex items-center gap-2 mb-2">
                  <Calculator className="w-4 h-4 text-emerald-700" />
                  <h4 className="font-bold text-emerald-950 uppercase tracking-wider">
                    Hospital Emergency Claim Simulation (Canada)
                  </h4>
                </div>
                <p className="text-slate-600 mb-3">
                  Canadian hospital emergency rooms can charge non-residents $3,000 to $10,000 per day. Here is how this policy protects your family:
                </p>

                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-medium text-slate-700">Sample Canadian Incurred Bill:</span>
                    <span className="font-mono font-bold text-emerald-800 text-base">
                      {InsuranceCalculatorService.formatCurrency(simulatedClaimAmount, currency)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="3000"
                    max="60000"
                    step="2000"
                    value={simulatedClaimAmount}
                    onChange={(e) => setSimulatedClaimAmount(Number(e.target.value))}
                    className="w-full accent-emerald-700 cursor-pointer"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 bg-emerald-100/70 rounded-xl border border-emerald-300 text-center">
                  <span className="text-xs text-emerald-900 font-semibold block">
                    Underwriter Direct Billing Payout:
                  </span>
                  <span className="text-2xl font-black text-emerald-800 font-mono block mt-1">
                    {InsuranceCalculatorService.formatCurrency(estimatedInsurerPays, currency)}
                  </span>
                  <span className="text-[10px] text-emerald-700 mt-0.5 block">
                    Settled directly with Canadian hospital
                  </span>
                </div>

                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center">
                  <span className="text-xs text-slate-600 font-semibold block">
                    Your Share (With $0 Deductible):
                  </span>
                  <span className="text-2xl font-black text-slate-800 font-mono block mt-1">
                    {InsuranceCalculatorService.formatCurrency(estimatedUserShare, currency)}
                  </span>
                  <span className="text-[10px] text-slate-500 mt-0.5 block">
                    100% of eligible emergency fees covered
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenBooking();
            }}
            className="w-full sm:w-auto px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5"
          >
            <Calendar className="w-3.5 h-3.5" /> Book 1-on-1 Advisor Review
          </button>

          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold rounded-lg transition-colors"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
};
