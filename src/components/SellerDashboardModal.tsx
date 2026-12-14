import React, { useState } from 'react';
import {
  X,
  Store,
  Crown,
  Plus,
  Layers,
  Sparkles,
  TrendingUp,
  MessageSquare,
  CheckCircle2,
  Trash2,
  ExternalLink,
  PhoneCall,
  ShieldCheck,
  User,
  Lock,
  Receipt,
  FileCheck,
  AlertCircle,
  Clock,
  Printer,
  UploadCloud,
  BadgeAlert
} from 'lucide-react';
import { Listing, UserProfile, SubscriptionPlan, PaymentTransaction, KYCDocument } from '../types';

interface SellerDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser?: UserProfile;
  user?: UserProfile;
  userPlan?: SubscriptionPlan | null;
  sellerListings: Listing[];
  onOpenPostAd: () => void;
  onOpenSubscription: () => void;
  onToggleStatus: (id: string, status: any) => void;
  onDeleteListing: (id: string) => void;
  onSelectListing: (listing: Listing) => void;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
  onUpdateKYC?: (kyc: KYCDocument) => void;
  transactions?: PaymentTransaction[];
}

export const SellerDashboardModal: React.FC<SellerDashboardModalProps> = ({
  isOpen,
  onClose,
  currentUser: userProp,
  user,
  userPlan,
  sellerListings = [],
  onOpenPostAd,
  onOpenSubscription,
  onToggleStatus,
  onDeleteListing,
  onSelectListing,
  onUpdateProfile,
  onUpdateKYC,
  transactions = [],
}) => {
  const activeUser = userProp || user;
  const [activeTab, setActiveTab] = useState<'ads' | 'profile_kyc' | 'payments'>('ads');

  // Profile Form state
  const [name, setName] = useState(activeUser?.name || '');
  const [businessName, setBusinessName] = useState(activeUser?.businessName || '');
  const [phone, setPhone] = useState(activeUser?.phone || '');
  const [email, setEmail] = useState(activeUser?.email || '');
  const [city, setCity] = useState(activeUser?.city || 'Ludhiana');
  const [address, setAddress] = useState(activeUser?.address || '');
  const [avatar, setAvatar] = useState(activeUser?.avatar || '');

  // Keep state updated when activeUser changes
  React.useEffect(() => {
    if (activeUser) {
      setName(activeUser?.name || '');
      setBusinessName(activeUser?.businessName || '');
      setPhone(activeUser?.phone || '');
      setEmail(activeUser?.email || '');
      setCity(activeUser?.city || 'Ludhiana');
      setAddress(activeUser?.address || '');
      setAvatar(activeUser?.avatar || '');
    }
  }, [activeUser]);

  // KYC state
  const existingKyc = activeUser?.kyc;
  const [docType, setDocType] = useState<KYCDocument['documentType']>(existingKyc?.documentType || 'gst');
  const [docNumber, setDocNumber] = useState(existingKyc?.documentNumber || '');
  const [docName, setDocName] = useState(existingKyc?.documentName || '');
  const [docFileUrl, setDocFileUrl] = useState(existingKyc?.documentFileUrl || '');

  // Password state
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  if (!isOpen) return null;

  const maxAds = userPlan?.maxActiveAds || 5;
  const maxFeatured = userPlan?.maxFeaturedAds || 0;
  const activeCount = sellerListings.filter((l) => l.status === 'active').length;
  const featuredCount = sellerListings.filter((l) => l.featured).length;
  const sellerTransactions = transactions.filter((t) => t.userId === activeUser?.id);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      name: name.trim(),
      businessName: businessName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      city: city.trim(),
      address: address.trim(),
      avatar: avatar.trim() || activeUser?.avatar,
    });
    setFeedback({ type: 'success', message: 'Seller profile saved successfully!' });
    setTimeout(() => setFeedback(null), 3000);
  };

  const handleSubmitKYC = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docNumber.trim()) {
      setFeedback({ type: 'error', message: 'Please provide a valid document or registration number.' });
      return;
    }

    const kycData: KYCDocument = {
      documentType: docType,
      documentNumber: docNumber.trim().toUpperCase(),
      documentName: docName.trim() || `${docType.toUpperCase()} Certificate`,
      documentFileUrl: docFileUrl.trim() || 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80',
      submittedAt: new Date().toISOString().split('T')[0],
      status: 'pending',
    };

    if (onUpdateKYC) {
      onUpdateKYC(kycData);
    } else {
      onUpdateProfile({ kyc: kycData });
    }
    setFeedback({ type: 'success', message: 'KYC Document submitted for Super Admin verification!' });
    setTimeout(() => setFeedback(null), 3500);
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword || newPassword.length < 6) {
      setFeedback({ type: 'error', message: 'Password must be at least 6 characters long.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setFeedback({ type: 'error', message: 'Passwords do not match.' });
      return;
    }

    onUpdateProfile({ password: newPassword });
    setNewPassword('');
    setConfirmPassword('');
    setFeedback({ type: 'success', message: 'Seller password updated successfully!' });
    setTimeout(() => setFeedback(null), 3000);
  };

  const kycStatus = activeUser?.kyc?.status || 'not_submitted';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/65 backdrop-blur-xs overflow-y-auto">
      <div className="bg-[#f8f9fa] w-full max-w-4xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden border border-gray-200 flex flex-col my-auto">
        {/* Top Header */}
        <div className="bg-[#002f34] text-white p-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3.5">
            <img
              src={activeUser?.avatar || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80'}
              alt={activeUser?.name || 'Seller'}
              className="w-12 h-12 rounded-2xl object-cover border-2 border-[#23e5db]"
            />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black text-white">{activeUser?.name || 'Seller'}</h2>
                <span className="bg-[#23e5db] text-[#002f34] text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full">
                  {(activeUser?.subscriptionTier || 'free').toUpperCase()} SELLER
                </span>
                {kycStatus === 'approved' && (
                  <span className="bg-emerald-500 text-white text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> KYC VERIFIED
                  </span>
                )}
              </div>
              <p className="text-xs text-teal-200 mt-0.5">
                {activeUser?.businessName || 'Verified Merchant Storefront'} • {activeUser?.phone || ''}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onClose();
                onOpenPostAd();
              }}
              className="py-2 px-3.5 bg-[#23e5db] hover:bg-[#1fd4cb] text-[#002f34] font-black text-xs rounded-xl shadow-sm flex items-center gap-1.5 cursor-pointer transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Post New Ad</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-white/80 hover:text-white rounded-full hover:bg-white/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-gray-200 bg-white px-6 shrink-0">
          <button
            onClick={() => {
              setActiveTab('ads');
              setFeedback(null);
            }}
            className={`py-3.5 px-4 font-bold text-xs border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'ads'
                ? 'border-[#002f34] text-[#002f34]'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>My Ads & Inventory ({sellerListings.length})</span>
          </button>
          <button
            onClick={() => {
              setActiveTab('profile_kyc');
              setFeedback(null);
            }}
            className={`py-3.5 px-4 font-bold text-xs border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'profile_kyc'
                ? 'border-[#002f34] text-[#002f34]'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            <FileCheck className="w-4 h-4" />
            <span>Profile, KYC & Security</span>
            {kycStatus === 'pending' && (
              <span className="w-2 h-2 rounded-full bg-amber-500" />
            )}
          </button>
          <button
            onClick={() => {
              setActiveTab('payments');
              setFeedback(null);
            }}
            className={`py-3.5 px-4 font-bold text-xs border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'payments'
                ? 'border-[#002f34] text-[#002f34]'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            <Receipt className="w-4 h-4" />
            <span>Billing & Invoices ({sellerTransactions.length})</span>
          </button>
        </div>

        {/* Feedback Alert */}
        {feedback && (
          <div className="mx-6 mt-4">
            <div
              className={`p-3.5 rounded-2xl text-xs font-semibold flex items-center gap-2 ${
                feedback.type === 'success'
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-rose-50 text-rose-800 border border-rose-200'
              }`}
            >
              {feedback.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              )}
              <span>{feedback.message}</span>
            </div>
          </div>
        )}

        {/* Tab 1: My Ads */}
        {activeTab === 'ads' && (
          <div className="p-6 overflow-y-auto space-y-6">
            {/* Plan Quota Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs">
                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">Active Ad Quota</div>
                <div className="text-2xl font-black text-[#002f34] mt-1">
                  {activeCount} <span className="text-sm font-normal text-gray-400">/ {maxAds}</span>
                </div>
                <div className="w-full bg-gray-100 h-2 rounded-full mt-2 overflow-hidden">
                  <div
                    className="bg-[#002f34] h-full rounded-full transition-all"
                    style={{ width: `${Math.min((activeCount / maxAds) * 100, 100)}%` }}
                  />
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs">
                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">Featured Boosts</div>
                <div className="text-2xl font-black text-[#002f34] mt-1">
                  {featuredCount} <span className="text-sm font-normal text-gray-400">/ {maxFeatured}</span>
                </div>
                <div className="w-full bg-gray-100 h-2 rounded-full mt-2 overflow-hidden">
                  <div
                    className="bg-amber-500 h-full rounded-full transition-all"
                    style={{ width: `${maxFeatured > 0 ? Math.min((featuredCount / maxFeatured) * 100, 100) : 0}%` }}
                  />
                </div>
              </div>

              <div className="bg-linear-to-br from-[#002f34] to-[#004850] text-white p-4 rounded-2xl shadow-2xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-teal-200 font-bold uppercase">Current Tier</span>
                    <Crown className="w-4 h-4 text-[#23e5db]" />
                  </div>
                  <div className="text-xl font-black text-white mt-1 capitalize">
                    {activeUser?.subscriptionTier || 'Free'} Plan
                  </div>
                </div>
                <button
                  onClick={() => {
                    onClose();
                    onOpenSubscription();
                  }}
                  className="mt-3 py-1.5 px-3 bg-[#23e5db] hover:bg-[#1fd4cb] text-[#002f34] text-xs font-black rounded-xl text-center cursor-pointer transition-colors"
                >
                  Upgrade or Extend Tier
                </button>
              </div>
            </div>

            {/* Listings List */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-black text-gray-800 uppercase tracking-wider">
                  Manage Inventory Listings ({sellerListings.length})
                </h3>
              </div>

              {sellerListings.length === 0 ? (
                <div className="bg-white rounded-2xl p-10 border border-gray-200 text-center">
                  <Store className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-base font-bold text-gray-700">No active listings yet</p>
                  <p className="text-xs text-gray-400 max-w-sm mx-auto mt-1 mb-4">
                    Post your first classified ad, industrial machine, or vehicle to start receiving verified buyer inquiries.
                  </p>
                  <button
                    onClick={() => {
                      onClose();
                      onOpenPostAd();
                    }}
                    className="px-5 py-2.5 bg-[#002f34] text-[#23e5db] hover:bg-black font-bold text-xs rounded-xl cursor-pointer"
                  >
                    Post an Ad Now
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {sellerListings.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white p-4 rounded-2xl border border-gray-200 hover:border-gray-300 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <img
                          src={item.media[0]?.url || 'https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=200&q=80'}
                          alt={item.title}
                          className="w-16 h-16 rounded-xl object-cover shrink-0 border border-gray-100"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span
                              className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${
                                item.status === 'active'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-gray-100 text-gray-600'
                              }`}
                            >
                              {item.status.toUpperCase()}
                            </span>
                            {item.featured && (
                              <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 flex items-center gap-1">
                                <Sparkles className="w-2.5 h-2.5" /> FEATURED
                              </span>
                            )}
                            <span className="text-xs text-gray-400">• {item.category}</span>
                          </div>
                          <h4 className="text-sm font-bold text-gray-900 truncate max-w-md mt-0.5">
                            {item.title}
                          </h4>
                          <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                            <span className="font-bold text-[#002f34]">
                              ₹{item.price.toLocaleString('en-IN')}
                            </span>
                            <span>• {item.views} Views</span>
                            <span>• {item.favorites} Favorites</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                        <button
                          onClick={() => {
                            onClose();
                            onSelectListing(item);
                          }}
                          className="p-2 text-gray-600 hover:text-[#002f34] hover:bg-gray-100 rounded-xl transition-colors cursor-pointer"
                          title="View on Live Marketplace"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() =>
                            onToggleStatus(item.id, item.status === 'active' ? 'sold' : 'active')
                          }
                          className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-colors cursor-pointer ${
                            item.status === 'active'
                              ? 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                              : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700'
                          }`}
                        >
                          {item.status === 'active' ? 'Mark as Sold' : 'Reactivate'}
                        </button>

                        <button
                          onClick={() => onDeleteListing(item.id)}
                          className="p-2 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                          title="Delete Ad"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Profile & KYC Verification */}
        {activeTab === 'profile_kyc' && (
          <div className="p-6 overflow-y-auto space-y-6">
            {/* KYC Status Banner */}
            <div
              className={`p-4 rounded-2xl border flex items-start gap-3.5 ${
                kycStatus === 'approved'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : kycStatus === 'pending'
                  ? 'bg-amber-50 border-amber-200 text-amber-900'
                  : 'bg-teal-50 border-teal-200 text-teal-900'
              }`}
            >
              {kycStatus === 'approved' ? (
                <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
              ) : kycStatus === 'pending' ? (
                <Clock className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
              ) : (
                <BadgeAlert className="w-6 h-6 text-teal-600 shrink-0 mt-0.5" />
              )}
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm">
                    {kycStatus === 'approved'
                      ? 'KYC Verification Approved'
                      : kycStatus === 'pending'
                      ? 'KYC Verification Under Review'
                      : 'KYC Document Submission Required'}
                  </h4>
                  <span
                    className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                      kycStatus === 'approved'
                        ? 'bg-emerald-200 text-emerald-800'
                        : kycStatus === 'pending'
                        ? 'bg-amber-200 text-amber-800'
                        : 'bg-teal-200 text-teal-800'
                    }`}
                  >
                    {kycStatus.replace('_', ' ')}
                  </span>
                </div>
                <p className="text-xs mt-1 leading-relaxed opacity-90">
                  {kycStatus === 'approved'
                    ? `Verified ID: ${existingKyc?.documentNumber} (${existingKyc?.documentType.toUpperCase()}). Your listings feature the official Verified Seller badge.`
                    : kycStatus === 'pending'
                    ? `Submitted on ${existingKyc?.submittedAt}. The platform compliance administrator is reviewing your legal credentials.`
                    : 'Submit your business registration, GSTIN, PAN, or Trade License to obtain the Verified Merchant badge and unlimited leads.'}
                </p>
              </div>
            </div>

            {/* KYC Submission Form */}
            <div className="bg-white p-5 rounded-2xl border border-gray-200">
              <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-[#002f34]" />
                <span>Submit / Update KYC Documents</span>
              </h3>
              <form onSubmit={handleSubmitKYC} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Document Type</label>
                    <select
                      value={docType}
                      onChange={(e) => setDocType(e.target.value as any)}
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-sm text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                    >
                      <option value="gst">GST Registration Certificate (GSTIN)</option>
                      <option value="pan">Permanent Account Number (PAN Card)</option>
                      <option value="aadhaar">Aadhaar Card Verification</option>
                      <option value="business_license">Heavy Machinery / Motor Trade License</option>
                      <option value="msme_reg">MSME / Udyam Registration</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Document / License ID Number</label>
                    <input
                      type="text"
                      value={docNumber}
                      onChange={(e) => setDocNumber(e.target.value)}
                      placeholder="e.g. 03AABCV9948K1Z5"
                      required
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-sm font-mono text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Document Legal Title</label>
                    <input
                      type="text"
                      value={docName}
                      onChange={(e) => setDocName(e.target.value)}
                      placeholder="e.g. Vikram Motors GST Certificate"
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-sm text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Document Image / PDF URL</label>
                    <input
                      type="url"
                      value={docFileUrl}
                      onChange={(e) => setDocFileUrl(e.target.value)}
                      placeholder="https://..."
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-sm text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#002f34] hover:bg-[#00383f] text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <UploadCloud className="w-4 h-4 text-[#23e5db]" />
                    <span>Submit Document to Admin</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Seller Profile Form */}
            <div className="bg-white p-5 rounded-2xl border border-gray-200">
              <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                <User className="w-4 h-4 text-[#002f34]" />
                <span>Seller Storefront & Contact Details</span>
              </h3>
              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Contact Person Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-sm text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Business / Storefront Name</label>
                    <input
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="e.g. Vikram Heavy Machinery & Motors"
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-sm text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Phone Number</label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-sm text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-sm text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">City / Hub</label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-sm text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Business Address</label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-sm text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#002f34] hover:bg-[#00383f] text-white font-bold text-xs rounded-xl shadow-xs transition-all cursor-pointer"
                  >
                    Save Seller Profile
                  </button>
                </div>
              </form>
            </div>

            {/* Change Password */}
            <div className="bg-white p-5 rounded-2xl border border-gray-200 max-w-lg">
              <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#002f34]" />
                <span>Change Seller Password</span>
              </h3>
              <form onSubmit={handleChangePassword} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">New Password</label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    placeholder="Enter min 6 characters"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-sm text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Confirm New Password</label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    placeholder="Re-enter password"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-sm text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#002f34] hover:bg-[#00383f] text-white font-bold text-xs rounded-xl shadow-xs transition-all cursor-pointer"
                >
                  Update Password
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Tab 3: Billing & Payment History */}
        {activeTab === 'payments' && (
          <div className="p-6 overflow-y-auto space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">
                  Subscription & Ad Boost Invoices
                </h3>
                <p className="text-xs text-gray-500">Official GST tax invoices generated for this seller account.</p>
              </div>
              <button
                onClick={() => window.print()}
                className="py-1.5 px-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Statement</span>
              </button>
            </div>

            {sellerTransactions.length === 0 ? (
              <div className="bg-white rounded-2xl p-10 border border-gray-200 text-center">
                <Receipt className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                <p className="font-bold text-sm text-gray-700">No payment transactions found</p>
                <p className="text-xs text-gray-400 mt-1">
                  When you purchase subscription upgrades or featured listings, invoices will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {sellerTransactions.map((tx) => (
                  <div
                    key={tx.id}
                    className="bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[#002f34]">{tx.invoiceNumber}</span>
                        <span
                          className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                            tx.status === 'success'
                              ? 'bg-emerald-100 text-emerald-800'
                              : tx.status === 'pending'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {tx.status}
                        </span>
                        <span className="text-xs text-gray-400">• Gateway: {tx.gateway}</span>
                      </div>
                      <h4 className="text-sm font-bold text-gray-900 mt-1">
                        {tx.purpose === 'subscription_upgrade'
                          ? `Subscription Upgrade - ${tx.planName}`
                          : `Featured Boost - ${tx.listingTitle || 'Ad Promotion'}`}
                      </h4>
                      <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {tx.timestamp} • Ref: <code className="text-gray-700">{tx.transactionReference}</code>
                      </p>
                    </div>

                    <div className="text-right self-end sm:self-center shrink-0">
                      <div className="text-lg font-black text-[#002f34]">
                        ₹{tx.amount.toLocaleString('en-IN')}
                      </div>
                      <span className="text-[11px] text-gray-500">Method: {tx.paymentMethod || 'UPI / Card'}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
