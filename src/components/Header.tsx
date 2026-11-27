import React from 'react';
import {
  Shield,
  Plane,
  HeartHandshake,
  UserCheck,
  HeartPulse,
  Printer,
  Sparkles,
  Phone,
  Calendar,
  CheckCircle2,
  MapPin
} from 'lucide-react';
import { Currency, InsuranceCategory } from '../types/insurance';
import { BROKER_CONTACT } from '../data/providersData';

interface HeaderProps {
  currentCategory: InsuranceCategory;
  onSelectCategory: (category: InsuranceCategory) => void;
  currency: Currency;
  onChangeCurrency: (currency: Currency) => void;
  comparedCount: number;
  onOpenCompareView: () => void;
  onPrintReport: () => void;
  onOpenBooking: () => void;
  apiMode: 'demo' | 'live';
  onOpenApiInspector: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentCategory,
  onSelectCategory,
  currency,
  onChangeCurrency,
  comparedCount,
  onOpenCompareView,
  onPrintReport,
  onOpenBooking,
  apiMode,
  onOpenApiInspector
}) => {
  const categories: { id: InsuranceCategory; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'super_visa', label: 'Super Visa Insurance', icon: <span className="text-base">🍁</span>, badge: 'IRCC 100%' },
    { id: 'visitor', label: 'Visitors to Canada', icon: <Plane className="w-4 h-4" /> },
    { id: 'travel', label: 'Travel Insurance', icon: <HeartHandshake className="w-4 h-4" /> },
    { id: 'life', label: 'Term Life & CI', icon: <UserCheck className="w-4 h-4" /> },
    { id: 'health', label: 'Health & Dental', icon: <HeartPulse className="w-4 h-4" /> },
  ];

  return (
    <header className="site-header bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
      {/* Top Canadian Broker Credential Bar */}
      <div className="bg-slate-900 text-white text-[11px] py-1.5 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1.5 font-medium">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" /> Licensed Canadian Insurance Broker
            </span>
            <span className="hidden md:inline text-slate-500">•</span>
            <span className="hidden md:flex items-center gap-1 text-slate-300">
              <MapPin className="w-3 h-3 text-slate-400" /> {BROKER_CONTACT.address}
            </span>
          </div>

          <div className="flex items-center gap-4 text-slate-300">
            <a
              href={`tel:${BROKER_CONTACT.phone}`}
              className="flex items-center gap-1 text-amber-300 hover:text-amber-200 font-bold transition-colors"
            >
              <Phone className="w-3 h-3" /> Call: {BROKER_CONTACT.phone}
            </a>
            <span className="text-slate-600">|</span>
            <span className="text-emerald-400 font-semibold">100% Refund on Visa Denial</span>
          </div>
        </div>
      </div>

      {/* Main Brand Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Insure Horizons Brand Logo */}
          <div className="flex items-center space-x-3.5">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-emerald-800 via-emerald-700 to-green-600 flex items-center justify-center text-white shadow-md shadow-emerald-900/20 border border-emerald-600/30">
              <Shield className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  Insure<span className="text-emerald-700">Horizons</span>
                </span>
                <span className="bg-amber-100 text-amber-900 text-[10px] px-2 py-0.5 rounded-full font-bold border border-amber-300 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-700" /> Compare & Save
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block font-medium">
                Canada’s Premier Multi-Provider Super Visa & Insurance Brokerage
              </p>
            </div>
          </div>

          {/* Action Bar */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* API Mode Toggle / Inspector Pill */}
            <button
              type="button"
              onClick={onOpenApiInspector}
              className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono font-semibold border transition-colors ${
                apiMode === 'live'
                  ? 'bg-amber-50 text-amber-900 border-amber-300 hover:bg-amber-100'
                  : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
              }`}
              title="Configure Insurance Carrier API and view JSON payloads"
            >
              <span className={`w-2 h-2 rounded-full ${apiMode === 'live' ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'}`} />
              <span>{apiMode === 'live' ? 'Live API' : 'Demo API'}</span>
            </button>

            {/* Book Meeting Button (Like insurehorizons.ca) */}
            <button
              type="button"
              onClick={onOpenBooking}
              className="hidden md:flex items-center gap-1.5 px-3.5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-bold transition-colors shadow-xs"
            >
              <Calendar className="w-3.5 h-3.5" /> Book Advisor Meeting
            </button>

            {/* Compared Badge Pill */}
            <button
              type="button"
              onClick={onOpenCompareView}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                comparedCount > 0
                  ? 'bg-emerald-700 text-white shadow-sm hover:bg-emerald-800'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <span>Pinned:</span>
              <span className={`px-1.5 py-0.2 rounded-full text-xs font-bold ${comparedCount > 0 ? 'bg-white text-emerald-800' : 'bg-slate-300 text-slate-700'}`}>
                {comparedCount}
              </span>
            </button>

            {/* Currency Selector */}
            <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs font-medium">
              {(['CAD', 'USD', 'INR', 'EUR', 'GBP'] as Currency[]).map((cur) => (
                <button
                  key={cur}
                  type="button"
                  onClick={() => onChangeCurrency(cur)}
                  className={`px-2 py-1 rounded-md transition-colors ${
                    currency === cur
                      ? 'bg-white text-emerald-800 shadow-xs font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                  aria-label={`Switch currency to ${cur}`}
                >
                  {cur}
                </button>
              ))}
            </div>

            {/* Print Button */}
            <button
              type="button"
              onClick={onPrintReport}
              className="p-2 text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors border border-slate-200"
              title="Print or Save PDF Comparison Sheet"
              aria-label="Print Comparison Sheet"
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Insurance Product Navigation Tabs */}
        <nav
          className="flex space-x-1 sm:space-x-2 overflow-x-auto py-2 border-t border-slate-100 no-scrollbar"
          aria-label="Insurance products"
        >
          {categories.map((cat) => {
            const isActive = currentCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-emerald-700 text-white shadow-sm shadow-emerald-700/20 font-bold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
                {cat.badge && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                      isActive ? 'bg-amber-400 text-slate-950' : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {cat.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
