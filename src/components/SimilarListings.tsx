import React from 'react';
import { Heart, MapPin, Sparkles, ChevronRight } from 'lucide-react';
import { Listing } from '../types';

interface SimilarListingsProps {
  currentListing?: Listing;
  currentListingId?: string;
  currentCategory?: string;
  listings?: Listing[];
  items?: Listing[];
  onSelectListing: (listingId: string) => void;
  favorites: Set<string>;
  onToggleFavorite: (listingId: string) => void;
}

export const SimilarListings: React.FC<SimilarListingsProps> = ({
  currentListing,
  currentListingId,
  currentCategory,
  listings = [],
  items = [],
  onSelectListing,
  favorites,
  onToggleFavorite,
}) => {
  const sourceList = listings && listings.length > 0 ? listings : items;
  const targetId = currentListing?.id || currentListingId;
  const filteredListings = (sourceList || []).filter((l) => (targetId ? l.id !== targetId : true));

  if (filteredListings.length === 0) return null;

  const formatPrice = (val: number, curr = 'INR') => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: curr,
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5 md:p-6 shadow-2xs mt-6">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-teal-600" />
          <h2 className="text-lg font-bold text-gray-900">Similar Listings Recommended for You</h2>
        </div>
        <span className="text-xs text-gray-500 font-medium">
          Based on category & budget
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredListings.map((item) => {
          const isFav = favorites.has(item.id);
          return (
            <div
              key={item.id}
              onClick={() => onSelectListing(item.id)}
              className="group bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                {/* Image */}
                <div className="relative aspect-4/3 bg-gray-100 overflow-hidden">
                  <img
                    src={item.media[0]?.url}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  {item.condition && (
                    <span className="absolute bottom-2 left-2 bg-black/70 backdrop-blur-xs text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                      {item.condition}
                    </span>
                  )}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(item.id);
                    }}
                    className={`absolute top-2 right-2 p-1.5 rounded-full bg-white/90 backdrop-blur-xs shadow-xs transition-colors ${
                      isFav ? 'text-red-500' : 'text-gray-600 hover:text-red-500'
                    }`}
                    aria-label="Favorite"
                  >
                    <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {/* Details */}
                <div className="p-3">
                  <div className="text-base font-black text-[#002f34]">
                    {formatPrice(item.price, item.currency)}
                  </div>
                  <h3 className="text-xs font-semibold text-gray-800 line-clamp-2 mt-1 leading-snug group-hover:text-teal-700 transition-colors">
                    {item.title}
                  </h3>
                </div>
              </div>

              {/* Location & date footer */}
              <div className="px-3 pb-3 pt-1 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500">
                <span className="truncate max-w-[140px]">
                  {item.location.area}, {item.location.city}
                </span>
                <span>Active</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
