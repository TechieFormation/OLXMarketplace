import React from 'react';
import {
  X,
  Check,
  Crown,
  Sparkles,
  ShieldCheck,
  Zap,
  Star,
  Award,
  ArrowRight,
  TrendingUp,
  MessageSquare,
  PhoneCall
} from 'lucide-react';
import { SubscriptionPlan, UserProfile } from '../types';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  user?: UserProfile;
  currentUser?: UserProfile;
  plans: SubscriptionPlan[];
  onSelectPlan: (plan: SubscriptionPlan) => void;
}

export const SubscriptionModal: React.FC<SubscriptionModalProps> = ({
  isOpen,
  onClose,
  user: userProp,
  currentUser,
  plans,
  onSelectPlan,
}) => {
  if (!isOpen) return null;

  const activeUser = currentUser || userProp;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/65 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl overflow-hidden border border-gray-100 animate-in fade-in zoom-in-95 duration-150 my-auto">
        {/* Header Hero Banner */}
        <div className="bg-gradient-to-r from-[#002f34] via-[#004d56] to-[#002f34] text-white p-6 sm:p-8 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 text-white/80 hover:text-white rounded-full hover:bg-white/10 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-[#23e5db]/20 border border-[#23e5db]/40 text-[#23e5db] text-xs font-bold px-3 py-1 rounded-full mb-3">
              <Crown className="w-3.5 h-3.5" />
              <span>OLX Seller Pro Membership</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Upgrade Your Selling Power
            </h2>
            <p className="text-xs sm:text-sm text-teal-100/90 mt-2 leading-relaxed">
              Unlock verified seller status, boost your ads to the top of search results, receive up to 5x more buyer leads, and manage your inventory with zero commission.
            </p>
          </div>

          {/* Current plan badge */}
          <div className="mt-4 inline-flex items-center gap-2 bg-black/30 backdrop-blur-xs px-3 py-1.5 rounded-lg border border-white/10 text-xs">
            <span className="text-gray-300">Your Current Plan:</span>
            <span className="font-black uppercase tracking-wider text-[#23e5db]">
              {activeUser?.subscriptionTier || 'Free Plan'}
            </span>
            {activeUser?.subscriptionExpiresAt && (
              <span className="text-[11px] text-gray-400">
                (Valid till {activeUser.subscriptionExpiresAt})
              </span>
            )}
          </div>
        </div>

        {/* Plan Cards Grid */}
        <div className="p-6 sm:p-8 bg-gray-50/50">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan) => {
              const isCurrent = activeUser?.subscriptionTier === plan.tier;
              const isDiamond = plan.tier === 'diamond';
              const isPlatinum = plan.tier === 'platinum';

              return (
                <div
                  key={plan.id}
                  className={`relative rounded-2xl bg-white border transition-all duration-200 flex flex-col justify-between ${
                    isPlatinum
                      ? 'border-[#002f34] shadow-xl ring-2 ring-[#002f34]/30 scale-[1.02]'
                      : 'border-gray-200 hover:border-gray-300 shadow-md'
                  }`}
                >
                  {/* Highlight pill */}
                  {plan.recommended && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-teal-600 to-[#002f34] text-white text-[11px] font-black uppercase tracking-wider px-3.5 py-1 rounded-full shadow-sm flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-[#23e5db]" />
                      <span>Most Popular</span>
                    </div>
                  )}

                  {isDiamond && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-[11px] font-black uppercase tracking-wider px-3.5 py-1 rounded-full shadow-sm flex items-center gap-1">
                      <Crown className="w-3 h-3 text-amber-300" />
                      <span>Dealer VIP</span>
                    </div>
                  )}

                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-black text-gray-900">{plan.name}</h3>
                      <span
                        className={`w-8 h-8 rounded-xl flex items-center justify-center text-white bg-gradient-to-br ${plan.badgeColor}`}
                      >
                        {isDiamond ? <Crown className="w-4 h-4" /> : isPlatinum ? <Zap className="w-4 h-4" /> : <Star className="w-4 h-4" />}
                      </span>
                    </div>

                    {/* Price */}
                    <div className="flex items-baseline gap-1 my-4">
                      <span className="text-3xl font-black text-[#002f34]">
                        ₹{plan.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-gray-500 font-medium">/ 30 Days</span>
                    </div>

                    <p className="text-xs text-gray-600 mb-6 pb-4 border-b border-gray-100">
                      {isDiamond
                        ? 'For heavy dealers & stores with large inventory.'
                        : isPlatinum
                        ? 'For frequent sellers wanting fastest deals.'
                        : 'Great starter package for casual sellers.'}
                    </p>

                    {/* Features list */}
                    <div className="space-y-3 text-xs">
                      {plan.features.map((feature, i) => (
                        <div key={i} className="flex items-start gap-2 text-gray-700">
                          <Check className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                          <span className="leading-snug">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA button */}
                  <div className="p-6 pt-0">
                    <button
                      onClick={() => onSelectPlan(plan)}
                      disabled={isCurrent}
                      className={`w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer ${
                        isCurrent
                          ? 'bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed'
                          : isPlatinum
                          ? 'bg-[#002f34] hover:bg-[#003d44] text-white shadow-md'
                          : isDiamond
                          ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-md'
                          : 'bg-teal-50 border border-teal-300 text-[#002f34] hover:bg-teal-100'
                      }`}
                    >
                      {isCurrent ? (
                        <span>Current Active Plan</span>
                      ) : (
                        <>
                          <span>Activate {plan.name}</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Guarantee banner */}
          <div className="mt-8 p-4 bg-white rounded-2xl border border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-600">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">100% Safe & Instant Activation</h4>
                <p className="text-gray-500 text-[11px]">
                  All payments are processed securely via admin-configured gateways (Razorpay, Stripe, UPI).
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-[11px] font-semibold text-gray-700">
              <span className="flex items-center gap-1"><Zap className="w-3.5 h-3.5 text-amber-500" /> Instant Quota Upgrade</span>
              <span className="flex items-center gap-1"><Check className="w-3.5 h-3.5 text-teal-600" /> Auto-Generated Invoice</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
