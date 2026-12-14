import React from 'react';
import { SlidersHorizontal, Check } from 'lucide-react';
import { SpecificationItem } from '../types';

interface SpecificationsProps {
  category: string;
  subcategory: string;
  specifications: SpecificationItem[];
  attributes: Record<string, string | number | boolean>;
}

export const Specifications: React.FC<SpecificationsProps> = ({
  category,
  subcategory,
  specifications,
  attributes,
}) => {
  // Combine structured specifications with any extra raw attributes
  const displayedSpecs: { label: string; value: string; highlight?: boolean }[] = [];

  if (specifications && specifications.length > 0) {
    specifications.forEach((s) => {
      displayedSpecs.push({
        label: s.label,
        value: typeof s.value === 'boolean' ? (s.value ? 'Yes' : 'No') : String(s.value),
        highlight: s.highlight,
      });
    });
  } else if (attributes) {
    Object.entries(attributes).forEach(([k, v]) => {
      displayedSpecs.push({
        label: k,
        value: typeof v === 'boolean' ? (v ? 'Yes' : 'No') : String(v),
      });
    });
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5 md:p-6 shadow-2xs">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5 text-[#002f34]" />
          <h2 className="text-lg font-bold text-gray-900">Specifications & Features</h2>
        </div>
        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded font-medium">
          {category} • {subcategory}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-3.5 gap-x-6 text-sm">
        {displayedSpecs.map((item, index) => (
          <div
            key={index}
            className={`p-2.5 rounded border transition-colors ${
              item.highlight
                ? 'bg-teal-50/60 border-teal-200/80'
                : 'bg-gray-50/70 border-gray-100'
            }`}
          >
            <span className="block text-xs font-medium text-gray-500 uppercase tracking-wide">
              {item.label}
            </span>
            <span
              className={`block font-semibold mt-0.5 truncate ${
                item.highlight ? 'text-teal-900' : 'text-gray-900'
              }`}
              title={item.value}
            >
              {item.highlight && <Check className="w-3.5 h-3.5 inline text-teal-600 mr-1" />}
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
