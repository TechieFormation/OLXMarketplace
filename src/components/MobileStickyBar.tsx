import React from 'react';
import { Heart, MessageSquare, Tag, Phone } from 'lucide-react';
import { ListingStatus } from '../types';

interface MobileStickyBarProps {
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onChat: () => void;
  onOffer: () => void;
  status: ListingStatus;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({
  isFavorite,
  onToggleFavorite,
  onChat,
  onOffer,
  status,
}) => {
  const isAvailable = status === 'active';

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-gray-200 px-3 py-2.5 z-40 shadow-lg flex items-center gap-2">
      {/* Favorite button */}
      <button
        id="btn-mobile-sticky-fav"
        onClick={onToggleFavorite}
        className={`p-3 rounded-lg border transition-all flex items-center justify-center shrink-0 cursor-pointer ${
          isFavorite
            ? 'border-red-300 text-red-600 bg-red-50'
            : 'border-gray-200 text-gray-700 bg-white hover:bg-gray-50'
        }`}
        aria-label="Save listing"
      >
        <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
      </button>

      {/* Chat button */}
      <button
        id="btn-mobile-sticky-chat"
        disabled={!isAvailable}
        onClick={onChat}
        className={`flex-1 py-3 px-3 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
          isAvailable
            ? 'bg-[#002f34] text-white hover:bg-[#003d44] shadow-xs active:scale-[0.98]'
            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
        }`}
      >
        <MessageSquare className="w-4 h-4" />
        <span>Chat</span>
      </button>

      {/* Make offer button */}
      <button
        id="btn-mobile-sticky-offer"
        disabled={!isAvailable}
        onClick={onOffer}
        className={`flex-1 py-3 px-3 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 transition-all border-2 cursor-pointer ${
          isAvailable
            ? 'border-[#002f34] text-[#002f34] bg-white hover:bg-teal-50/50 active:scale-[0.98]'
            : 'border-gray-200 text-gray-400 cursor-not-allowed'
        }`}
      >
        <Tag className="w-4 h-4" />
        <span>Make Offer</span>
      </button>
    </div>
  );
};
