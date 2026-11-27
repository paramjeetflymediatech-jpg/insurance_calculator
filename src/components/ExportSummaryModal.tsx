import React, { useState } from 'react';
import {
  CalculatorInputs,
  Currency,
  QuoteBreakdown
} from '../types/insurance';
import { InsuranceCalculatorService } from '../services/calculatorEngine';
import { BROKER_CONTACT } from '../data/providersData';
import {
  X,
  Printer,
  Copy,
  Check,
  Download,
  FileText
} from 'lucide-react';

interface ExportSummaryModalProps {
  quotes: QuoteBreakdown[];
  inputs: CalculatorInputs;
  currency: Currency;
  onClose: () => void;
  onPrint: () => void;
}

export const ExportSummaryModal: React.FC<ExportSummaryModalProps> = ({
  quotes,
  inputs,
  currency,
  onClose,
  onPrint
}) => {
  const [copied, setCopied] = useState(false);

  // Generate clean Markdown representation
  const generateMarkdownSummary = () => {
    let md = `# Canadian Insurance Policy Comparison & Quote Summary\n`;
    md += `*Prepared by ${BROKER_CONTACT.brokerageName} • ${BROKER_CONTACT.leadAdvisor}*\n`;
    md += `*Contact: ${BROKER_CONTACT.phone} | ${BROKER_CONTACT.email}*\n\n`;

    md += `## Quote Parameters\n`;
    md += `- **Product:** ${inputs.category === 'super_visa' ? 'Super Visa Insurance (IRCC 100% Compliant)' : inputs.category.toUpperCase()}\n`;
    md += `- **Medical Coverage Limit:** ${InsuranceCalculatorService.formatCurrency(inputs.coverageAmount, currency)}\n`;
    md += `- **Primary Traveler Age:** ${inputs.primaryAge} years\n`;
    if (inputs.hasSecondaryTraveler) {
      md += `- **Secondary Traveler Age:** ${inputs.secondaryAge} years (5% Couple Discount Applied)\n`;
    }
    md += `- **Pre-Existing Conditions:** ${inputs.preExistingConditionOption.replace('_', ' ').toUpperCase()}\n`;
    md += `- **Deductible:** $${inputs.voluntaryDeductible}\n`;
    md += `- **Destination:** ${inputs.destinationProvince}, Canada\n\n`;

    md += `## Underwriter Comparison Breakdown\n\n`;
    md += `| Underwriter | Plan Name | Daily Rate | Total 1-Year | Monthly Plan | Claim Ratio | Direct Billing |\n`;
    md += `| :--- | :--- | :--- | :--- | :--- | :--- | :--- |\n`;

    quotes.forEach((q) => {
      const monthlyStr = q.policy.monthlyPaymentSupported
        ? `${InsuranceCalculatorService.formatCurrency(q.monthlyInstallmentAmount, currency)}/mo`
        : 'Full Pay';
      md += `| ${q.provider.name} | ${q.policy.name} | $${q.totalDailyRate}/day | ${InsuranceCalculatorService.formatCurrency(q.totalAnnualPremium, currency)} | ${monthlyStr} | ${q.provider.claimSettlementRatio}% | ${q.provider.directBillingAvailable ? 'Yes' : 'Reimburse'} |\n`;
    });

    md += `\n### Key Underwriter Highlights\n`;
    quotes.forEach((q) => {
      md += `\n**${q.policy.name} (${q.provider.name})**\n`;
      md += `- Pre-Existing Stability: ${q.policy.preExistingStabilityDays} days\n`;
      md += `- Hospital Room: ${q.policy.hospitalRoomCover}\n`;
      md += `- Repatriation of Remains: ${InsuranceCalculatorService.formatCurrency(q.policy.repatriationOfRemainsLimit, currency)}\n`;
      md += `- Visa Refusal Refund: 100% Full Refund Guarantee\n`;
    });

    md += `\n---\n*Insure Horizons Inc. • 275 Lakepointe Dr, Chestermere, AB T1X 0R2 • Phone: 587-572-7000*\n`;

    return md;
  };

  const handleCopyMarkdown = async () => {
    const text = generateMarkdownSummary();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const handleDownloadCSV = () => {
    const headers = [
      'Provider',
      'Underwriter',
      'Policy Name',
      'Coverage Amount',
      'Daily Rate',
      'Total Annual Premium',
      'Monthly Installment',
      'Claim Settlement Ratio',
      'Pre-Existing Stability Days',
      'Direct Billing',
      'IRCC Approved'
    ];

    const rows = quotes.map((q) => [
      `"${q.provider.name}"`,
      `"${q.provider.underwriter}"`,
      `"${q.policy.name}"`,
      inputs.coverageAmount,
      `$${q.totalDailyRate}`,
      q.totalAnnualPremium,
      q.policy.monthlyPaymentSupported ? q.monthlyInstallmentAmount : 'N/A',
      `${q.provider.claimSettlementRatio}%`,
      `${q.policy.preExistingStabilityDays} days`,
      q.provider.directBillingAvailable ? 'Yes' : 'No',
      q.policy.meetsIrccMandate ? 'Yes' : 'No'
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `InsureHorizons_${inputs.category}_quote_comparison.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-emerald-900 to-green-800 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-amber-300" />
            <h3 id="export-modal-title" className="text-base font-bold text-white">
              Export Canadian Policy Quote Sheet
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-emerald-200 hover:text-white p-1 rounded-lg"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 text-xs text-slate-700">
          <p className="text-slate-600">
            Export the official Canadian quote comparison for <strong>{quotes.length} underwriters</strong> ({InsuranceCalculatorService.formatCurrency(inputs.coverageAmount, currency)} coverage in {inputs.destinationProvince}).
          </p>

          {/* Quick Actions Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <button
              type="button"
              onClick={onPrint}
              className="p-4 rounded-xl border border-slate-200 hover:border-emerald-600 hover:bg-emerald-50/50 flex flex-col items-center text-center gap-2 transition-all group"
            >
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center group-hover:bg-emerald-700 group-hover:text-white transition-colors">
                <Printer className="w-5 h-5" />
              </div>
              <span className="font-bold text-slate-900 text-xs">Print / PDF Sheet</span>
              <span className="text-[11px] text-slate-500">
                Official broker comparison
              </span>
            </button>

            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="p-4 rounded-xl border border-slate-200 hover:border-emerald-600 hover:bg-emerald-50/50 flex flex-col items-center text-center gap-2 transition-all group"
            >
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center group-hover:bg-emerald-700 group-hover:text-white transition-colors">
                {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
              </div>
              <span className="font-bold text-slate-900 text-xs">
                {copied ? 'Copied!' : 'Copy Summary'}
              </span>
              <span className="text-[11px] text-slate-500">
                Email/WhatsApp friendly
              </span>
            </button>

            <button
              type="button"
              onClick={handleDownloadCSV}
              className="p-4 rounded-xl border border-slate-200 hover:border-emerald-600 hover:bg-emerald-50/50 flex flex-col items-center text-center gap-2 transition-all group"
            >
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center group-hover:bg-emerald-700 group-hover:text-white transition-colors">
                <Download className="w-5 h-5" />
              </div>
              <span className="font-bold text-slate-900 text-xs">Download CSV</span>
              <span className="text-[11px] text-slate-500">
                Excel spreadsheet table
              </span>
            </button>
          </div>

          {/* Preview Box */}
          <div className="mt-4">
            <span className="font-semibold text-slate-800 block mb-1">
              Summary Preview:
            </span>
            <pre className="p-3 bg-slate-900 text-slate-200 rounded-xl text-[11px] font-mono overflow-x-auto max-h-40 border border-slate-800">
              {generateMarkdownSummary()}
            </pre>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-semibold rounded-lg transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
