import React from 'react';
import { X, FileText, Calendar, ShieldCheck, Printer, CheckCircle2 } from 'lucide-react';
import { StaticPage } from '../types';

interface StaticPageModalProps {
  isOpen: boolean;
  onClose: () => void;
  page: StaticPage | null;
}

export const StaticPageModal: React.FC<StaticPageModalProps> = ({
  isOpen,
  onClose,
  page,
}) => {
  if (!isOpen || !page) return null;

  // Simple Markdown renderer for static pages
  const renderFormattedContent = (content: string) => {
    const lines = content.split('\n');
    return lines.map((line, idx) => {
      if (line.startsWith('## ')) {
        return (
          <h2 key={idx} className="text-xl font-bold text-[#002f34] mt-4 mb-2 pb-1 border-b border-gray-200">
            {line.replace('## ', '')}
          </h2>
        );
      }
      if (line.startsWith('### ')) {
        return (
          <h3 key={idx} className="text-base font-bold text-[#002f34] mt-3 mb-1.5 text-teal-900">
            {line.replace('### ', '')}
          </h3>
        );
      }
      if (line.startsWith('- **') || line.startsWith('• **')) {
        const parts = line.split('**:');
        return (
          <li key={idx} className="text-sm text-gray-700 ml-4 mb-1 list-disc">
            <strong className="text-gray-900">{parts[0].replace(/^[•\-]\s*\*\*/, '')}:</strong>
            {parts[1] || ''}
          </li>
        );
      }
      if (line.startsWith('- ') || line.startsWith('• ')) {
        return (
          <li key={idx} className="text-sm text-gray-700 ml-4 mb-1 list-disc">
            {line.replace(/^[•\-]\s*/, '')}
          </li>
        );
      }
      if (line.startsWith('1. ') || line.startsWith('2. ') || line.startsWith('3. ') || line.startsWith('4. ') || line.startsWith('5. ')) {
        return (
          <div key={idx} className="text-sm text-gray-700 font-medium ml-2 my-1">
            {line}
          </div>
        );
      }
      if (!line.trim()) {
        return <div key={idx} className="h-2" />;
      }
      return (
        <p key={idx} className="text-sm text-gray-700 leading-relaxed my-1">
          {line}
        </p>
      );
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/65 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white w-full max-w-3xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden border border-gray-200 flex flex-col my-auto">
        {/* Header */}
        <div className="bg-[#002f34] text-white p-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#23e5db]/20 border border-[#23e5db]/40 flex items-center justify-center text-[#23e5db]">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">{page.title}</h2>
              <div className="flex items-center gap-3 text-xs text-teal-200 mt-1">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> Updated: {page.lastUpdated}
                </span>
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#23e5db]" /> Official OLX Policy
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              title="Print Policy"
              className="p-2 text-white/80 hover:text-white rounded-full hover:bg-white/10 hidden sm:block"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 text-white/80 hover:text-white rounded-full hover:bg-white/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-4">
          {page.metaDescription && (
            <div className="bg-teal-50 border border-teal-200 text-teal-900 rounded-2xl p-4 text-xs sm:text-sm font-medium">
              {page.metaDescription}
            </div>
          )}

          <div className="prose max-w-none text-gray-800">
            {renderFormattedContent(page.content)}
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200 flex flex-wrap items-center justify-between gap-4 text-xs text-gray-500">
            <div className="flex items-center gap-1.5 text-teal-800 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-teal-600" />
              <span>Admin Verified & Managed Document</span>
            </div>
            <span>Slug: <code className="bg-gray-100 px-1.5 py-0.5 rounded text-gray-700">/{page.slug}</code></span>
          </div>
        </div>

        {/* Footer actions */}
        <div className="p-4 bg-gray-50 border-t border-gray-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-[#002f34] hover:bg-[#00383f] text-white font-bold text-xs rounded-xl transition-all cursor-pointer"
          >
            Close Document
          </button>
        </div>
      </div>
    </div>
  );
};
