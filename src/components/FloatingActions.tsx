import React, { useState } from 'react';
import {
  Calendar,
  Phone,
  ShieldCheck,
  ChevronUp
} from 'lucide-react';
import { BROKER_CONTACT } from '../data/providersData';

interface FloatingActionsProps {
  onOpenBooking: () => void;
  onScrollToTop: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({
  onOpenBooking,
  onScrollToTop
}) => {
  const [showCallDropdown, setShowCallDropdown] = useState(false);

  return (
    <aside aria-label="Quick Actions" className="fixed bottom-5 left-5 z-40 flex flex-col items-start gap-2.5 print:hidden">
      {/* Call Direct Popup */}
      {showCallDropdown && (
        <div className="bg-slate-900 text-white rounded-xl shadow-xl p-3.5 mb-1 max-w-xs border border-slate-700 animate-in fade-in slide-in-from-bottom-2 duration-150">
          <div className="flex items-center gap-1.5 text-xs text-amber-300 font-bold mb-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Speak With a Licensed Canadian Broker</span>
          </div>
          <p className="text-[11px] text-slate-300 mb-2.5">
            Call our Alberta office directly for immediate assistance with Super Visa requirements:
          </p>
          <a
            href={`tel:${BROKER_CONTACT.phone}`}
            className="flex items-center justify-center gap-2 w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-black tracking-wide transition-colors"
          >
            <Phone className="w-3.5 h-3.5" /> {BROKER_CONTACT.phone}
          </a>
        </div>
      )}

      {/* Floating Action Buttons Inspired by Insure Horizons */}
      <div className="flex flex-col gap-2">
        <button
          type="button"
          onClick={onOpenBooking}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold shadow-lg shadow-emerald-900/30 border-2 border-amber-400 transition-all hover:scale-105 cursor-pointer"
        >
          <Calendar className="w-4 h-4 text-amber-300" />
          <span>Book Advisor Meeting</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowCallDropdown(!showCallDropdown)}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-md border border-slate-700 transition-all hover:scale-105 cursor-pointer"
          >
            <Phone className="w-3.5 h-3.5 text-emerald-400" />
            <span>Call 587-572-7000</span>
          </button>

          <button
            type="button"
            onClick={onScrollToTop}
            className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-white shadow-md border border-slate-700 transition-colors"
            title="Scroll to Top"
            aria-label="Scroll to top"
          >
            <ChevronUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};
