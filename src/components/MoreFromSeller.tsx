import React from 'react';
import { Heart, ChevronRight, Store } from 'lucide-react';
import { Listing, Seller } from '../types';

interface MoreFromSellerProps {
  seller?: Seller;
  sellerName?: string;
  listings?: Listing[];
  items?: Listing[];
  currentListingId: string;
  onSelectListing: (listingId: string) => void;
  onViewAllSellerListings?: () => void;
  favorites: Set<string>;
  onToggleFavorite: (listingId: string) => void;
}

export const MoreFromSeller: React.FC<MoreFromSellerProps> = ({
  seller,
  sellerName,
  listings = [],
  items = [],
  currentListingId,
  onSelectListing,
  onViewAllSellerListings,
  favorites,
  onToggleFavorite,
}) => {
  const sourceList = listings && listings.length > 0 ? listings : items;
  const otherListings = (sourceList || []).filter((l) => l.id !== currentListingId);
  if (otherListings.length === 0) return null;

  const displayName = seller?.name || sellerName || 'Seller';
  const totalCount = seller?.activeListingsCount || (otherListings.length + 1);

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
          <Store className="w-5 h-5 text-[#002f34]" />
          <h2 className="text-lg font-bold text-gray-900">More from {displayName}</h2>
        </div>
        {onViewAllSellerListings && (
          <button
            onClick={onViewAllSellerListings}
            className="text-xs font-bold text-[#002f34] hover:underline flex items-center gap-0.5 cursor-pointer"
          >
            <span>View all {totalCount} ads</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {otherListings.map((item) => {
          const isFav = favorites.has(item.id);
          return (
            <div
              key={item.id}
              onClick={() => onSelectListing(item.id)}
              className="group bg-white rounded-lg border border-gray-200 overflow-hidden hover:border-teal-500 transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-16/10 bg-gray-100 overflow-hidden">
                  <img
                    src={item.media[0]?.url}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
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

                <div className="p-3">
                  <div className="text-base font-black text-[#002f34]">
                    {formatPrice(item.price, item.currency)}
                  </div>
                  <h3 className="text-xs font-semibold text-gray-800 line-clamp-2 mt-1 group-hover:text-teal-700">
                    {item.title}
                  </h3>
                </div>
              </div>

              <div className="px-3 pb-3 pt-1 text-[11px] text-gray-500 border-t border-gray-50 flex items-center justify-between">
                <span className="truncate">{item.location.area}</span>
                <span className="text-teal-700 font-semibold">{item.category}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
