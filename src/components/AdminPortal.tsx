import React, { useState } from 'react';
import {
  ShieldAlert,
  Users,
  Layers,
  CreditCard,
  Settings,
  Database,
  Download,
  Github,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Sparkles,
  Search,
  Filter,
  Eye,
  Trash2,
  Edit,
  Save,
  Plus,
  ArrowUpRight,
  TrendingUp,
  DollarSign,
  Lock,
  RefreshCw,
  ExternalLink,
  Crown,
  Tag,
  Check,
  Globe,
  FileText,
  Cog,
  ShieldCheck,
  LogOut,
  User,
  KeyRound,
  Camera,
  Video,
  Receipt,
  Tractor,
  X
} from 'lucide-react';
import {
  Listing,
  UserProfile,
  SubscriptionPlan,
  PaymentGatewayConfig,
  PaymentTransaction,
  SiteSettings,
  UserRole,
  SubscriptionTier,
  CategoryItem,
  StaticPage,
} from '../types';
import { AdminCategoriesManager } from './admin/AdminCategoriesManager';
import { AdminCmsManager } from './admin/AdminCmsManager';
import { AdminSeoManager } from './admin/AdminSeoManager';
import { AdminKycManager } from './admin/AdminKycManager';
import { AdminPaymentsManager } from './admin/AdminPaymentsManager';

interface AdminPortalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser?: UserProfile;
  user?: UserProfile;
  listings: Listing[];
  users: UserProfile[];
  plans: SubscriptionPlan[];
  gateways: PaymentGatewayConfig[];
  transactions: PaymentTransaction[];
  settings: SiteSettings;
  categories: CategoryItem[];
  staticPages: StaticPage[];
  onUpdateListing: (id: string, partial: Partial<Listing>) => Promise<void>;
  onDeleteListing: (id: string) => Promise<void>;
  onUpdateUser: (id: string, partial: Partial<UserProfile>) => Promise<void>;
  onUpdatePlan: (id: string, partial: Partial<SubscriptionPlan>) => Promise<void>;
  onUpdateGateway: (id: string, partial: Partial<PaymentGatewayConfig>) => Promise<void>;
  onUpdateSettings: (settings: SiteSettings) => Promise<void>;
  onExportDatabase: () => Promise<void>;
  onUpdateCategory: (id: string, partial: Partial<CategoryItem>) => Promise<void>;
  onSaveCategory: (cat: CategoryItem) => Promise<void>;
  onDeleteCategory: (id: string) => Promise<void>;
  onUpdateStaticPage: (id: string, partial: Partial<StaticPage>) => Promise<void>;
  onSaveStaticPage: (page: StaticPage) => Promise<void>;
  onPreviewStaticPage: (page: StaticPage) => void;
  onUpdateTransactionStatus: (id: string, status: 'success' | 'pending' | 'failed' | 'refunded') => Promise<void>;
  onAdminLogout: () => void;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({
  isOpen,
  onClose,
  currentUser: userProp,
  user,
  listings = [],
  users = [],
  plans = [],
  gateways = [],
  transactions = [],
  settings,
  categories = [],
  staticPages = [],
  onUpdateListing,
  onDeleteListing,
  onUpdateUser,
  onUpdatePlan,
  onUpdateGateway,
  onUpdateSettings,
  onExportDatabase,
  onUpdateCategory,
  onSaveCategory,
  onDeleteCategory,
  onUpdateStaticPage,
  onSaveStaticPage,
  onPreviewStaticPage,
  onUpdateTransactionStatus,
  onAdminLogout,
}) => {
  const activeUser = userProp || user;
  const [activeTab, setActiveTab] = useState<
    | 'overview'
    | 'categories'
    | 'cms'
    | 'seo'
    | 'kyc'
    | 'payments'
    | 'listings'
    | 'users'
    | 'subscriptions'
    | 'gateways'
    | 'media_settings'
    | 'backup_github'
  >('overview');

  // Filter & search states
  const [listingSearch, setListingSearch] = useState('');
  const [listingStatusFilter, setListingStatusFilter] = useState<string>('all');
  const [userSearch, setUserSearch] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState<string>('all');

  // Gateway & Plan edit state
  const [editingGatewayId, setEditingGatewayId] = useState<string | null>(null);
  const [gatewayForm, setGatewayForm] = useState<Partial<PaymentGatewayConfig>>({});
  const [editingPlanId, setEditingPlanId] = useState<string | null>(null);
  const [planForm, setPlanForm] = useState<Partial<SubscriptionPlan>>({});

  // Status message
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Admin Profile & Password Modals
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);

  // Admin profile state
  const [adminName, setAdminName] = useState(activeUser?.name || 'Platform Administrator');
  const [adminPhone, setAdminPhone] = useState(activeUser?.phone || '+91 99887 76655');
  const [adminAvatar, setAdminAvatar] = useState(activeUser?.avatar || '');

  React.useEffect(() => {
    if (activeUser) {
      setAdminName(activeUser?.name || 'Platform Administrator');
      setAdminPhone(activeUser?.phone || '+91 99887 76655');
      setAdminAvatar(activeUser?.avatar || '');
    }
  }, [activeUser]);

  // Admin password state
  const [currentPasswordInput, setCurrentPasswordInput] = useState('');
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // Media settings state
  const [mediaSettings, setMediaSettings] = useState(settings.maxPhotosPerListing || {
    free: 5,
    gold: 12,
    platinum: 20,
    diamond: 35,
  });

  if (!isOpen) return null;

  const showToast = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(null), 3500);
  };

  // Metrics
  const totalRevenue = transactions.reduce((sum, tx) => sum + (tx.status === 'success' ? tx.amount : 0), 0);
  const activeListingsCount = listings.filter((l) => l.status === 'active').length;
  const pendingReviewCount = listings.filter((l) => l.status === 'pending_review').length;
  const sellersCount = users.filter((u) => u.role === 'seller' || u.subscriptionTier !== 'free').length;
  const pendingKycCount = users.filter((u) => u.kyc?.status === 'pending').length;

  // Filtered listings
  const filteredListings = listings.filter((l) => {
    if (!l) return false;
    const q = listingSearch.toLowerCase();
    const matchesSearch =
      (l.title || '').toLowerCase().includes(q) ||
      (l.seller?.name || '').toLowerCase().includes(q) ||
      (l.category || '').toLowerCase().includes(q);
    const matchesStatus = listingStatusFilter === 'all' || l.status === listingStatusFilter;
    return matchesSearch && matchesStatus;
  });

  // Filtered users
  const filteredUsers = users.filter((u) => {
    if (!u) return false;
    const q = userSearch.toLowerCase();
    const matchesSearch =
      (u.name || '').toLowerCase().includes(q) ||
      (u.email || '').toLowerCase().includes(q) ||
      (u.phone || '').toLowerCase().includes(q);
    const matchesRole = userRoleFilter === 'all' || u.role === userRoleFilter;
    return matchesSearch && matchesRole;
  });

  const handleSaveGateway = async (id: string) => {
    await onUpdateGateway(id, gatewayForm);
    setEditingGatewayId(null);
    showToast('Payment gateway configuration updated successfully');
  };

  const handleSavePlan = async (id: string) => {
    await onUpdatePlan(id, planForm);
    setEditingPlanId(null);
    showToast('Subscription plan updated successfully');
  };

  const handleSaveAdminProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    await onUpdateUser(activeUser?.id || 'usr_admin', {
      name: adminName.trim(),
      phone: adminPhone.trim(),
      avatar: adminAvatar.trim() || activeUser?.avatar,
    });
    setIsEditProfileOpen(false);
    showToast('Admin profile updated successfully');
  };

  const handleChangeAdminPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError('');
    const expectedPassword = settings.adminPassword || 'Admin@567!';

    if (currentPasswordInput !== expectedPassword) {
      setPasswordError('Current admin password does not match.');
      return;
    }
    if (newPasswordInput.length < 6) {
      setPasswordError('New password must be at least 6 characters long.');
      return;
    }
    if (newPasswordInput !== confirmPasswordInput) {
      setPasswordError('New password and confirmation do not match.');
      return;
    }

    // Save to Firestore site_settings
    await onUpdateSettings({
      ...settings,
      adminPassword: newPasswordInput,
    });

    setCurrentPasswordInput('');
    setNewPasswordInput('');
    setConfirmPasswordInput('');
    setIsChangePasswordOpen(false);
    showToast('Admin password updated successfully in Cloud Firestore');
  };

  const handleSaveMediaSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    await onUpdateSettings({
      ...settings,
      maxPhotosPerListing: mediaSettings,
    });
    showToast('Photo upload limits updated successfully');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/75 backdrop-blur-xs overflow-y-auto">
      <div className="bg-[#f8f9fa] w-full max-w-7xl h-[94vh] rounded-3xl shadow-2xl overflow-hidden border border-gray-200 flex flex-col my-auto">
        {/* Top Navbar with Admin Profile, Password, Logout */}
        <div className="bg-[#002f34] text-white px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shrink-0 border-b border-teal-800">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#23e5db]/20 border border-[#23e5db]/40 flex items-center justify-center text-[#23e5db]">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-black tracking-tight text-white">
                  OLX Central Administration Hub
                </h1>
                <span className="bg-rose-500 text-white text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full">
                  Super Admin
                </span>
              </div>
              <p className="text-xs text-teal-200">
                Logged in: <strong className="text-white">info@techieformation.com</strong> • Cloud Firestore Synchronized
              </p>
            </div>
          </div>

          {/* Admin Header Action Controls (Edit Profile, Change Password, Logout, Close) */}
          <div className="flex items-center gap-2 self-end sm:self-center flex-wrap">
            <button
              onClick={() => setIsEditProfileOpen(true)}
              className="py-1.5 px-3 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer border border-white/10"
            >
              <User className="w-3.5 h-3.5 text-[#23e5db]" />
              <span>Edit Profile</span>
            </button>

            <button
              onClick={() => {
                setPasswordError('');
                setIsChangePasswordOpen(true);
              }}
              className="py-1.5 px-3 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer border border-white/10"
            >
              <KeyRound className="w-3.5 h-3.5 text-[#23e5db]" />
              <span>Change Password</span>
            </button>

            <button
              onClick={onAdminLogout}
              className="py-1.5 px-3 bg-rose-500/20 hover:bg-rose-500 text-rose-200 hover:text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer border border-rose-500/40"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 text-white/80 hover:text-white rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
              title="Close Panel"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Status Toast */}
        {statusMessage && (
          <div className="bg-emerald-600 text-white text-xs font-bold py-2 px-6 text-center animate-in fade-in duration-200 flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>{statusMessage}</span>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="bg-white border-b border-gray-200 px-6 flex items-center gap-1 sm:gap-2 overflow-x-auto shrink-0 text-xs font-bold">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3.5 px-3 border-b-2 transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === 'overview'
                ? 'border-[#002f34] text-[#002f34]'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Overview</span>
          </button>

          <button
            onClick={() => setActiveTab('categories')}
            className={`py-3.5 px-3 border-b-2 transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === 'categories'
                ? 'border-[#002f34] text-[#002f34]'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            <Cog className="w-4 h-4" />
            <span>Machine & Categories ({categories.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('cms')}
            className={`py-3.5 px-3 border-b-2 transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === 'cms'
                ? 'border-[#002f34] text-[#002f34]'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>CMS Static Pages ({staticPages.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('seo')}
            className={`py-3.5 px-3 border-b-2 transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === 'seo'
                ? 'border-[#002f34] text-[#002f34]'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>SEO & Analytics</span>
          </button>

          <button
            onClick={() => setActiveTab('kyc')}
            className={`py-3.5 px-3 border-b-2 transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === 'kyc'
                ? 'border-[#002f34] text-[#002f34]'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Seller KYC Approvals</span>
            {pendingKycCount > 0 && (
              <span className="bg-amber-500 text-white text-[10px] px-1.5 py-0.2 rounded-full">
                {pendingKycCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('payments')}
            className={`py-3.5 px-3 border-b-2 transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === 'payments'
                ? 'border-[#002f34] text-[#002f34]'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            <Receipt className="w-4 h-4" />
            <span>Payment History ({transactions.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('listings')}
            className={`py-3.5 px-3 border-b-2 transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === 'listings'
                ? 'border-[#002f34] text-[#002f34]'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Listings ({listings.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('subscriptions')}
            className={`py-3.5 px-3 border-b-2 transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === 'subscriptions'
                ? 'border-[#002f34] text-[#002f34]'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            <Crown className="w-4 h-4" />
            <span>Subscriptions</span>
          </button>

          <button
            onClick={() => setActiveTab('gateways')}
            className={`py-3.5 px-3 border-b-2 transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === 'gateways'
                ? 'border-[#002f34] text-[#002f34]'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            <CreditCard className="w-4 h-4" />
            <span>Gateways</span>
          </button>

          <button
            onClick={() => setActiveTab('media_settings')}
            className={`py-3.5 px-3 border-b-2 transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === 'media_settings'
                ? 'border-[#002f34] text-[#002f34]'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            <Camera className="w-4 h-4" />
            <span>Photo & Video Limits</span>
          </button>

          <button
            onClick={() => setActiveTab('backup_github')}
            className={`py-3.5 px-3 border-b-2 transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === 'backup_github'
                ? 'border-[#002f34] text-[#002f34]'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>Backup & Database</span>
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* TAB: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Metric Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Revenue Collected</span>
                    <DollarSign className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div className="text-2xl font-black text-[#002f34] mt-2">
                    ₹{totalRevenue.toLocaleString('en-IN')}
                  </div>
                  <span className="text-xs text-emerald-600 font-semibold mt-1 inline-block">
                    via 4 Payment Gateways
                  </span>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Active Inventory</span>
                    <Layers className="w-4 h-4 text-[#002f34]" />
                  </div>
                  <div className="text-2xl font-black text-[#002f34] mt-2">
                    {activeListingsCount}
                  </div>
                  <span className="text-xs text-gray-500 mt-1 inline-block">
                    {pendingReviewCount} pending verification
                  </span>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Registered Sellers</span>
                    <Users className="w-4 h-4 text-teal-600" />
                  </div>
                  <div className="text-2xl font-black text-[#002f34] mt-2">
                    {sellersCount}
                  </div>
                  <span className="text-xs text-teal-700 font-semibold mt-1 inline-block">
                    {pendingKycCount} awaiting KYC approval
                  </span>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Machine Categories</span>
                    <Tractor className="w-4 h-4 text-amber-600" />
                  </div>
                  <div className="text-2xl font-black text-[#002f34] mt-2">
                    {categories.length}
                  </div>
                  <span className="text-xs text-amber-700 font-semibold mt-1 inline-block">
                    Full CMS & Machine controls
                  </span>
                </div>
              </div>

              {/* Quick Action Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div
                  onClick={() => setActiveTab('kyc')}
                  className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs hover:border-[#002f34] cursor-pointer transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-gray-900">Approve Seller KYC</h4>
                      <p className="text-xs text-gray-500">{pendingKycCount} pending document reviews</p>
                    </div>
                  </div>
                </div>

                <div
                  onClick={() => setActiveTab('categories')}
                  className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs hover:border-[#002f34] cursor-pointer transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center">
                      <Cog className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-gray-900">Manage Machine Categories</h4>
                      <p className="text-xs text-gray-500">Excavators, Tractors, CNC & Spares</p>
                    </div>
                  </div>
                </div>

                <div
                  onClick={() => setActiveTab('cms')}
                  className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs hover:border-[#002f34] cursor-pointer transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-gray-900">Edit Static CMS Pages</h4>
                      <p className="text-xs text-gray-500">{staticPages.length} active legal & info pages</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB: MACHINE & ALL CATEGORIES (Requirement 9) */}
          {activeTab === 'categories' && (
            <AdminCategoriesManager
              categories={categories}
              onUpdateCategory={onUpdateCategory}
              onSaveCategory={onSaveCategory}
              onDeleteCategory={onDeleteCategory}
            />
          )}

          {/* TAB: CMS & STATIC PAGES (Requirement 6 & 7) */}
          {activeTab === 'cms' && (
            <AdminCmsManager
              staticPages={staticPages}
              onUpdateStaticPage={onUpdateStaticPage}
              onSaveStaticPage={onSaveStaticPage}
              onPreviewPage={onPreviewStaticPage}
            />
          )}

          {/* TAB: SEO & ANALYTICS (Requirement 8) */}
          {activeTab === 'seo' && (
            <AdminSeoManager
              settings={settings}
              onUpdateSettings={onUpdateSettings}
            />
          )}

          {/* TAB: SELLER KYC APPROVALS (Requirement 2) */}
          {activeTab === 'kyc' && (
            <AdminKycManager
              users={users}
              onUpdateUser={onUpdateUser}
            />
          )}

          {/* TAB: PAYMENT TRANSACTIONS (Requirement 9) */}
          {activeTab === 'payments' && (
            <AdminPaymentsManager
              transactions={transactions}
              onUpdateTransactionStatus={onUpdateTransactionStatus}
            />
          )}

          {/* TAB: LISTINGS MODERATION */}
          {activeTab === 'listings' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <h3 className="text-base font-black text-gray-900">
                  Moderation & Listings ({filteredListings.length})
                </h3>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <input
                    type="text"
                    value={listingSearch}
                    onChange={(e) => setListingSearch(e.target.value)}
                    placeholder="Search listings..."
                    className="bg-white border border-gray-300 rounded-xl px-3 py-1.5 text-xs"
                  />
                  <select
                    value={listingStatusFilter}
                    onChange={(e) => setListingStatusFilter(e.target.value)}
                    className="bg-white border border-gray-300 rounded-xl px-3 py-1.5 text-xs font-semibold"
                  >
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="pending_review">Pending Review</option>
                    <option value="rejected">Rejected</option>
                    <option value="sold">Sold</option>
                  </select>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-2xs">
                <table className="w-full text-left text-xs">
                  <thead className="bg-gray-50 text-gray-500 font-semibold border-b border-gray-200">
                    <tr>
                      <th className="p-3.5">Listing</th>
                      <th className="p-3.5">Category</th>
                      <th className="p-3.5">Price</th>
                      <th className="p-3.5">Seller</th>
                      <th className="p-3.5">Status</th>
                      <th className="p-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredListings.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50/80">
                        <td className="p-3.5">
                          <div className="flex items-center gap-2.5">
                            <img
                              src={item.media[0]?.url || 'https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=100&q=80'}
                              alt={item.title}
                              className="w-10 h-10 rounded-lg object-cover"
                            />
                            <div>
                              <div className="font-bold text-gray-900 truncate max-w-xs">{item.title}</div>
                              <div className="text-[11px] text-gray-400">{item.location.city}</div>
                            </div>
                          </div>
                        </td>
                        <td className="p-3.5 font-medium text-gray-600">{item.category}</td>
                        <td className="p-3.5 font-black text-[#002f34]">₹{item.price.toLocaleString('en-IN')}</td>
                        <td className="p-3.5 font-medium text-gray-800">{item.seller?.name || 'Seller'}</td>
                        <td className="p-3.5">
                          <select
                            value={item.status}
                            onChange={(e) => onUpdateListing(item.id, { status: e.target.value as any })}
                            className="bg-gray-50 border border-gray-300 rounded-lg px-2 py-1 text-[11px] font-bold"
                          >
                            <option value="active">Active</option>
                            <option value="pending_review">Pending Review</option>
                            <option value="rejected">Rejected</option>
                            <option value="sold">Sold</option>
                          </select>
                        </td>
                        <td className="p-3.5 text-right">
                          <button
                            onClick={() => onDeleteListing(item.id)}
                            className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                            title="Delete Listing"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB: SUBSCRIPTIONS */}
          {activeTab === 'subscriptions' && (
            <div className="space-y-4">
              <h3 className="text-base font-black text-gray-900">Subscription Plans Management</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {plans.map((plan) => (
                  <div key={plan.id} className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-black text-sm uppercase text-[#002f34]">{plan.name}</span>
                      <Crown className="w-4 h-4 text-amber-500" />
                    </div>
                    <div className="text-2xl font-black text-gray-900">₹{plan.priceMonthly}<span className="text-xs text-gray-400 font-normal">/mo</span></div>
                    <div className="text-xs text-gray-600 space-y-1">
                      <div>• Max Active Ads: <strong>{plan.maxActiveAds}</strong></div>
                      <div>• Max Featured: <strong>{plan.maxFeaturedAds}</strong></div>
                      <div>• Lead Notifications: <strong>{plan.instantNotifications ? 'Yes' : 'No'}</strong></div>
                    </div>
                    <button
                      onClick={() => {
                        setEditingPlanId(plan.id);
                        setPlanForm(plan);
                      }}
                      className="w-full py-2 bg-gray-100 hover:bg-[#002f34] hover:text-white text-gray-800 text-xs font-bold rounded-xl transition-colors cursor-pointer"
                    >
                      Edit Plan
                    </button>
                  </div>
                ))}
              </div>

              {editingPlanId && (
                <div className="bg-white p-5 rounded-2xl border-2 border-[#23e5db] shadow-md space-y-3 max-w-md">
                  <h4 className="font-black text-sm text-[#002f34]">Update Plan: {planForm.name}</h4>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Monthly Price (₹)</label>
                    <input
                      type="number"
                      value={planForm.priceMonthly || ''}
                      onChange={(e) => setPlanForm({ ...planForm, priceMonthly: Number(e.target.value) })}
                      className="w-full border p-2 rounded-xl text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Max Active Ads</label>
                    <input
                      type="number"
                      value={planForm.maxActiveAds || ''}
                      onChange={(e) => setPlanForm({ ...planForm, maxActiveAds: Number(e.target.value) })}
                      className="w-full border p-2 rounded-xl text-xs"
                    />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      onClick={() => setEditingPlanId(null)}
                      className="px-4 py-1.5 bg-gray-100 rounded-xl text-xs font-bold"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleSavePlan(editingPlanId)}
                      className="px-4 py-1.5 bg-[#002f34] text-[#23e5db] rounded-xl text-xs font-bold"
                    >
                      Save
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB: PAYMENT GATEWAYS */}
          {activeTab === 'gateways' && (
            <div className="space-y-4">
              <h3 className="text-base font-black text-gray-900">Payment Gateway Integrations</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {gateways.map((gw) => (
                  <div key={gw.id} className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-sm text-gray-900">{gw.name}</h4>
                      <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                        gw.enabled ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-600'
                      }`}>
                        {gw.enabled ? 'Enabled' : 'Disabled'}
                      </span>
                    </div>
                    <div className="text-xs text-gray-500">
                      Mode: <strong className="text-gray-800 uppercase">{gw.mode}</strong> • Fee: {gw.transactionFeePercent}%
                    </div>
                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={() => onUpdateGateway(gw.id, { enabled: !gw.enabled })}
                        className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-bold cursor-pointer"
                      >
                        {gw.enabled ? 'Disable' : 'Enable'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: MEDIA & PHOTO LIMITS SETTINGS (Requirement 10) */}
          {activeTab === 'media_settings' && (
            <form onSubmit={handleSaveMediaSettings} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs space-y-6 max-w-2xl">
              <div>
                <h3 className="text-base font-black text-gray-900 flex items-center gap-2">
                  <Camera className="w-5 h-5 text-[#002f34]" />
                  <span>Photo Upload Limits & Media Configuration</span>
                </h3>
                <p className="text-xs text-gray-500">
                  Configure the maximum photos permitted per listing by subscription tier, and manage video walkaround options.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Free Tier</label>
                  <input
                    type="number"
                    value={mediaSettings.free}
                    onChange={(e) => setMediaSettings({ ...mediaSettings, free: Number(e.target.value) })}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-xs font-bold text-gray-900"
                  />
                  <span className="text-[11px] text-gray-400">Default: 5 photos</span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Gold Tier</label>
                  <input
                    type="number"
                    value={mediaSettings.gold}
                    onChange={(e) => setMediaSettings({ ...mediaSettings, gold: Number(e.target.value) })}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-xs font-bold text-gray-900"
                  />
                  <span className="text-[11px] text-gray-400">Default: 12 photos</span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Platinum Tier</label>
                  <input
                    type="number"
                    value={mediaSettings.platinum}
                    onChange={(e) => setMediaSettings({ ...mediaSettings, platinum: Number(e.target.value) })}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-xs font-bold text-gray-900"
                  />
                  <span className="text-[11px] text-gray-400">Default: 20 photos</span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Diamond Tier</label>
                  <input
                    type="number"
                    value={mediaSettings.diamond}
                    onChange={(e) => setMediaSettings({ ...mediaSettings, diamond: Number(e.target.value) })}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-xs font-bold text-gray-900"
                  />
                  <span className="text-[11px] text-gray-400">Default: 35 photos</span>
                </div>
              </div>

              <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-teal-800">
                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                  <span>YouTube Walkaround & MP4 Video Support Enabled</span>
                </div>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#002f34] hover:bg-black text-[#23e5db] font-bold text-xs rounded-xl shadow-xs cursor-pointer"
                >
                  Save Photo Limits
                </button>
              </div>
            </form>
          )}

          {/* TAB: BACKUP & DATABASE */}
          {activeTab === 'backup_github' && (
            <div className="space-y-6">
              {/* Real-Time Auto-Sync Health Card */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-2xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                      <Layers className="w-6 h-6 text-emerald-600" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-black text-gray-900">Bidirectional Auto-Sync Engine</h3>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                          LIVE SYNC ACTIVE
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">
                        Changes in Admin (listings, categories, KYC, pricing, settings) immediately update the front-end in real-time, and front-end actions instantly update Admin.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  <div className="p-3 bg-gray-50 rounded-xl border border-gray-200/80">
                    <div className="text-[11px] font-semibold text-gray-500">Live Listings</div>
                    <div className="text-lg font-black text-gray-900 mt-0.5">{listings.length} Ads</div>
                    <div className="text-[10px] text-emerald-600 font-bold mt-0.5">● Auto-synced</div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-xl border border-gray-200/80">
                    <div className="text-[11px] font-semibold text-gray-500">Categories</div>
                    <div className="text-lg font-black text-gray-900 mt-0.5">{categories.length} Total</div>
                    <div className="text-[10px] text-emerald-600 font-bold mt-0.5">● Dynamic ribbon</div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-xl border border-gray-200/80">
                    <div className="text-[11px] font-semibold text-gray-500">Users & KYC</div>
                    <div className="text-lg font-black text-gray-900 mt-0.5">{users.length} Accounts</div>
                    <div className="text-[10px] text-emerald-600 font-bold mt-0.5">● Real-time status</div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-xl border border-gray-200/80">
                    <div className="text-[11px] font-semibold text-gray-500">Transactions</div>
                    <div className="text-lg font-black text-gray-900 mt-0.5">{transactions.length} Records</div>
                    <div className="text-[10px] text-emerald-600 font-bold mt-0.5">● Immediate ledger</div>
                  </div>
                </div>
              </div>

              {/* Database Backup Export Card */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-2xs space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-teal-50 text-[#002f34] flex items-center justify-center">
                    <Database className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-gray-900">Admin Database Backup & JSON Export</h3>
                    <p className="text-xs text-gray-500">
                      Export full system collections: listings, users, KYC records, categories, static pages, plans, payment gateways, and transactions.
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-teal-50/50 rounded-2xl border border-teal-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-bold text-[#002f34]">
                      Collections: 8 • Total System Entities: {listings.length + users.length + plans.length + categories.length + staticPages.length + transactions.length}
                    </div>
                    <div className="text-[11px] text-gray-500 mt-0.5">
                      Restricted to authenticated administrators. Safe for cold-storage backups and migrations.
                    </div>
                  </div>
                  <button
                    onClick={onExportDatabase}
                    className="py-2.5 px-5 bg-[#002f34] hover:bg-[#003d44] text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-2 cursor-pointer shrink-0 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Database JSON</span>
                  </button>
                </div>
              </div>

              {/* GitHub Upload Guide */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-2xs space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gray-900 text-white flex items-center justify-center">
                    <Github className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-gray-900">Upload to GitHub (Full-Stack + Database)</h3>
                    <p className="text-xs text-gray-500">
                      Complete instructions to push repository and run anywhere.
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-gray-900 text-gray-100 rounded-2xl border border-gray-800 font-mono text-[11px] space-y-2">
                  <div className="text-gray-400 font-sans font-bold text-xs">Terminal Git Commands:</div>
                  <div className="text-teal-300"># 1. Initialize Git</div>
                  <div>git init</div>
                  <div className="text-teal-300"># 2. Stage All Source Files</div>
                  <div>git add .</div>
                  <div className="text-teal-300"># 3. Create Commit</div>
                  <div>git commit -m "feat: complete OLX classifieds portal with heavy machinery, seller KYC & payment gateways"</div>
                  <div className="text-teal-300"># 4. Link & Push to your GitHub Repo</div>
                  <div>git remote add origin https://github.com/YOUR_USERNAME/olx-marketplace.git</div>
                  <div>git branch -M main</div>
                  <div>git push -u origin main</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* MODAL 1: EDIT ADMIN PROFILE (Requirement 1) */}
        {isEditProfileOpen && (
          <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <form onSubmit={handleSaveAdminProfile} className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl border border-gray-200 space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <h4 className="text-base font-black text-[#002f34] flex items-center gap-2">
                  <User className="w-4 h-4 text-[#002f34]" />
                  <span>Edit Administrator Profile</span>
                </h4>
                <button
                  type="button"
                  onClick={() => setIsEditProfileOpen(false)}
                  className="p-1 text-gray-400 hover:text-gray-700 rounded-full cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Admin Username / Email</label>
                <input
                  type="text"
                  value="info@techieformation.com"
                  disabled
                  className="w-full bg-gray-100 border border-gray-300 rounded-xl px-3 py-2 text-xs font-mono text-gray-600 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={adminName}
                  onChange={(e) => setAdminName(e.target.value)}
                  required
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-xs text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Official Contact Phone</label>
                <input
                  type="text"
                  value={adminPhone}
                  onChange={(e) => setAdminPhone(e.target.value)}
                  required
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-xs text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Avatar Image URL</label>
                <input
                  type="url"
                  value={adminAvatar}
                  onChange={(e) => setAdminAvatar(e.target.value)}
                  placeholder="https://..."
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-xs text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsEditProfileOpen(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#002f34] hover:bg-black text-[#23e5db] text-xs font-bold rounded-xl cursor-pointer"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        )}

        {/* MODAL 2: CHANGE ADMIN PASSWORD (Requirement 1: "only update this password") */}
        {isChangePasswordOpen && (
          <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <form onSubmit={handleChangeAdminPassword} className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl border border-gray-200 space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <h4 className="text-base font-black text-[#002f34] flex items-center gap-2">
                  <KeyRound className="w-4 h-4 text-[#002f34]" />
                  <span>Change Admin Access Password</span>
                </h4>
                <button
                  type="button"
                  onClick={() => setIsChangePasswordOpen(false)}
                  className="p-1 text-gray-400 hover:text-gray-700 rounded-full cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-gray-500">
                Update the password for administrator username <strong>info@techieformation.com</strong>.
              </p>

              {passwordError && (
                <div className="bg-rose-50 border border-rose-200 text-rose-800 rounded-xl p-3 text-xs flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{passwordError}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Current Password (Default: Admin@567!)
                </label>
                <input
                  type="password"
                  value={currentPasswordInput}
                  onChange={(e) => setCurrentPasswordInput(e.target.value)}
                  required
                  placeholder="Enter current password"
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-xs text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">New Password</label>
                <input
                  type="password"
                  value={newPasswordInput}
                  onChange={(e) => setNewPasswordInput(e.target.value)}
                  required
                  placeholder="Minimum 6 characters"
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-xs text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Confirm New Password</label>
                <input
                  type="password"
                  value={confirmPasswordInput}
                  onChange={(e) => setConfirmPasswordInput(e.target.value)}
                  required
                  placeholder="Re-enter new password"
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-xs text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsChangePasswordOpen(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#002f34] hover:bg-black text-[#23e5db] text-xs font-bold rounded-xl cursor-pointer"
                >
                  Update Admin Password
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
