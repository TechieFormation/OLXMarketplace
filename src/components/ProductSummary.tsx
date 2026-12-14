import React from 'react';
import {
  MapPin,
  Clock,
  Tag,
  Share2,
  Heart,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Hash,
  Eye
} from 'lucide-react';
import { Listing } from '../types';

interface ProductSummaryProps {
  listing: Listing;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onShare: () => void;
}

export const ProductSummary: React.FC<ProductSummaryProps> = ({
  listing,
  isFavorite,
  onToggleFavorite,
  onShare,
}) => {
  const formatPrice = (val: number, curr = 'INR') => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: curr,
      maximumFractionDigits: 0,
    }).format(val);
  };

  const timeAgo = (dateStr: string) => {
    const diffMs = Date.now() - new Date(dateStr).getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    if (diffHours < 24) return `Posted ${Math.max(1, diffHours)} hours ago`;
    const diffDays = Math.floor(diffHours / 24);
    return `Posted ${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5 md:p-6 shadow-2xs">
      {/* Listing Status Notice if not active */}
      {listing.status === 'sold' && (
        <div className="mb-4 bg-red-600 text-white px-4 py-2.5 rounded-md flex items-center justify-between font-bold text-sm tracking-wide">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            <span>THIS ITEM HAS BEEN SOLD</span>
          </div>
          <span className="text-xs font-normal opacity-90">Similar items below</span>
        </div>
      )}

      {listing.status === 'expired' && (
        <div className="mb-4 bg-amber-600 text-white px-4 py-2.5 rounded-md flex items-center justify-between font-bold text-sm">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            <span>THIS LISTING HAS EXPIRED</span>
          </div>
          <span className="text-xs font-normal opacity-90">Seller may renew soon</span>
        </div>
      )}

      {listing.status === 'removed' && (
        <div className="mb-4 bg-gray-700 text-white px-4 py-2.5 rounded-md flex items-center justify-between font-bold text-sm">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            <span>THIS LISTING IS NO LONGER AVAILABLE</span>
          </div>
        </div>
      )}

      {/* Breadcrumbs */}
      <nav className="text-xs text-gray-500 mb-3 flex items-center gap-1.5 flex-wrap">
        <a href="#" className="hover:text-[#002f34] transition-colors">Home</a>
        <span>/</span>
        <a href="#" className="hover:text-[#002f34] transition-colors">{listing.category}</a>
        <span>/</span>
        <a href="#" className="hover:text-[#002f34] transition-colors">{listing.subcategory}</a>
        <span>/</span>
        <span className="text-gray-800 font-medium truncate max-w-xs">{listing.title}</span>
      </nav>

      {/* Price Header & Action Icons */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-baseline gap-3 flex-wrap">
            <span className="text-3xl sm:text-4xl font-black text-[#002f34] tracking-tight">
              {formatPrice(listing.price, listing.currency)}
            </span>
            {listing.originalPrice && listing.originalPrice > listing.price && (
              <div className="flex items-center gap-1.5 text-sm">
                <span className="text-gray-400 line-through">
                  {formatPrice(listing.originalPrice, listing.currency)}
                </span>
                <span className="bg-emerald-100 text-emerald-800 font-bold text-xs px-1.5 py-0.5 rounded">
                  {Math.round(((listing.originalPrice - listing.price) / listing.originalPrice) * 100)}% OFF
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded bg-teal-50 text-teal-800 border border-teal-200">
              <CheckCircle2 className="w-3 h-3 text-teal-600" />
              {listing.condition}
            </span>
            {listing.negotiable && (
              <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200">
                <Tag className="w-3 h-3 text-blue-600" />
                Negotiable
              </span>
            )}
            {listing.featured && (
              <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#ffce32] text-[#002f34]">
                FEATURED
              </span>
            )}
          </div>
        </div>

        {/* Desktop Favorite & Share Buttons */}
        <div className="hidden sm:flex items-center gap-2">
          <button
            id="btn-summary-share"
            onClick={onShare}
            className="p-2 text-gray-600 hover:text-[#002f34] hover:bg-gray-100 rounded-full border border-gray-200 transition-colors"
            title="Share Listing"
          >
            <Share2 className="w-5 h-5" />
          </button>
          <button
            id="btn-summary-favorite"
            onClick={onToggleFavorite}
            className={`p-2 rounded-full border transition-all ${
              isFavorite
                ? 'border-red-200 text-red-600 bg-red-50 hover:bg-red-100'
                : 'border-gray-200 text-gray-600 hover:text-red-500 hover:bg-gray-100'
            }`}
            title="Add to Favorites"
          >
            <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {/* Title */}
      <h1 className="text-lg sm:text-xl font-bold text-gray-900 mt-4 leading-snug">
        {listing.title}
      </h1>

      {/* Secondary Location & Date Metadata */}
      <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-gray-500 gap-2">
        <div className="flex items-center gap-1.5 text-gray-700">
          <MapPin className="w-4 h-4 text-gray-500 shrink-0" />
          <span className="font-medium">
            {listing.location.area}, {listing.location.city}, {listing.location.state}
          </span>
        </div>

        <div className="flex items-center gap-4 text-gray-500">
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            <span>{timeAgo(listing.postedAt)}</span>
          </div>
          <div className="flex items-center gap-1 font-mono text-[11px] text-gray-400">
            <Hash className="w-3 h-3" />
            <span>ID: {listing.id.replace('listing_', '')}</span>
          </div>
          <div className="flex items-center gap-1 text-[11px] text-gray-400">
            <Eye className="w-3 h-3" />
            <span>{listing.views} views</span>
          </div>
        </div>
      </div>
    </div>
  );
};
