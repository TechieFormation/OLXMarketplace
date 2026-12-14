import React, { useState } from 'react';
import {
  X,
  CreditCard,
  QrCode,
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowRight,
  Receipt,
  Sparkles,
  Smartphone,
  ExternalLink,
  Copy,
  Check
} from 'lucide-react';
import { PaymentGatewayConfig, SubscriptionPlan, Listing, UserProfile, PaymentTransaction } from '../types';

interface PaymentCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  user?: UserProfile;
  currentUser?: UserProfile;
  plan?: SubscriptionPlan | null;
  listing?: Listing | null;
  purpose: 'subscription_upgrade' | 'featured_ad_boost';
  gateways: PaymentGatewayConfig[];
  taxPercent?: number;
  onPaymentSuccess: (transaction: PaymentTransaction) => void;
}

export const PaymentCheckoutModal: React.FC<PaymentCheckoutModalProps> = ({
  isOpen,
  onClose,
  user: userProp,
  currentUser,
  plan,
  listing,
  purpose,
  gateways,
  taxPercent = 18,
  onPaymentSuccess,
}) => {
  const activeUser = currentUser || userProp;
  const activeGateways = gateways.filter((g) => g.enabled);
  const [selectedGatewayId, setSelectedGatewayId] = useState<string>(
    activeGateways[0]?.id || 'gw_razorpay'
  );
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState<'checkout' | 'success'>('checkout');
  const [completedTx, setCompletedTx] = useState<PaymentTransaction | null>(null);

  // Card details form
  const [cardNumber, setCardNumber] = useState('4111 2222 3333 4444');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('890');
  const [cardName, setCardName] = useState(activeUser?.name || 'Customer');
  const [upiHandle, setUpiHandle] = useState(
    (activeUser?.phone ? activeUser.phone.replace(/[^0-9]/g, '').slice(-10) : '9876543210') + '@okhdfcbank'
  );
  const [copiedUpi, setCopiedUpi] = useState(false);

  // Sync cardName and upiHandle if activeUser changes
  React.useEffect(() => {
    if (activeUser?.name) {
      setCardName(activeUser.name);
    }
    if (activeUser?.phone) {
      setUpiHandle(activeUser.phone.replace(/[^0-9]/g, '').slice(-10) + '@okhdfcbank');
    }
  }, [activeUser?.name, activeUser?.phone]);

  if (!isOpen) return null;

  const currentGateway = gateways.find((g) => g.id === selectedGatewayId) || gateways[0];

  // Calculate pricing
  const baseAmount = purpose === 'subscription_upgrade' ? (plan?.price || 499) : 199;
  const taxAmount = Math.round(baseAmount * (taxPercent / 100) * 100) / 100;
  const feeAmount = currentGateway?.transactionFeePercent
    ? Math.round(baseAmount * (currentGateway.transactionFeePercent / 100) * 100) / 100
    : 0;
  const totalAmount = Math.round((baseAmount + taxAmount + feeAmount) * 100) / 100;

  const handlePayNow = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      const invNumber = `INV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const txRef = `${currentGateway.slug.toUpperCase()}_${Date.now()}`;

      const newTx: PaymentTransaction = {
        id: `tx_${Date.now()}`,
        invoiceNumber: invNumber,
        userId: activeUser?.id || 'usr_guest',
        userName: activeUser?.name || cardName || 'Customer',
        userEmail: activeUser?.email || 'customer@example.com',
        userPhone: activeUser?.phone || '+91 98765 43210',
        userRole: activeUser?.role || 'customer',
        purpose,
        planTier: plan?.tier,
        planName: plan?.name,
        listingId: listing?.id,
        listingTitle: listing?.title,
        amount: totalAmount,
        currency: 'INR',
        gateway: currentGateway.name,
        status: 'success',
        timestamp: new Date().toLocaleString('en-IN', {
          dateStyle: 'medium',
          timeStyle: 'short',
        }),
        paymentMethod: currentGateway.slug === 'upi' ? 'UPI (Instant QR)' : currentGateway.slug === 'stripe' ? 'Card (Stripe)' : 'Razorpay Secure Checkout',
        transactionReference: txRef,
      };

      setCompletedTx(newTx);
      setIsProcessing(false);
      setStep('success');
      onPaymentSuccess(newTx);
    }, 1800);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden border border-gray-100 animate-in fade-in zoom-in-95 duration-150 my-auto">
        {/* Header */}
        <div className="bg-[#002f34] text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-400/30 flex items-center justify-center text-[#23e5db]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider text-teal-300 font-bold flex items-center gap-1.5">
                <Lock className="w-3 h-3" />
                <span>256-Bit SSL Encrypted Checkout</span>
              </div>
              <h2 className="text-lg font-black tracking-tight text-white mt-0.5">
                {purpose === 'subscription_upgrade' ? `Upgrade to ${plan?.name}` : 'Feature Ad Boost'}
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-white/80 hover:text-white rounded-full hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 'checkout' ? (
          <div className="p-6 space-y-6">
            {/* Order summary pill */}
            <div className="bg-teal-50/60 rounded-xl p-4 border border-teal-200/80 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-teal-800 bg-teal-200/70 px-2 py-0.5 rounded-full">
                  {purpose === 'subscription_upgrade' ? 'Subscription Tier' : 'Classifieds Boost'}
                </span>
                <h4 className="font-black text-gray-900 text-sm mt-1">
                  {purpose === 'subscription_upgrade' ? plan?.name : `Featured Badge: ${listing?.title?.slice(0, 32)}...`}
                </h4>
                <p className="text-xs text-gray-500">
                  {purpose === 'subscription_upgrade'
                    ? `${plan?.maxActiveAds === 999 ? 'Unlimited' : plan?.maxActiveAds} ads • ${plan?.maxFeaturedAds} featured • 30 days validity`
                    : 'Pin to top of search results for 14 days'}
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs text-gray-400">Total payable</span>
                <div className="text-xl font-black text-[#002f34]">
                  ₹{totalAmount.toLocaleString('en-IN')}
                </div>
              </div>
            </div>

            {/* Select Gateway */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                Select Payment Gateway (Admin Managed)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {activeGateways.map((gw) => {
                  const isSel = gw.id === selectedGatewayId;
                  return (
                    <button
                      key={gw.id}
                      type="button"
                      onClick={() => setSelectedGatewayId(gw.id)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                        isSel
                          ? 'border-[#002f34] bg-teal-50/30 ring-2 ring-[#002f34]/20 shadow-xs'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-black text-xs text-gray-900">{gw.name}</span>
                        <span
                          className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                            gw.isLive ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                          }`}
                        >
                          {gw.isLive ? 'LIVE' : 'SANDBOX'}
                        </span>
                      </div>
                      <p className="text-[10px] text-gray-500 line-clamp-1 leading-tight">
                        {gw.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Gateway Interactive View */}
            <form onSubmit={handlePayNow} className="space-y-4">
              {currentGateway.slug === 'upi' ? (
                <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 text-center space-y-3">
                  <div className="inline-block p-3 bg-white rounded-xl shadow-xs border border-gray-200">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(
                        `upi://pay?pa=${currentGateway.upiVpa || 'olxclassifieds@okhdfcbank'}&pn=${encodeURIComponent(
                          currentGateway.merchantName || 'OLX India'
                        )}&am=${totalAmount}&cu=INR`
                      )}`}
                      alt="UPI QR Code"
                      className="w-32 h-32 mx-auto"
                    />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-800">
                      Scan with any UPI App (GPay, PhonePe, Paytm)
                    </div>
                    <div className="text-[11px] text-gray-500 mt-0.5 flex items-center justify-center gap-1">
                      <span>VPA: {currentGateway.upiVpa || 'olxclassifieds@okhdfcbank'}</span>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(currentGateway.upiVpa || 'olxclassifieds@okhdfcbank')}
                        className="text-teal-700 hover:underline inline-flex items-center"
                      >
                        {copiedUpi ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
                  <div className="flex items-center justify-between text-xs font-bold text-gray-700">
                    <span>Card Details ({currentGateway.name} Gateway)</span>
                    <span className="text-[10px] text-gray-400 font-normal">Auto-filled Test Card</span>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1">
                      Card Number
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="4111 2222 3333 4444"
                        className="w-full text-xs font-mono py-2 pl-9 pr-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#002f34] focus:outline-none"
                        required
                      />
                      <CreditCard className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1">
                        Expiry MM/YY
                      </label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM/YY"
                        className="w-full text-xs font-mono py-2 px-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#002f34] focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1">
                        CVV
                      </label>
                      <input
                        type="password"
                        maxLength={4}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        placeholder="123"
                        className="w-full text-xs font-mono py-2 px-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#002f34] focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1">
                      Cardholder Name
                    </label>
                    <input
                      type="text"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className="w-full text-xs py-2 px-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#002f34] focus:outline-none"
                      required
                    />
                  </div>
                </div>
              )}

              {/* Price Breakdown */}
              <div className="border-t border-gray-200 pt-3 space-y-1.5 text-xs text-gray-600">
                <div className="flex justify-between">
                  <span>Base Price</span>
                  <span className="font-semibold text-gray-900">₹{baseAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST ({taxPercent}%)</span>
                  <span>₹{taxAmount.toLocaleString('en-IN')}</span>
                </div>
                {feeAmount > 0 && (
                  <div className="flex justify-between text-[11px] text-gray-500">
                    <span>Gateway Processing Fee ({currentGateway.transactionFeePercent}%)</span>
                    <span>₹{feeAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between font-black text-sm text-[#002f34] pt-1.5 border-t border-gray-200">
                  <span>Total Amount</span>
                  <span>₹{totalAmount.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-3 bg-[#002f34] hover:bg-[#003d44] text-white font-bold text-sm rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                {isProcessing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Verifying with {currentGateway.name}...</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Authorize & Pay ₹{totalAmount.toLocaleString('en-IN')}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        ) : (
          /* Payment Success Confirmation */
          <div className="p-8 text-center space-y-5">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner animate-in zoom-in-50 duration-200">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                Payment Authorized & Verified
              </span>
              <h3 className="text-2xl font-black text-gray-900 mt-2">
                {purpose === 'subscription_upgrade' ? `${plan?.name} Activated!` : 'Listing Successfully Featured!'}
              </h3>
              <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
                Your account benefits and database records have been updated immediately in Firestore.
              </p>
            </div>

            {/* Receipt Card */}
            {completedTx && (
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 text-left text-xs space-y-2 font-mono">
                <div className="flex justify-between border-b border-gray-200 pb-2">
                  <span className="text-gray-500 font-sans">Invoice No:</span>
                  <span className="font-bold text-gray-900">{completedTx.invoiceNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 font-sans">Transaction Ref:</span>
                  <span className="text-gray-800">{completedTx.transactionReference}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 font-sans">Gateway Used:</span>
                  <span className="font-semibold text-teal-700">{completedTx.gateway}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 font-sans">Amount Paid:</span>
                  <span className="font-bold text-emerald-700">₹{completedTx.amount.toLocaleString('en-IN')} (Paid)</span>
                </div>
                <div className="flex justify-between text-[11px] text-gray-400">
                  <span className="font-sans">Time:</span>
                  <span>{completedTx.timestamp}</span>
                </div>
              </div>
            )}

            <button
              onClick={onClose}
              className="w-full py-2.5 bg-[#002f34] text-white font-bold text-sm rounded-xl hover:bg-[#003d44] transition-colors cursor-pointer"
            >
              Done & Return to Marketplace
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
