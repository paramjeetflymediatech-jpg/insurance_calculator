import React from 'react';
import {
  CalculatorInputs,
  Currency,
  InsuranceCategory
} from '../types/insurance';
import { InsuranceCalculatorService } from '../services/calculatorEngine';
import {
  Users,
  RotateCcw,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

interface CalculatorFormProps {
  inputs: CalculatorInputs;
  onChangeInputs: (newInputs: CalculatorInputs) => void;
  currency: Currency;
  onApplyPreset: (presetName: string) => void;
  onRefreshQuotes: () => void;
  isLoading: boolean;
}

export const CalculatorForm: React.FC<CalculatorFormProps> = ({
  inputs,
  onChangeInputs,
  currency,
  onApplyPreset,
  onRefreshQuotes,
  isLoading
}) => {
  const updateField = <K extends keyof CalculatorInputs>(key: K, value: CalculatorInputs[K]) => {
    onChangeInputs({
      ...inputs,
      [key]: value
    });
  };

  const coveragePresets: Record<InsuranceCategory, number[]> = {
    super_visa: [100000, 150000, 200000, 300000],
    visitor: [25000, 50000, 100000, 150000],
    travel: [1000000, 2000000, 5000000],
    life: [250000, 500000, 1000000],
    health: [10000, 25000, 50000]
  };

  const activePresets = coveragePresets[inputs.category] || [100000, 150000, 200000, 300000];

  return (
    <div className="calculator-panel bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-7 transition-all">
      {/* Header & Quick Profiles */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-5 border-b border-slate-100 gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              {inputs.category === 'super_visa' ? 'Super Visa Insurance Calculator' : 'Insurance Policy Calculator'}
            </h2>
            <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-700" /> 100% IRCC Compliant
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Compare rates instantly across Canada’s top underwriters (TuGo, Manulife, Travelance, Allianz, GMS, 21st Century).
          </p>
        </div>

        {/* Quick Profiles / Presets */}
        <div className="flex items-center flex-wrap gap-1.5">
          <span className="text-xs text-slate-400 font-medium flex items-center gap-1 mr-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Presets:
          </span>
          <button
            type="button"
            onClick={() => onApplyPreset('single-parent-65')}
            className="text-xs bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 border border-slate-200 px-2.5 py-1 rounded-md transition-colors font-medium"
          >
            Single Parent (65y)
          </button>
          <button
            type="button"
            onClick={() => onApplyPreset('parents-couple')}
            className="text-xs bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 border border-slate-200 px-2.5 py-1 rounded-md transition-colors font-medium"
          >
            Parents Couple (5% Off)
          </button>
          <button
            type="button"
            onClick={() => onApplyPreset('senior-75')}
            className="text-xs bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 border border-slate-200 px-2.5 py-1 rounded-md transition-colors font-medium"
          >
            Senior (75y)
          </button>
          <button
            type="button"
            onClick={() => onApplyPreset('reset')}
            className="text-xs text-slate-500 hover:text-slate-900 p-1 rounded-md hover:bg-slate-100 transition-colors"
            title="Reset to Defaults"
            aria-label="Reset Calculator"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Accessible Form */}
      <form onSubmit={(e) => e.preventDefault()} className="mt-6 space-y-6">
        {/* FIELDSET 1: Coverage Amount & Payment Plan */}
        <fieldset className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <legend className="text-sm font-semibold text-slate-800 uppercase tracking-wider mb-3">
            1. Coverage Limit & Payment Option
          </legend>

          {/* Sum Insured / Coverage Amount */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-slate-50/70 p-4 rounded-xl border border-slate-200/80">
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="coverageAmount" className="text-sm font-semibold text-slate-800">
                Medical Coverage Limit (Emergency Sum Insured):
              </label>
              <span className="text-lg font-extrabold text-emerald-800 font-mono">
                {InsuranceCalculatorService.formatCurrency(inputs.coverageAmount, currency)}
              </span>
            </div>

            {/* Slider */}
            <input
              type="range"
              id="coverageAmount"
              name="coverageAmount"
              min={inputs.category === 'super_visa' ? 100000 : 25000}
              max={inputs.category === 'super_visa' ? 500000 : 300000}
              step={25000}
              value={inputs.coverageAmount}
              onChange={(e) => updateField('coverageAmount', Number(e.target.value))}
              className="w-full accent-emerald-700 cursor-pointer h-2 bg-slate-200 rounded-lg"
              aria-describedby="coverage-help"
            />

            {/* Quick Chips */}
            <div className="flex items-center justify-between mt-3 flex-wrap gap-1">
              <span id="coverage-help" className="text-xs text-slate-400">
                {inputs.category === 'super_visa' ? 'Min $100k required by IRCC:' : 'Quick select:'}
              </span>
              <div className="flex gap-1.5 flex-wrap">
                {activePresets.map((presetAmt) => (
                  <button
                    key={presetAmt}
                    type="button"
                    onClick={() => updateField('coverageAmount', presetAmt)}
                    className={`text-xs px-2.5 py-1 rounded-md font-mono transition-colors ${
                      inputs.coverageAmount === presetAmt
                        ? 'bg-emerald-700 text-white font-bold'
                        : 'bg-white border border-slate-200 text-slate-700 hover:border-emerald-500'
                    }`}
                  >
                    {InsuranceCalculatorService.formatCurrency(presetAmt, currency)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Payment Plan Switcher (Monthly Financing vs Full 1-Year Payment) */}
          <div className="lg:col-span-5 bg-slate-50/70 p-4 rounded-xl border border-slate-200/80 flex flex-col justify-between">
            <div>
              <span className="text-sm font-semibold text-slate-800 block mb-1">
                Payment Option:
              </span>
              <span className="text-xs text-slate-500 block mb-2">
                Super Visa monthly financing allows 2-month deposit + 10 monthly installments.
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <label
                className={`flex flex-col items-center justify-center p-2.5 rounded-lg text-xs font-semibold cursor-pointer border text-center transition-all ${
                  inputs.paymentFrequency === 'full'
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <input
                  type="radio"
                  name="paymentFrequency"
                  value="full"
                  checked={inputs.paymentFrequency === 'full'}
                  onChange={() => updateField('paymentFrequency', 'full')}
                  className="sr-only"
                />
                <span className="font-bold">Full 1-Year Payment</span>
                <span className={`text-[10px] mt-0.5 ${inputs.paymentFrequency === 'full' ? 'text-emerald-100' : 'text-slate-400'}`}>
                  Standard Upfront
                </span>
              </label>

              <label
                className={`flex flex-col items-center justify-center p-2.5 rounded-lg text-xs font-semibold cursor-pointer border text-center transition-all ${
                  inputs.paymentFrequency === 'monthly'
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <input
                  type="radio"
                  name="paymentFrequency"
                  value="monthly"
                  checked={inputs.paymentFrequency === 'monthly'}
                  onChange={() => updateField('paymentFrequency', 'monthly')}
                  className="sr-only"
                />
                <span className="font-bold">Monthly Payment Plan</span>
                <span className={`text-[10px] mt-0.5 ${inputs.paymentFrequency === 'monthly' ? 'text-emerald-100' : 'text-emerald-700 font-bold'}`}>
                  Deposit + 10 Mos
                </span>
              </label>
            </div>
          </div>
        </fieldset>

        {/* FIELDSET 2: Traveler Demographics & Couple Option */}
        <fieldset className="bg-slate-50/50 p-4 sm:p-5 rounded-xl border border-slate-200/70">
          <legend className="text-sm font-semibold text-slate-800 uppercase tracking-wider mb-2">
            2. Traveler Details & Demographics
          </legend>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Primary Traveler Age */}
            <div>
              <label htmlFor="primaryAge" className="block text-xs font-semibold text-slate-700 mb-1">
                Primary Traveler Age:
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  id="primaryAge"
                  name="primaryAge"
                  min="20"
                  max="99"
                  value={inputs.primaryAge}
                  onChange={(e) => updateField('primaryAge', Number(e.target.value))}
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm font-semibold text-slate-900 focus:outline-emerald-600 focus:border-emerald-600"
                />
                <span className="text-xs text-slate-500 whitespace-nowrap">years</span>
              </div>
            </div>

            {/* Destination Province */}
            <div>
              <label htmlFor="destinationProvince" className="block text-xs font-semibold text-slate-700 mb-1">
                Destination Province:
              </label>
              <select
                id="destinationProvince"
                value={inputs.destinationProvince}
                onChange={(e) => updateField('destinationProvince', e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-emerald-600"
              >
                <option value="AB">Alberta (Calgary / Edmonton)</option>
                <option value="ON">Ontario (Toronto / Ottawa)</option>
                <option value="BC">British Columbia (Vancouver)</option>
                <option value="QC">Quebec (Montreal)</option>
                <option value="MB">Manitoba (Winnipeg)</option>
                <option value="SK">Saskatchewan (Regina)</option>
                <option value="NS">Nova Scotia (Halifax)</option>
              </select>
            </div>

            {/* Pre-Existing Conditions Option */}
            <div>
              <label htmlFor="preExistingOption" className="block text-xs font-semibold text-slate-700 mb-1">
                Pre-Existing Conditions:
              </label>
              <select
                id="preExistingOption"
                value={inputs.preExistingConditionOption}
                onChange={(e) => updateField('preExistingConditionOption', e.target.value as any)}
                className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-emerald-600"
              >
                <option value="none">No Pre-Existing Conditions</option>
                <option value="stable_90">Stable for 90 Days (Shortest)</option>
                <option value="stable_120">Stable for 120 Days (TuGo/Allianz)</option>
                <option value="stable_180">Stable for 180 Days (Standard)</option>
              </select>
            </div>

            {/* Deductible Discount Ladder */}
            <div>
              <label htmlFor="voluntaryDeductible" className="block text-xs font-semibold text-slate-700 mb-1">
                Deductible & Discount:
              </label>
              <select
                id="voluntaryDeductible"
                value={inputs.voluntaryDeductible}
                onChange={(e) => updateField('voluntaryDeductible', Number(e.target.value))}
                className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-emerald-600"
              >
                <option value="0">$0 Deductible (Zero Copay)</option>
                <option value="100">$100 Deductible (3% Discount)</option>
                <option value="250">$250 Deductible (5% Discount)</option>
                <option value="500">$500 Deductible (10% Discount)</option>
                <option value="1000">$1,000 Deductible (15% Discount)</option>
                <option value="2500">$2,500 Deductible (20% Discount)</option>
                <option value="5000">$5,000 Deductible (30% Discount)</option>
                <option value="10000">$10,000 Deductible (40% Discount)</option>
              </select>
            </div>

            {/* Secondary Traveler (Spouse/Parent) Toggle */}
            <div className="sm:col-span-2 lg:col-span-4 pt-3 border-t border-slate-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <label className="flex items-center space-x-2.5 cursor-pointer bg-white px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-800 hover:border-emerald-600 transition-colors">
                <input
                  type="checkbox"
                  checked={inputs.hasSecondaryTraveler}
                  onChange={(e) => updateField('hasSecondaryTraveler', e.target.checked)}
                  className="rounded text-emerald-700 focus:ring-emerald-500 w-4 h-4"
                />
                <span className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-emerald-700" />
                  Add Secondary Traveler / Spouse
                </span>
                <span className="bg-emerald-100 text-emerald-800 font-bold text-[10px] px-2 py-0.5 rounded-full">
                  5% Couple Discount
                </span>
              </label>

              {inputs.hasSecondaryTraveler && (
                <div className="flex items-center space-x-2 bg-emerald-50/70 px-3 py-1.5 rounded-lg border border-emerald-200">
                  <label htmlFor="secondaryAge" className="text-xs font-semibold text-emerald-950">
                    Spouse / 2nd Parent Age:
                  </label>
                  <input
                    type="number"
                    id="secondaryAge"
                    min="20"
                    max="99"
                    value={inputs.secondaryAge}
                    onChange={(e) => updateField('secondaryAge', Number(e.target.value))}
                    className="w-20 bg-white border border-slate-300 rounded px-2 py-1 text-xs font-bold text-slate-900 focus:outline-emerald-600"
                  />
                  <span className="text-xs text-slate-500">years</span>
                </div>
              )}

              {/* Trip Duration if visitor or travel */}
              {inputs.category !== 'super_visa' && (
                <div className="flex items-center space-x-2 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
                  <label htmlFor="tripDurationDays" className="text-xs font-semibold text-slate-700">
                    Trip Days:
                  </label>
                  <input
                    type="number"
                    id="tripDurationDays"
                    min="1"
                    max="365"
                    value={inputs.tripDurationDays}
                    onChange={(e) => updateField('tripDurationDays', Number(e.target.value))}
                    className="w-16 bg-slate-50 border border-slate-300 rounded px-2 py-1 text-xs font-bold text-slate-900"
                  />
                </div>
              )}

              {/* Instant Refresh / Recalculate Button */}
              <div className="sm:ml-auto">
                <button
                  type="button"
                  onClick={onRefreshQuotes}
                  disabled={isLoading}
                  className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-lg transition-colors text-xs flex items-center gap-1.5 shadow-sm shadow-emerald-700/20"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>{isLoading ? 'Querying Underwriters...' : 'Recalculate Live Quotes'}</span>
                </button>
              </div>
            </div>
          </div>
        </fieldset>
      </form>
    </div>
  );
};
