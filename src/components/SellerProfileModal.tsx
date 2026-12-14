import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  Star,
  MapPin,
  Calendar,
  MessageSquare,
  Phone,
  UserPlus,
  UserCheck,
  Flag,
  CheckCircle2,
  Tag
} from 'lucide-react';
import { Seller, Listing } from '../types';

interface SellerProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  seller: Seller;
  activeListings: Listing[];
  onSelectListing: (listingId: string) => void;
  onContactSeller: () => void;
  onFollowToggle: () => void;
  isFollowed: boolean;
  onReportSeller: () => void;
}

export const SellerProfileModal: React.FC<SellerProfileModalProps> = ({
  isOpen,
  onClose,
  seller,
  activeListings,
  onSelectListing,
  onContactSeller,
  onFollowToggle,
  isFollowed,
  onReportSeller,
}) => {
  const [activeTab, setActiveTab] = useState<'active' | 'sold'>('active');

  if (!isOpen) return null;

  const formatPrice = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden border border-gray-100 animate-in fade-in zoom-in-95 duration-150 my-auto">
        {/* Cover Banner */}
        <div className="relative h-28 sm:h-36 bg-linear-to-r from-[#002f34] via-[#004d56] to-[#002f34]">
          <button
            onClick={onClose}
            className="absolute top-3 right-3 p-1.5 bg-black/40 hover:bg-black/70 text-white rounded-full transition-colors z-10"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Profile Header Card */}
        <div className="px-6 pb-6 relative -mt-12 sm:-mt-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex items-end gap-4">
              <div className="relative">
                <img
                  src={seller?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
                  alt={seller?.name || 'Seller'}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-4 border-white shadow-md"
                />
                <span className="absolute bottom-1 right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full" />
              </div>

              <div className="mb-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-black text-gray-900">{seller?.name || 'Seller'}</h2>
                  {seller?.verified && (
                    <span className="bg-teal-50 text-teal-700 text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1 border border-teal-200">
                      <ShieldCheck className="w-3.5 h-3.5" /> Verified
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-0.5 capitalize">
                  {seller.type === 'dealer' ? 'Authorized Dealer' : 'Individual Classifieds Seller'} • {seller.location}
                </p>
              </div>
            </div>

            {/* Follow & Report Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={onFollowToggle}
                className={`py-2 px-3.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  isFollowed
                    ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    : 'bg-[#002f34] text-white hover:bg-[#003d44]'
                }`}
              >
                {isFollowed ? (
                  <>
                    <UserCheck className="w-3.5 h-3.5" /> Following
                  </>
                ) : (
                  <>
                    <UserPlus className="w-3.5 h-3.5" /> Follow Seller
                  </>
                )}
              </button>

              <button
                onClick={onReportSeller}
                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg border border-gray-200 transition-colors"
                title="Report Seller"
              >
                <Flag className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Stats bar */}
          <div className="grid grid-cols-4 gap-2 py-3.5 my-4 bg-gray-50 rounded-xl border border-gray-200 text-center">
            <div>
              <div className="text-xs text-gray-500 font-medium">Rating</div>
              <div className="text-sm font-black text-[#002f34] flex items-center justify-center gap-0.5 mt-0.5">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-current" />
                <span>{seller.rating.toFixed(1)}</span>
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-500 font-medium">Reviews</div>
              <div className="text-sm font-black text-[#002f34] mt-0.5">
                {seller.reviewsCount}
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-500 font-medium">Active Ads</div>
              <div className="text-sm font-black text-[#002f34] mt-0.5">
                {seller.activeListingsCount}
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-500 font-medium">Member Since</div>
              <div className="text-sm font-black text-[#002f34] mt-0.5">
                {seller.memberSince}
              </div>
            </div>
          </div>

          {/* About */}
          {seller.about && (
            <p className="text-xs text-gray-600 leading-relaxed mb-4 italic">
              "{seller.about}"
            </p>
          )}

          {/* Tabs: Active Listings vs Sold Listings */}
          <div className="border-b border-gray-200 flex items-center gap-6 mb-4">
            <button
              onClick={() => setActiveTab('active')}
              className={`pb-2 text-sm font-bold transition-all border-b-2 cursor-pointer ${
                activeTab === 'active'
                  ? 'border-[#002f34] text-[#002f34]'
                  : 'border-transparent text-gray-500 hover:text-gray-800'
              }`}
            >
              Active Listings ({activeListings.length})
            </button>
            <button
              onClick={() => setActiveTab('sold')}
              className={`pb-2 text-sm font-bold transition-all border-b-2 cursor-pointer ${
                activeTab === 'sold'
                  ? 'border-[#002f34] text-[#002f34]'
                  : 'border-transparent text-gray-500 hover:text-gray-800'
              }`}
            >
              Sold Items ({seller.soldListingsCount})
            </button>
          </div>

          {/* Listings Grid */}
          {activeTab === 'active' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-64 overflow-y-auto pr-1">
              {activeListings.map((item) => (
                <div
                  key={item.id}
                  onClick={() => {
                    onSelectListing(item.id);
                    onClose();
                  }}
                  className="flex items-center gap-3 p-2.5 rounded-lg border border-gray-200 hover:border-teal-500 hover:bg-teal-50/20 transition-all cursor-pointer group"
                >
                  <img
                    src={item.media[0]?.url}
                    alt={item.title}
                    className="w-16 h-14 object-cover rounded-md border border-gray-200 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-gray-800 truncate group-hover:text-[#002f34]">
                      {item.title}
                    </p>
                    <p className="text-sm font-black text-[#002f34] mt-0.5">
                      {formatPrice(item.price)}
                    </p>
                    <p className="text-[10px] text-gray-500 truncate mt-0.5">
                      {item.location.area}, {item.location.city}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-8 text-center text-gray-500 text-xs">
              <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2 opacity-80" />
              <p className="font-semibold">{seller.soldListingsCount} items successfully sold on OLX.</p>
              <p className="text-[11px] text-gray-400 mt-1">
                Completed sales are verified with positive buyer feedback.
              </p>
            </div>
          )}

          {/* Quick Contact Footer */}
          <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-end gap-3">
            <button
              onClick={() => {
                onClose();
                onContactSeller();
              }}
              className="py-2.5 px-5 bg-[#002f34] hover:bg-[#003d44] text-white font-bold text-xs rounded-lg transition-colors flex items-center gap-2 cursor-pointer shadow-sm"
            >
              <MessageSquare className="w-4 h-4" />
              Chat with Seller
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
