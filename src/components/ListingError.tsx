import React from 'react';
import { AlertCircle, RefreshCw, ArrowLeft, Search } from 'lucide-react';

interface ListingErrorProps {
  type?: 'not_found' | 'network_error';
  onRetry: () => void;
  onGoHome: () => void;
}

export const ListingError: React.FC<ListingErrorProps> = ({
  type = 'network_error',
  onRetry,
  onGoHome,
}) => {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <div className="w-16 h-16 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto mb-4">
        <AlertCircle className="w-8 h-8" />
      </div>

      {type === 'not_found' ? (
        <>
          <h2 className="text-2xl font-black text-gray-900 mb-2">Listing Not Found</h2>
          <p className="text-sm text-gray-600 mb-6 max-w-md mx-auto">
            This ad may have been deleted, marked as sold by the seller, or expired from our classifieds catalogue.
          </p>
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={onGoHome}
              className="py-2.5 px-5 bg-[#002f34] text-white rounded-lg font-bold text-sm hover:bg-[#003d44] transition-colors flex items-center gap-2 cursor-pointer shadow-sm"
            >
              <Search className="w-4 h-4" />
              Browse Similar Listings
            </button>
            <button
              onClick={onRetry}
              className="py-2.5 px-4 border border-gray-300 text-gray-700 rounded-lg font-bold text-sm hover:bg-gray-50 transition-colors cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </>
      ) : (
        <>
          <h2 className="text-2xl font-black text-gray-900 mb-2">Unable to Load This Listing</h2>
          <p className="text-sm text-gray-600 mb-6 max-w-md mx-auto">
            There was a temporary connectivity issue retrieving this listing's details. Please try again.
          </p>
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={onRetry}
              className="py-2.5 px-5 bg-[#002f34] text-white rounded-lg font-bold text-sm hover:bg-[#003d44] transition-colors flex items-center gap-2 cursor-pointer shadow-sm"
            >
              <RefreshCw className="w-4 h-4" />
              Try Again
            </button>
            <button
              onClick={onGoHome}
              className="py-2.5 px-4 border border-gray-300 text-gray-700 rounded-lg font-bold text-sm hover:bg-gray-50 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Go Back
            </button>
          </div>
        </>
      )}
    </div>
  );
};
