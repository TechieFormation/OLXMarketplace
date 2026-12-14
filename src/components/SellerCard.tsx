import React, { useState } from 'react';
import {
  ShieldCheck,
  Star,
  Clock,
  MessageSquare,
  Phone,
  UserCheck,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  Tag,
  Crown,
  ExternalLink
} from 'lucide-react';
import { Seller, ListingStatus } from '../types';

interface SellerCardProps {
  seller: Seller;
  listingStatus: ListingStatus;
  onContactSeller: () => void;
  onMakeOffer: () => void;
  onViewSellerProfile: () => void;
  onTrackEvent?: (name: string, payload: Record<string, unknown>) => void;
}

export const SellerCard: React.FC<SellerCardProps> = ({
  seller,
  listingStatus,
  onContactSeller,
  onMakeOffer,
  onViewSellerProfile,
  onTrackEvent,
}) => {
  const [showPhone, setShowPhone] = useState(false);
  const isAvailable = listingStatus === 'active';

  const handleCall = () => {
    setShowPhone(true);
    onTrackEvent?.('Call clicked', { sellerId: seller?.id, sellerName: seller?.name || 'Seller' });
    if (seller?.phoneNumber && window.innerWidth < 768) {
      window.location.href = `tel:${seller.phoneNumber.replace(/\s+/g, '')}`;
    }
  };

  const handleWhatsApp = () => {
    onTrackEvent?.('WhatsApp clicked', { sellerId: seller?.id, sellerName: seller?.name || 'Seller' });
    const cleanPhone = (seller?.phoneNumber || '919814012345').replace(/\D/g, '');
    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
      `Hello ${seller?.name || 'Seller'}, I am interested in your listing on OLX Marketplace.`
    )}`;
    window.open(url, '_blank');
  };

  const planTier = seller?.subscriptionTier || 'gold';
  const hasDirectLeadAccess = planTier === 'platinum' || planTier === 'diamond';

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 md:p-6 shadow-2xs">
      <div className="flex items-center justify-between pb-3.5 border-b border-gray-100">
        <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
          Seller Information
        </span>
        <div className="flex items-center gap-1.5">
          {planTier !== 'free' && (
            <span
              className={`inline-flex items-center gap-1 text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                planTier === 'diamond'
                  ? 'bg-purple-100 text-purple-800 border border-purple-200'
                  : planTier === 'platinum'
                  ? 'bg-cyan-100 text-cyan-800 border border-cyan-200'
                  : 'bg-amber-100 text-amber-800 border border-amber-200'
              }`}
            >
              <Crown className="w-3 h-3" />
              {planTier} SELLER
            </span>
          )}
          {seller.verified && (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full border border-teal-200">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
              VERIFIED
            </span>
          )}
        </div>
      </div>

      {/* Seller Identity Details */}
      <div className="flex items-start gap-3.5 my-4">
        <div className="relative">
          <img
            src={seller?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
            alt={seller?.name || 'Seller'}
            className="w-14 h-14 rounded-full object-cover border-2 border-teal-600"
          />
          <span
            className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full"
            title="Online now"
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <h3 className="font-bold text-gray-900 text-base truncate">{seller?.name || 'Seller'}</h3>
            {seller?.verified && (
              <CheckCircle2 className="w-4 h-4 text-[#00a49f] shrink-0" />
            )}
          </div>

          <div className="flex items-center gap-2 mt-0.5 text-xs text-gray-500 flex-wrap">
            <span className="capitalize font-medium text-gray-700">
              {seller.type === 'dealer' ? 'Authorized Dealer' : 'Individual Seller'}
            </span>
            <span>•</span>
            <span>Member since {seller.memberSince}</span>
          </div>

          {/* Ratings */}
          <div className="flex items-center gap-1.5 mt-1.5 text-xs">
            <div className="flex items-center gap-0.5 bg-emerald-600 text-white font-bold px-1.5 py-0.5 rounded text-[11px]">
              <Star className="w-3 h-3 fill-current" />
              <span>{seller.rating.toFixed(1)}</span>
            </div>
            <span className="text-gray-500 font-medium">({seller.reviewsCount} reviews)</span>
            <span>•</span>
            <span className="text-gray-600 font-medium">{seller.activeListingsCount} active ads</span>
          </div>
        </div>
      </div>

      {/* Response time */}
      <div className="flex items-center gap-2 text-xs text-gray-600 bg-gray-50 p-2.5 rounded-lg border border-gray-100 mb-4">
        <Clock className="w-4 h-4 text-teal-600 shrink-0" />
        <span>{seller.responseTime}</span>
      </div>

      {/* Primary Action Buttons */}
      <div className="space-y-2.5">
        {/* Contact / Chat */}
        <button
          id="btn-seller-chat"
          disabled={!isAvailable}
          onClick={onContactSeller}
          className={`w-full py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
            isAvailable
              ? 'bg-[#002f34] text-white hover:bg-[#003d44] active:scale-[0.99] shadow-sm'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          Chat with Seller
        </button>

        {/* Make an Offer */}
        <button
          id="btn-seller-offer"
          disabled={!isAvailable}
          onClick={onMakeOffer}
          className={`w-full py-2.5 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer border-2 ${
            isAvailable
              ? 'border-[#002f34] text-[#002f34] bg-white hover:bg-gray-50 active:scale-[0.99]'
              : 'border-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          <Tag className="w-4 h-4 text-[#002f34]" />
          Make an Offer
        </button>

        {/* Call Seller */}
        {seller.phoneNumber && (
          <button
            id="btn-seller-call"
            disabled={!isAvailable}
            onClick={handleCall}
            className={`w-full py-2.5 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer border ${
              isAvailable
                ? 'border-emerald-600 text-emerald-700 bg-emerald-50 hover:bg-emerald-100'
                : 'border-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            <Phone className="w-4 h-4" />
            {showPhone ? (
              <span className="tracking-wider font-mono">{seller.phoneNumber}</span>
            ) : (
              <span>Show Phone Number</span>
            )}
          </button>
        )}

        {/* Direct WhatsApp for Platinum & Diamond verified sellers */}
        {hasDirectLeadAccess && (
          <button
            onClick={handleWhatsApp}
            disabled={!isAvailable}
            className="w-full py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs"
          >
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span>Chat on WhatsApp (VIP Lead)</span>
          </button>
        )}

        {/* View Profile Link */}
        <button
          id="btn-view-seller-profile"
          onClick={onViewSellerProfile}
          className="w-full pt-1.5 text-xs font-bold text-[#002f34] hover:text-teal-700 flex items-center justify-center gap-1 cursor-pointer transition-colors"
        >
          <span>View complete seller profile ({seller.activeListingsCount} ads)</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
