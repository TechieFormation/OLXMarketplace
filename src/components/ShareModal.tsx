import React, { useState } from 'react';
import { X, Copy, Check, Share2 } from 'lucide-react';
import { Listing } from '../types';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  listing: Listing;
  onTrackEvent?: (name: string, payload: Record<string, unknown>) => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  isOpen,
  onClose,
  listing,
  onTrackEvent,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const currentUrl = window.location.href;
  const shareText = `Check out this ${listing.title} on OLX for ₹${listing.price.toLocaleString('en-IN')}: ${currentUrl}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    onTrackEvent?.('Share clicked', { platform: 'copy_link', listingId: listing.id });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: listing.title,
          text: `Check out ${listing.title} on OLX`,
          url: currentUrl,
        });
        onTrackEvent?.('Share clicked', { platform: 'native_share', listingId: listing.id });
        onClose();
      } catch (err) {
        // user cancelled
      }
    }
  };

  const shareChannels = [
    {
      name: 'WhatsApp',
      color: 'bg-emerald-500 hover:bg-emerald-600',
      iconUrl: 'https://cdn-icons-png.flaticon.com/512/3670/3670051.png',
      url: `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`,
    },
    {
      name: 'Telegram',
      color: 'bg-sky-500 hover:bg-sky-600',
      iconUrl: 'https://cdn-icons-png.flaticon.com/512/2111/2111646.png',
      url: `https://t.me/share/url?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(listing.title)}`,
    },
    {
      name: 'Facebook',
      color: 'bg-blue-600 hover:bg-blue-700',
      iconUrl: 'https://cdn-icons-png.flaticon.com/512/733/733547.png',
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
    },
    {
      name: 'X (Twitter)',
      color: 'bg-black hover:bg-gray-800',
      iconUrl: 'https://cdn-icons-png.flaticon.com/512/5969/5969020.png',
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full overflow-hidden border border-gray-100 animate-in fade-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/60">
          <div className="flex items-center gap-2 font-bold text-base text-gray-900">
            <Share2 className="w-5 h-5 text-[#002f34]" />
            <span>Share this Ad</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Channels grid */}
          <div className="grid grid-cols-4 gap-3 text-center">
            {shareChannels.map((ch) => (
              <a
                key={ch.name}
                href={ch.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onTrackEvent?.('Share clicked', { platform: ch.name, listingId: listing.id })}
                className="flex flex-col items-center gap-1.5 group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-full p-2.5 bg-gray-50 border border-gray-200 group-hover:scale-110 group-hover:border-teal-400 transition-all flex items-center justify-center shadow-xs">
                  <img src={ch.iconUrl} alt={ch.name} className="w-6 h-6 object-contain" />
                </div>
                <span className="text-[11px] font-medium text-gray-700 group-hover:text-[#002f34]">
                  {ch.name}
                </span>
              </a>
            ))}
          </div>

          {/* Native Web Share API if supported */}
          {typeof navigator !== 'undefined' && 'share' in navigator && (
            <button
              onClick={handleNativeShare}
              className="w-full py-2.5 px-4 bg-teal-50 border border-teal-200 hover:bg-teal-100 text-[#002f34] rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              Open Phone Share Sheet
            </button>
          )}

          {/* Copy Link Input */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
              Copy Ad Link
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={currentUrl}
                className="w-full text-xs py-2 px-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-600 truncate focus:outline-none"
              />
              <button
                onClick={handleCopy}
                className={`py-2 px-3.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all shrink-0 cursor-pointer ${
                  copied
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-[#002f34] text-white hover:bg-[#003d44]'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Copy
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
