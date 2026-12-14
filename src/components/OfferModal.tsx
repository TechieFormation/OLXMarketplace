import React, { useState } from 'react';
import { X, Tag, Send, CheckCircle2, Clock, XCircle, ArrowRight } from 'lucide-react';
import { Offer, Listing } from '../types';

interface OfferModalProps {
  isOpen: boolean;
  onClose: () => void;
  listing: Listing;
  currentOffer: Offer | null;
  onSendOffer: (amount: number, message: string) => void;
  onRespondCounter: (action: 'accept' | 'reject') => void;
  onResetOffer: () => void;
}

export const OfferModal: React.FC<OfferModalProps> = ({
  isOpen,
  onClose,
  listing,
  currentOffer,
  onSendOffer,
  onRespondCounter,
  onResetOffer,
}) => {
  const [offerAmount, setOfferAmount] = useState<number>(
    Math.round(listing.price * 0.9 / 100) * 100
  );
  const [message, setMessage] = useState('Hi, I am interested and can pick it up today.');

  if (!isOpen) return null;

  const formatPrice = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: listing.currency,
      maximumFractionDigits: 0,
    }).format(val);
  };

  const discountChips = [
    { label: '-5%', val: Math.round((listing.price * 0.95) / 100) * 100 },
    { label: '-10%', val: Math.round((listing.price * 0.90) / 100) * 100 },
    { label: '-15%', val: Math.round((listing.price * 0.85) / 100) * 100 },
    { label: '-20%', val: Math.round((listing.price * 0.80) / 100) * 100 },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (offerAmount <= 0) return;
    onSendOffer(offerAmount, message);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-white w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden border border-gray-200 animate-in slide-in-from-bottom-6 sm:zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/70">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-teal-100 text-teal-800 rounded-full">
              <Tag className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-base">Make an Offer</h3>
              <p className="text-xs text-gray-500">Negotiate directly with {listing?.seller?.name || 'Seller'}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {/* Item snippet */}
          <div className="flex items-center gap-3.5 p-3 rounded-lg bg-gray-50 border border-gray-200">
            <img
              src={listing.media[0]?.url}
              alt={listing.title}
              className="w-16 h-14 object-cover rounded-md border border-gray-300 shrink-0"
            />
            <div className="min-w-0 flex-1">
              <p className="text-xs text-gray-500 font-medium truncate">{listing.title}</p>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="text-xs text-gray-500">Asking Price:</span>
                <span className="text-base font-black text-[#002f34]">
                  {formatPrice(listing.price)}
                </span>
              </div>
            </div>
          </div>

          {/* Active Offer State / Timeline */}
          {currentOffer ? (
            <div className="space-y-4">
              <div className="p-4 rounded-xl border bg-gray-50/80">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-500 uppercase">Your Offer</span>
                  <span className="text-xs text-gray-400">{currentOffer.timestamp}</span>
                </div>
                <div className="text-2xl font-black text-gray-900 mt-1">
                  {formatPrice(currentOffer.offerAmount)}
                </div>
                {currentOffer.message && (
                  <p className="text-xs text-gray-600 mt-2 italic bg-white p-2 rounded border border-gray-200">
                    "{currentOffer.message}"
                  </p>
                )}
              </div>

              {/* Status Feedback */}
              {currentOffer.status === 'pending' && (
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5 animate-pulse" />
                  <div>
                    <h5 className="font-bold text-sm">Offer Sent • Pending Seller Response</h5>
                    <p className="text-xs text-amber-700 mt-1">
                      {listing?.seller?.name || 'The seller'} usually responds in 1 hour. You will be notified when they accept or counter.
                    </p>
                  </div>
                </div>
              )}

              {currentOffer.status === 'accepted' && (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-sm">Offer Accepted! 🎉</h5>
                    <p className="text-xs text-emerald-700 mt-1">
                      {listing?.seller?.name || 'The seller'} has agreed to {formatPrice(currentOffer.offerAmount)}. You can now chat or call to arrange pickup!
                    </p>
                  </div>
                </div>
              )}

              {currentOffer.status === 'rejected' && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-sm">Offer Declined</h5>
                    <p className="text-xs text-red-700 mt-1">
                      The seller declined this offer. You can submit a higher offer below.
                    </p>
                  </div>
                </div>
              )}

              {currentOffer.status === 'counter' && (
                <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 text-teal-950 space-y-3">
                  <div className="flex items-start gap-3">
                    <Tag className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-bold text-sm">Seller Sent a Counter Offer</h5>
                      <p className="text-xs text-teal-800 mt-0.5">
                        {listing?.seller?.name || 'The seller'} countered with:
                      </p>
                      <p className="text-2xl font-black text-[#002f34] mt-1">
                        {formatPrice(currentOffer.counterAmount || listing.price * 0.95)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <button
                      onClick={() => onRespondCounter('accept')}
                      className="flex-1 py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-xs shadow transition-colors cursor-pointer"
                    >
                      Accept Counter Offer
                    </button>
                    <button
                      onClick={() => onRespondCounter('reject')}
                      className="flex-1 py-2 px-3 bg-white border border-gray-300 hover:bg-gray-100 text-gray-700 rounded-lg font-bold text-xs transition-colors cursor-pointer"
                    >
                      Decline
                    </button>
                  </div>
                </div>
              )}

              {(currentOffer.status === 'rejected' || currentOffer.status === 'accepted') && (
                <button
                  onClick={onResetOffer}
                  className="w-full py-2 text-xs font-bold text-[#002f34] hover:underline cursor-pointer"
                >
                  Send a Different Offer
                </button>
              )}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Preset Discount Chips */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                  Quick Discount Presets
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {discountChips.map((chip) => (
                    <button
                      key={chip.label}
                      type="button"
                      onClick={() => setOfferAmount(chip.val)}
                      className={`py-2 px-2 text-center rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                        offerAmount === chip.val
                          ? 'border-[#002f34] bg-[#002f34] text-white shadow-xs'
                          : 'border-gray-200 bg-white text-gray-800 hover:bg-gray-50'
                      }`}
                    >
                      <div>{chip.label}</div>
                      <div className="text-[10px] font-normal opacity-80 truncate">
                        {formatPrice(chip.val)}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Input */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Your Offer Amount (₹)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-gray-500">₹</span>
                  <input
                    type="number"
                    min="1"
                    max={listing.price}
                    step="100"
                    value={offerAmount}
                    onChange={(e) => setOfferAmount(Number(e.target.value))}
                    className="w-full pl-8 pr-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-lg font-black text-gray-900 focus:bg-white focus:ring-2 focus:ring-[#002f34] focus:outline-none"
                    required
                  />
                </div>
                {offerAmount < listing.price * 0.6 && (
                  <p className="text-[11px] text-amber-600 mt-1">
                    Tip: Offers below 40% discount have lower acceptance rates from sellers.
                  </p>
                )}
              </div>

              {/* Optional message */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Message to Seller (optional)
                </label>
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="e.g. Can pick up this evening, cash in hand."
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#002f34] focus:outline-none"
                />
              </div>

              {/* CTAs */}
              <div className="flex items-center gap-3 pt-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-2.5 px-4 border border-gray-300 text-gray-700 font-bold text-sm rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-2 py-2.5 px-4 bg-[#002f34] hover:bg-[#003d44] text-white font-bold text-sm rounded-lg shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Send Offer {formatPrice(offerAmount)}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
