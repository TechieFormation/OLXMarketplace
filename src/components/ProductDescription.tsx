import React, { useState } from 'react';
import { ChevronDown, ChevronUp, FileText } from 'lucide-react';

interface ProductDescriptionProps {
  description: string;
}

export const ProductDescription: React.FC<ProductDescriptionProps> = ({ description }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const isLong = description.length > 300;

  // Simple URL parser to linkify urls without external deps
  const renderTextWithLinks = (text: string) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    return text.split('\n').map((line, lineIndex) => {
      const parts = line.split(urlRegex);
      return (
        <React.Fragment key={lineIndex}>
          {parts.map((part, partIndex) => {
            if (part.match(urlRegex)) {
              return (
                <a
                  key={partIndex}
                  href={part}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 underline hover:text-teal-900 break-all"
                >
                  {part}
                </a>
              );
            }
            return part;
          })}
          {lineIndex < text.split('\n').length - 1 && <br />}
        </React.Fragment>
      );
    });
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5 md:p-6 shadow-2xs">
      <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-100">
        <FileText className="w-5 h-5 text-[#002f34]" />
        <h2 className="text-lg font-bold text-gray-900">Description</h2>
      </div>

      <div
        className={`text-sm text-gray-700 leading-relaxed transition-all relative ${
          !isExpanded && isLong ? 'max-h-48 overflow-hidden' : ''
        }`}
      >
        {renderTextWithLinks(description)}

        {!isExpanded && isLong && (
          <div className="absolute bottom-0 inset-x-0 h-16 bg-linear-to-t from-white via-white/80 to-transparent pointer-events-none" />
        )}
      </div>

      {isLong && (
        <button
          id="btn-toggle-description"
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-3 text-sm font-bold text-[#002f34] hover:underline flex items-center gap-1 cursor-pointer"
        >
          {isExpanded ? (
            <>
              Show less <ChevronUp className="w-4 h-4" />
            </>
          ) : (
            <>
              Read more <ChevronDown className="w-4 h-4" />
            </>
          )}
        </button>
      )}
    </div>
  );
};
