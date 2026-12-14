import React from 'react';
import { ShieldCheck, AlertTriangle, Flag, CheckCircle, Lock } from 'lucide-react';

interface SafetySectionProps {
  onOpenReportModal: () => void;
}

export const SafetySection: React.FC<SafetySectionProps> = ({ onOpenReportModal }) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5 md:p-6 shadow-2xs">
      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-100">
        <ShieldCheck className="w-5 h-5 text-emerald-600" />
        <h3 className="text-base font-bold text-gray-900">Marketplace Safety Tips</h3>
      </div>

      <ul className="space-y-2 text-xs text-gray-600">
        <li className="flex items-start gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
          <span>Never send advance deposits or booking amounts before inspecting the item in person.</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
          <span>Always arrange meetups in busy, well-lit public places (e.g. coffee shops, malls, metro stations).</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
          <span>Beware of fake QR codes or payment links requesting your UPI PIN to "receive" money.</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
          <span>Verify original purchase invoice, serial numbers, and accessories thoroughly.</span>
        </li>
      </ul>

      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
        <span className="text-xs text-gray-500 font-medium">Found something suspicious?</span>
        <button
          id="btn-report-listing"
          onClick={onOpenReportModal}
          className="text-xs font-bold text-red-600 hover:text-red-800 flex items-center gap-1.5 py-1 px-2.5 rounded hover:bg-red-50 cursor-pointer transition-colors"
        >
          <Flag className="w-3.5 h-3.5" />
          Report this listing
        </button>
      </div>
    </div>
  );
};
