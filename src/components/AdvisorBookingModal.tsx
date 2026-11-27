import React, { useState } from 'react';
import {
  X,
  Calendar,
  Clock,
  Phone,
  Mail,
  User,
  ShieldCheck,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { BROKER_CONTACT } from '../data/providersData';

interface AdvisorBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdvisorBookingModal: React.FC<AdvisorBookingModalProps> = ({
  isOpen,
  onClose
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    meetingDate: '',
    meetingTime: '10:00 AM',
    notes: 'Inquiry regarding Canadian Super Visa Insurance quotes and pre-existing conditions stability.'
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
    >
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-150">
        {/* Top Header */}
        <div className="p-5 bg-gradient-to-r from-emerald-800 to-green-700 text-white flex items-start justify-between relative">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-amber-400 text-slate-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">
                1-on-1 Consultation
              </span>
              <span className="text-xs text-emerald-200">No Cost • No Obligation</span>
            </div>
            <h2 id="booking-modal-title" className="text-lg sm:text-xl font-extrabold text-white leading-tight">
              Book a Discovery Meeting
            </h2>
            <p className="text-xs text-emerald-100 mt-1">
              Speak directly with {BROKER_CONTACT.leadAdvisor}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-emerald-200 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Advisor Credentials Strip */}
        <div className="bg-amber-50/70 border-b border-amber-200/80 px-5 py-2.5 flex items-center justify-between text-xs text-amber-900">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
            <span className="font-semibold">{BROKER_CONTACT.brokerageName} • Calgary & Alberta</span>
          </div>
          <span className="font-mono font-bold text-emerald-800">{BROKER_CONTACT.phone}</span>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 text-xs text-slate-700 space-y-4">
          {submitted ? (
            <div className="text-center py-6 space-y-3">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Meeting Request Confirmed!
              </h3>
              <p className="text-slate-600 max-w-sm mx-auto">
                Thank you, <strong>{formData.fullName || 'Valued Client'}</strong>! Jas Hans will call you at{' '}
                <strong>{formData.phone || BROKER_CONTACT.phone}</strong> on{' '}
                <strong>{formData.meetingDate || 'your selected date'} at {formData.meetingTime}</strong> to walk through customized Super Visa quotes and answer all IRCC visa questions.
              </p>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-slate-500 font-mono text-[11px]">
                Confirmation reference sent to: {formData.email || 'your email'}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="mt-4 px-6 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-lg transition-colors text-xs"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <p className="text-slate-600">
                Need guidance comparing policy wordings, 100% IRCC Super Visa compliance, or finding the best pre-existing condition stability clause? Schedule your meeting below.
              </p>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Gurpreet Singh / John Miller"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-medium text-slate-900 focus:bg-white focus:outline-emerald-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-800 mb-1">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 587-555-0199"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-medium text-slate-900 focus:bg-white focus:outline-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-800 mb-1">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-medium text-slate-900 focus:bg-white focus:outline-emerald-600"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-800 mb-1">
                    Preferred Date <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Calendar className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="date"
                      required
                      value={formData.meetingDate}
                      onChange={(e) => setFormData({ ...formData, meetingDate: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-medium text-slate-900 focus:bg-white focus:outline-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-800 mb-1">
                    Preferred Time (MST)
                  </label>
                  <div className="relative">
                    <Clock className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <select
                      value={formData.meetingTime}
                      onChange={(e) => setFormData({ ...formData, meetingTime: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-semibold text-slate-900 focus:bg-white focus:outline-emerald-600"
                    >
                      <option value="9:30 AM">9:30 AM MST</option>
                      <option value="11:00 AM">11:00 AM MST</option>
                      <option value="1:30 PM">1:30 PM MST</option>
                      <option value="3:00 PM">3:00 PM MST</option>
                      <option value="5:00 PM">5:00 PM MST (Evening)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">
                  Topic / Questions
                </label>
                <textarea
                  rows={2}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs font-medium text-slate-900 focus:bg-white focus:outline-emerald-600"
                />
              </div>

              <div className="pt-2 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Free Canadian Broker Service
                </span>

                <button
                  type="submit"
                  className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-lg transition-colors shadow-sm shadow-emerald-700/20 text-xs"
                >
                  Confirm Meeting Booking
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
