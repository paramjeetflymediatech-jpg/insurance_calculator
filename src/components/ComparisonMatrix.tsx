import React, { useState } from 'react';
import {
  Currency,
  Policy,
  QuoteBreakdown
} from '../types/insurance';
import { InsuranceCalculatorService } from '../services/calculatorEngine';
import {
  Check,
  X,
  Plus,
  Trash2,
  Info,
  ShieldCheck,
  Star,
  Zap,
  Sparkles,
  Calendar
} from 'lucide-react';

interface ComparisonMatrixProps {
  quotes: QuoteBreakdown[];
  selectedPolicyIds: string[];
  onToggleCompare: (policyId: string) => void;
  onClearComparison: () => void;
  currency: Currency;
  onOpenPolicyDetails: (policy: Policy) => void;
  onOpenBooking: () => void;
}

export const ComparisonMatrix: React.FC<ComparisonMatrixProps> = ({
  quotes,
  selectedPolicyIds,
  onToggleCompare,
  onClearComparison,
  currency,
  onOpenPolicyDetails,
  onOpenBooking
}) => {
  const [highlightDifferencesOnly, setHighlightDifferencesOnly] = useState(false);
  const [filterDirectBillingOnly, setFilterDirectBillingOnly] = useState<boolean>(false);
  const [filterMonthlyPaymentOnly, setFilterMonthlyPaymentOnly] = useState<boolean>(false);

  // Filter quotes based on user filters
  const filteredQuotes = quotes.filter((q) => {
    if (filterDirectBillingOnly && !q.provider.directBillingAvailable) return false;
    if (filterMonthlyPaymentOnly && !q.policy.monthlyPaymentSupported) return false;
    return true;
  });

  const comparedQuotes = quotes.filter((q) => selectedPolicyIds.includes(q.policyId));
  const activeComparison = comparedQuotes.length > 0 ? comparedQuotes : filteredQuotes.slice(0, 3);

  // Helper to determine if a row differs across compared policies
  const isRowDifferent = (getter: (q: QuoteBreakdown) => any) => {
    if (activeComparison.length <= 1) return false;
    const firstVal = JSON.stringify(getter(activeComparison[0]));
    return activeComparison.some((q) => JSON.stringify(getter(q)) !== firstVal);
  };

  const renderRow = (
    label: string,
    subLabel: string,
    getValue: (q: QuoteBreakdown) => React.ReactNode,
    compareValGetter: (q: QuoteBreakdown) => any
  ) => {
    const differs = isRowDifferent(compareValGetter);
    if (highlightDifferencesOnly && !differs) {
      return null;
    }

    return (
      <tr className={`border-b border-slate-200/80 hover:bg-slate-50/70 transition-colors ${differs ? 'bg-amber-50/20' : ''}`}>
        <th
          scope="row"
          className="sticky left-0 z-10 bg-white/95 backdrop-blur-xs py-3.5 px-4 text-left border-r border-slate-200 shadow-xs max-w-[220px] sm:max-w-[260px]"
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs sm:text-sm font-semibold text-slate-900 block">
                {label}
              </span>
              {subLabel && (
                <span className="text-[11px] text-slate-500 block font-normal">
                  {subLabel}
                </span>
              )}
            </div>
            {differs && (
              <span className="ml-2 inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800" title="Values differ among compared plans">
                Diff
              </span>
            )}
          </div>
        </th>

        {activeComparison.map((q) => (
          <td
            key={q.policyId}
            className={`py-3.5 px-4 text-center align-middle text-xs sm:text-sm text-slate-800 ${
              differs ? 'bg-amber-50/30 font-medium' : ''
            }`}
          >
            {getValue(q)}
          </td>
        ))}
      </tr>
    );
  };

  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Table Toolbar & Filters */}
      <div className="p-4 sm:p-5 bg-slate-50/80 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 id="comparison-table-heading" className="text-base sm:text-lg font-bold text-slate-900">
              Side-by-Side Underwriter Comparison Matrix
            </h2>
            <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2 py-0.5 rounded-full">
              {activeComparison.length} Plans Pinned
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Compare official Canadian underwriters (TuGo, Manulife, Travelance, Allianz, GMS, 21st Century) side-by-side.
          </p>
        </div>

        {/* Comparison Table Controls */}
        <div className="flex items-center flex-wrap gap-2.5">
          {/* Difference Highlighter Toggle */}
          <label className="flex items-center space-x-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 px-3 py-1.5 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors">
            <input
              type="checkbox"
              checked={highlightDifferencesOnly}
              onChange={(e) => setHighlightDifferencesOnly(e.target.checked)}
              className="rounded text-amber-600 focus:ring-amber-500 w-4 h-4"
            />
            <span className="flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" /> Highlight Differences Only
            </span>
          </label>

          {/* Monthly Payment Support Toggle */}
          <label className="flex items-center space-x-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 px-3 py-1.5 rounded-lg cursor-pointer hover:bg-slate-50">
            <input
              type="checkbox"
              checked={filterMonthlyPaymentOnly}
              onChange={(e) => setFilterMonthlyPaymentOnly(e.target.checked)}
              className="rounded text-emerald-700 focus:ring-emerald-500 w-4 h-4"
            />
            <span>Monthly Plans Only</span>
          </label>

          {/* Direct Billing Only Toggle */}
          <label className="flex items-center space-x-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 px-3 py-1.5 rounded-lg cursor-pointer hover:bg-slate-50">
            <input
              type="checkbox"
              checked={filterDirectBillingOnly}
              onChange={(e) => setFilterDirectBillingOnly(e.target.checked)}
              className="rounded text-emerald-700 focus:ring-emerald-500 w-4 h-4"
            />
            <span>Direct Billing Only</span>
          </label>

          {selectedPolicyIds.length > 0 && (
            <button
              type="button"
              onClick={onClearComparison}
              className="text-xs text-red-600 hover:text-red-800 hover:bg-red-50 px-2.5 py-1.5 rounded-lg border border-red-200 transition-colors flex items-center gap-1 font-medium"
            >
              <Trash2 className="w-3.5 h-3.5" /> Reset Selection
            </button>
          )}
        </div>
      </div>

      {/* Accessible Responsive Scrollable Table Wrapper */}
      <div
        tabIndex={0}
        role="region"
        aria-labelledby="comparison-table-heading"
        className="table-wrapper overflow-x-auto relative focus:outline-hidden focus:ring-2 focus:ring-emerald-500 focus:ring-offset-1 max-h-[85vh]"
      >
        <table className="w-full border-collapse text-left min-w-[760px]">
          <caption id="comparison-table-caption" className="sr-only">
            Comparison matrix of Canadian Super Visa and visitor insurance underwriters
          </caption>

          {/* STICKY COLUMN HEADERS */}
          <thead className="sticky top-0 z-20 bg-slate-100/95 backdrop-blur-md shadow-xs">
            <tr className="border-b-2 border-slate-300">
              <th
                scope="col"
                className="sticky left-0 z-30 bg-slate-100/95 backdrop-blur-md py-4 px-4 text-xs font-bold text-slate-600 uppercase tracking-wider border-r border-slate-300 w-[240px] sm:w-[260px]"
              >
                Coverage Features & Metrics
              </th>

              {activeComparison.map((q) => {
                const isSelected = selectedPolicyIds.includes(q.policyId);
                return (
                  <th
                    key={q.policyId}
                    scope="col"
                    className="py-4 px-4 text-center align-top min-w-[230px] max-w-[290px] bg-slate-100/95 border-r border-slate-200 last:border-r-0"
                  >
                    {/* Badge */}
                    <div className="h-6 flex items-center justify-center mb-1">
                      {q.policy.badge ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-700 text-white shadow-2xs">
                          <Zap className="w-3 h-3 text-amber-300" /> {q.policy.badge}
                        </span>
                      ) : (
                        <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                          {q.policy.tier} Tier
                        </span>
                      )}
                    </div>

                    {/* Policy and Underwriter Name */}
                    <div className="font-extrabold text-slate-900 text-base leading-snug">
                      {q.policy.name}
                    </div>
                    <div className="text-xs font-semibold text-emerald-800 flex items-center justify-center gap-1 mt-0.5">
                      <span className="text-sm">{q.provider.logo}</span>
                      <span>{q.provider.name}</span>
                    </div>

                    {/* Calculated Price Box */}
                    <div className="mt-3 p-3 bg-white rounded-xl border border-slate-200 shadow-2xs">
                      {q.policy.monthlyPaymentSupported ? (
                        <div>
                          <div className="text-xl sm:text-2xl font-black text-emerald-800 font-mono tracking-tight">
                            {InsuranceCalculatorService.formatCurrency(q.monthlyInstallmentAmount, currency)}
                            <span className="text-xs font-normal text-slate-500">/mo</span>
                          </div>
                          <div className="text-[11px] text-slate-600 mt-0.5 font-medium">
                            Deposit: {InsuranceCalculatorService.formatCurrency(q.monthlyDepositAmount, currency)} • 10 payments
                          </div>
                          <div className="text-[10px] text-slate-400 mt-0.5 font-mono">
                            Total 1-Year: {InsuranceCalculatorService.formatCurrency(q.totalAnnualPremium, currency)}
                          </div>
                        </div>
                      ) : (
                        <div>
                          <div className="text-xl sm:text-2xl font-black text-emerald-800 font-mono tracking-tight">
                            {InsuranceCalculatorService.formatCurrency(q.totalAnnualPremium, currency)}
                          </div>
                          <div className="text-[11px] text-slate-500 font-medium">
                            Full 1-Year (365 Days) Total
                          </div>
                          <div className="text-[10px] text-slate-400 mt-0.5 font-mono">
                            ${q.totalDailyRate}/day combined
                          </div>
                        </div>
                      )}

                      {q.savingsVsHighest > 0 && (
                        <div className="text-[10px] text-emerald-800 bg-emerald-50 font-bold rounded px-1.5 py-0.5 mt-1.5 inline-block border border-emerald-200/60">
                          Save {InsuranceCalculatorService.formatCurrency(q.savingsVsHighest, currency)} vs highest quote
                        </div>
                      )}
                    </div>

                    {/* Value Score Meter */}
                    <div className="mt-2.5 flex items-center justify-center gap-2">
                      <div className="w-full bg-slate-200 rounded-full h-2 max-w-[120px] overflow-hidden">
                        <div
                          className="bg-emerald-600 h-2 rounded-full"
                          style={{ width: `${q.valueScore}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold text-slate-800 font-mono">
                        {q.valueScore}/100
                      </span>
                    </div>

                    {/* Actions: Specs, Pin/Unpin, Consult */}
                    <div className="mt-3 flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenPolicyDetails(q.policy)}
                        className="text-xs bg-slate-200 hover:bg-slate-300 text-slate-800 px-2.5 py-1.5 rounded-md font-semibold transition-colors flex items-center gap-1"
                        title="View Full Policy Wording & Exclusions"
                      >
                        <Info className="w-3.5 h-3.5" /> Details
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleCompare(q.policyId)}
                        className={`text-xs px-2.5 py-1.5 rounded-md font-semibold transition-colors flex items-center gap-1 ${
                          isSelected
                            ? 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200'
                            : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-300'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Trash2 className="w-3.5 h-3.5" /> Unpin
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" /> Pin
                          </>
                        )}
                      </button>
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>

          {/* TABLE BODY */}
          <tbody className="divide-y divide-slate-200">
            {/* 1. Canadian Regulatory & IRCC Mandate */}
            <tr className="bg-slate-50/80 font-bold text-xs uppercase text-slate-600 tracking-wider">
              <th scope="row" className="py-2.5 px-4 sticky left-0 z-10 bg-slate-50/95 border-r border-slate-200">
                1. IRCC Super Visa Compliance & Guarantees
              </th>
              <td colSpan={activeComparison.length} className="py-2.5 px-4 text-left font-medium text-slate-400">
                Government of Canada Super Visa Requirements
              </td>
            </tr>

            {renderRow(
              '100% Meets IRCC Super Visa Criteria',
              'Valid for 365 days, min $100k, hospital & repatriation',
              () => (
                <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-bold text-xs bg-emerald-100 text-emerald-800">
                  <ShieldCheck className="w-3.5 h-3.5" /> 100% IRCC Approved
                </div>
              ),
              (q) => q.policy.meetsIrccMandate
            )}

            {renderRow(
              'Visa Refusal Full Refund Guarantee',
              '100% refund if IRCC denies Super Visa',
              (q) =>
                q.provider.fullRefundOnVisaDenial ? (
                  <span className="text-emerald-700 font-bold text-xs inline-flex items-center gap-1">
                    <Check className="w-4 h-4 text-emerald-600" /> 100% Refund Guarantee
                  </span>
                ) : (
                  <span className="text-slate-500 text-xs">Standard refund fees apply</span>
                ),
              (q) => q.provider.fullRefundOnVisaDenial
            )}

            {renderRow(
              'Direct Hospital Billing Across Canada',
              'Hospital bills insurer directly without out-of-pocket cash',
              (q) =>
                q.provider.directBillingAvailable ? (
                  <span className="text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md font-bold text-xs inline-flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 text-emerald-600" /> Direct Billing Available
                  </span>
                ) : (
                  <span className="text-amber-800 text-xs">Pay & Reimburse</span>
                ),
              (q) => q.provider.directBillingAvailable
            )}

            {/* 2. Pre-Existing Conditions & Health Protection */}
            <tr className="bg-slate-50/80 font-bold text-xs uppercase text-slate-600 tracking-wider">
              <th scope="row" className="py-2.5 px-4 sticky left-0 z-10 bg-slate-50/95 border-r border-slate-200">
                2. Pre-Existing Conditions & Stability
              </th>
              <td colSpan={activeComparison.length} className="py-2.5 px-4 text-left font-medium text-slate-400">
                Coverage for controlled diabetes, blood pressure, etc.
              </td>
            </tr>

            {renderRow(
              'Stability Period Window',
              'Required days without medication change',
              (q) => (
                <span className={`font-bold ${q.policy.preExistingStabilityDays <= 90 ? 'text-emerald-700' : 'text-slate-800'}`}>
                  {q.policy.preExistingStabilityDays} Days Stability
                </span>
              ),
              (q) => q.policy.preExistingStabilityDays
            )}

            {renderRow(
              'Hospital Accommodation Covered',
              'Room category during hospitalization',
              (q) => (
                <span className="font-semibold text-slate-800">
                  {q.policy.hospitalRoomCover}
                </span>
              ),
              (q) => q.policy.hospitalRoomCover
            )}

            {renderRow(
              'Repatriation of Remains',
              'Mandatory Canadian Super Visa benefit',
              (q) => (
                <span className="font-bold text-slate-900 font-mono">
                  {InsuranceCalculatorService.formatCurrency(q.policy.repatriationOfRemainsLimit, currency)}
                </span>
              ),
              (q) => q.policy.repatriationOfRemainsLimit
            )}

            {renderRow(
              'Emergency Prescription Drugs',
              'Emergency medication during hospital admission',
              (q) => (
                <span className="font-semibold text-slate-800 font-mono">
                  {InsuranceCalculatorService.formatCurrency(q.policy.prescriptionDrugsLimit, currency)}
                </span>
              ),
              (q) => q.policy.prescriptionDrugsLimit
            )}

            {renderRow(
              'Side-Trips to USA & Worldwide',
              'Coverage during visits outside Canada',
              (q) =>
                q.policy.sideTripsCovered ? (
                  <span className="text-emerald-700 font-semibold inline-flex items-center gap-1">
                    <Check className="w-4 h-4 text-emerald-600" /> Covered (USA & Int’l)
                  </span>
                ) : (
                  <span className="text-slate-400 inline-flex items-center gap-1">
                    <X className="w-4 h-4 text-slate-400" /> Canada Only
                  </span>
                ),
              (q) => q.policy.sideTripsCovered
            )}

            {renderRow(
              'Emergency Dental Care',
              'Accidental or relief of acute pain',
              (q) => (
                <span className="font-semibold text-slate-800 font-mono">
                  {InsuranceCalculatorService.formatCurrency(q.policy.emergencyDentalLimit, currency)}
                </span>
              ),
              (q) => q.policy.emergencyDentalLimit
            )}

            {/* 3. Underwriter & Claims Reliability */}
            <tr className="bg-slate-50/80 font-bold text-xs uppercase text-slate-600 tracking-wider">
              <th scope="row" className="py-2.5 px-4 sticky left-0 z-10 bg-slate-50/95 border-r border-slate-200">
                3. Underwriter Financial Strength
              </th>
              <td colSpan={activeComparison.length} className="py-2.5 px-4 text-left font-medium text-slate-400">
                Canadian Licensed Life & Health Underwriters
              </td>
            </tr>

            {renderRow(
              'Legal Underwriter Entity',
              'Regulated Canadian insurance company',
              (q) => (
                <span className="text-xs font-medium text-slate-700 line-clamp-2">
                  {q.provider.underwriter}
                </span>
              ),
              (q) => q.provider.underwriter
            )}

            {renderRow(
              'Claim Settlement Ratio',
              'Historical claim payout track record',
              (q) => (
                <div className="font-bold text-emerald-800">
                  {q.provider.claimSettlementRatio}%
                </div>
              ),
              (q) => q.provider.claimSettlementRatio
            )}

            {renderRow(
              'Customer Satisfaction',
              'Google & Canadian Broker Reviews',
              (q) => (
                <div className="flex items-center justify-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                  <span className="font-bold text-slate-900">{q.provider.customerRating}</span>
                  <span className="text-slate-400 text-xs">({q.provider.reviewsCount.toLocaleString()})</span>
                </div>
              ),
              (q) => q.provider.customerRating
            )}
          </tbody>
        </table>
      </div>

      {/* Table Footer with Advisor Consultation CTA */}
      <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-slate-600">
          <Info className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>
            Need help selecting the best pre-existing stability clause for your parents?
          </span>
        </div>

        <button
          type="button"
          onClick={onOpenBooking}
          className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-lg transition-colors flex items-center gap-1.5"
        >
          <Calendar className="w-3.5 h-3.5" /> Book 15-Min Advisor Consultation
        </button>
      </div>
    </section>
  );
};
