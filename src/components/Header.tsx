import React, { useState } from 'react';
import {
  Search,
  MapPin,
  Heart,
  Share2,
  ChevronDown,
  User,
  Plus,
  ArrowLeft,
  MoreVertical,
  LogOut,
  Bell,
  MessageSquare,
  Crown,
  ShieldAlert,
  Store,
  Sparkles,
  Layers,
  Car,
  Bike,
  Smartphone,
  Home,
  Tv,
  Armchair,
  Truck,
  Wrench,
  ChevronRight,
  X
} from 'lucide-react';
import { UserProfile, UserRole, CategoryItem } from '../types';
import { DEFAULT_CATEGORIES } from '../data/defaultStaticPages';

interface HeaderProps {
  user?: UserProfile;
  currentUser?: UserProfile;
  categories?: CategoryItem[];
  selectedCategory?: string;
  onSelectCategory?: (category: string, subcategory?: string) => void;
  onOpenLogin: () => void;
  onLogout: () => void;
  onShare: () => void;
  onFavoriteToggle: () => void;
  isFavorite: boolean;
  favoritesCount: number;
  onBack?: () => void;
  onOpenChatDrawer: () => void;
  onOpenSubscription: () => void;
  onOpenAdmin: () => void;
  onOpenPostAd: () => void;
  onOpenSellerDashboard: () => void;
  onOpenCustomerProfile?: () => void;
  onSwitchRole: (role: UserRole) => void;
  onSearchChange?: (text: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  user: userProp,
  currentUser: currentUserProp,
  categories: categoriesProp,
  selectedCategory,
  onSelectCategory,
  onOpenLogin,
  onLogout,
  onShare,
  onFavoriteToggle,
  isFavorite,
  favoritesCount,
  onBack,
  onOpenChatDrawer,
  onOpenSubscription,
  onOpenAdmin,
  onOpenPostAd,
  onOpenSellerDashboard,
  onOpenCustomerProfile,
  onSwitchRole,
  onSearchChange,
}) => {
  const user = userProp || currentUserProp;
  const userRole = user?.role || 'customer';
  const userTier = user?.subscriptionTier || 'free';
  const userName = user?.name || 'User';
  const userFirstName = (user?.name || 'User').split(' ')[0];
  const userAvatar = user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80';
  const userEmail = user?.email || '';
  const isLoggedIn = Boolean(user?.isLoggedIn);

  const [selectedLocation, setSelectedLocation] = useState('Ludhiana, Punjab');
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchText, setSearchText] = useState('iPhone 15 Pro');
  const [isAllCategoriesOpen, setIsAllCategoriesOpen] = useState(false);
  const [categorySearchFilter, setCategorySearchFilter] = useState('');

  const locations = [
    'Ludhiana, Punjab',
    'Chandigarh, Punjab',
    'New Delhi, Delhi',
    'Mumbai, Maharashtra',
    'Bengaluru, Karnataka',
    'Hyderabad, Telangana',
  ];

  const allCategoryItems: CategoryItem[] =
    categoriesProp && categoriesProp.length > 0 ? categoriesProp : DEFAULT_CATEGORIES;

  const ribbonCategories = Array.from(
    new Set([
      'Cars',
      'Motorcycles',
      'Mobile Phones',
      'For Sale: Houses & Apartments',
      'Scooters',
      'Commercial Vehicles',
      'For Rent: Houses & Apartments',
      'Heavy Machinery',
      'Electronics',
      'Furniture',
      ...allCategoryItems.map((c) => c.name),
    ])
  );

  const filteredCategories = allCategoryItems.filter((c) => {
    if (!categorySearchFilter.trim()) return true;
    const q = categorySearchFilter.toLowerCase();
    return (
      c.name.toLowerCase().includes(q) ||
      c.subcategories.some((sub) => sub.toLowerCase().includes(q))
    );
  });

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'car':
        return <Car className="w-4 h-4 text-emerald-600 shrink-0" />;
      case 'bike':
        return <Bike className="w-4 h-4 text-blue-600 shrink-0" />;
      case 'smartphone':
        return <Smartphone className="w-4 h-4 text-indigo-600 shrink-0" />;
      case 'building':
        return <Home className="w-4 h-4 text-amber-600 shrink-0" />;
      case 'cogs':
        return <Wrench className="w-4 h-4 text-orange-600 shrink-0" />;
      case 'tv':
        return <Tv className="w-4 h-4 text-purple-600 shrink-0" />;
      case 'sofa':
        return <Armchair className="w-4 h-4 text-rose-600 shrink-0" />;
      default:
        return <Layers className="w-4 h-4 text-teal-600 shrink-0" />;
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-xs">
      {/* Mobile Top App Bar */}
      <div className="md:hidden flex items-center justify-between px-3.5 py-3 bg-white">
        <div className="flex items-center gap-2.5">
          <button
            id="btn-mobile-back"
            onClick={onBack}
            className="p-1.5 -ml-1 text-gray-700 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
            aria-label="Back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-1.5">
            <span className="font-black text-xl tracking-tight text-[#002f34]">OLX</span>
            <span
              className={`text-[10px] px-1.5 py-0.5 rounded font-black uppercase ${
                userRole === 'admin'
                  ? 'bg-red-500 text-white'
                  : userTier !== 'free'
                  ? 'bg-amber-400 text-amber-950'
                  : 'bg-[#23e5db] text-[#002f34]'
              }`}
            >
              {userRole === 'admin' ? 'ADMIN' : userTier.toUpperCase()}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {/* Admin shortcut on mobile */}
          {userRole === 'admin' && (
            <button
              onClick={onOpenAdmin}
              className="p-1.5 bg-red-100 text-red-700 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <ShieldAlert className="w-4 h-4" />
              <span>Admin</span>
            </button>
          )}

          <button
            id="btn-mobile-share"
            onClick={onShare}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
            aria-label="Share listing"
          >
            <Share2 className="w-5 h-5" />
          </button>

          <button
            id="btn-mobile-heart"
            onClick={onFavoriteToggle}
            className={`p-2 rounded-full transition-colors cursor-pointer ${
              isFavorite ? 'text-red-500 bg-red-50' : 'text-gray-600 hover:bg-gray-100'
            }`}
            aria-label="Favorite listing"
          >
            <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
          </button>

          <div className="relative">
            <button
              id="btn-mobile-more"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
              aria-label="More options"
            >
              <MoreVertical className="w-5 h-5" />
            </button>
            {mobileMenuOpen && (
              <div className="absolute right-0 mt-2 w-52 bg-white border border-gray-200 rounded-xl shadow-xl py-2 z-50 text-xs">
                <button
                  onClick={() => {
                    onOpenPostAd();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-teal-50 text-[#002f34] font-bold flex items-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4 text-teal-600" /> Post New Ad
                </button>
                <button
                  onClick={() => {
                    onOpenSubscription();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center gap-2 text-gray-700 cursor-pointer"
                >
                  <Crown className="w-4 h-4 text-amber-500" /> Upgrade Plans
                </button>
                <button
                  onClick={() => {
                    onOpenSellerDashboard();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center gap-2 text-gray-700 cursor-pointer"
                >
                  <Store className="w-4 h-4 text-teal-600" /> Seller Dashboard
                </button>
                <button
                  onClick={() => {
                    onOpenChatDrawer();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center gap-2 text-gray-700 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" /> Chats
                </button>
                <div className="border-t border-gray-100 my-1.5" />
                <div className="px-4 py-1 text-[10px] font-bold uppercase text-gray-400">
                  Switch Role
                </div>
                <div className="grid grid-cols-3 gap-1 px-3 py-1">
                  <button
                    onClick={() => {
                      onSwitchRole('customer');
                      setMobileMenuOpen(false);
                    }}
                    className="py-1 bg-gray-100 rounded text-center text-[10px] font-bold text-gray-700"
                  >
                    Customer
                  </button>
                  <button
                    onClick={() => {
                      onSwitchRole('seller');
                      setMobileMenuOpen(false);
                    }}
                    className="py-1 bg-amber-50 rounded text-center text-[10px] font-bold text-amber-800"
                  >
                    Seller
                  </button>
                  <button
                    onClick={() => {
                      onSwitchRole('admin');
                      setMobileMenuOpen(false);
                    }}
                    className="py-1 bg-red-50 rounded text-center text-[10px] font-bold text-red-800"
                  >
                    Admin
                  </button>
                </div>
                <div className="border-t border-gray-100 my-1.5" />
                <button
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-red-50 text-red-600 flex items-center gap-2 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Category Ribbon */}
      <div className="md:hidden bg-gray-50 border-b border-gray-200 px-3 py-2 overflow-x-auto whitespace-nowrap scrollbar-none flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setIsAllCategoriesOpen((prev) => !prev)}
          className="px-2.5 py-1 bg-[#002f34] text-white text-[11px] font-bold rounded-full flex items-center gap-1 shrink-0 cursor-pointer shadow-xs"
        >
          <span>ALL</span>
          <ChevronDown className={`w-3 h-3 transition-transform ${isAllCategoriesOpen ? 'rotate-180' : ''}`} />
        </button>
        {ribbonCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => onSelectCategory?.(cat)}
            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all shrink-0 cursor-pointer ${
              selectedCategory === cat
                ? 'bg-[#002f34] text-white font-bold'
                : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Desktop Main Header */}
      <div className="hidden md:block bg-[#f7f8f9] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 gap-4">
            {/* Logo & Role Badge */}
            <div className="flex items-center gap-5">
              <a href="#" className="flex items-center gap-1.5 select-none">
                <span className="text-3xl font-black tracking-tight text-[#002f34]">OLX</span>
              </a>

              {/* Quick Persona Role Pills */}
              <div className="flex items-center gap-1 bg-gray-200/80 p-1 rounded-lg text-xs font-bold">
                <button
                  onClick={() => onSwitchRole('customer')}
                  className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                    userRole === 'customer'
                      ? 'bg-white text-[#002f34] shadow-xs'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                  title="Switch to Customer Mode"
                >
                  Customer
                </button>
                <button
                  onClick={() => onSwitchRole('seller')}
                  className={`px-2.5 py-1 rounded-md transition-all cursor-pointer flex items-center gap-1 ${
                    userRole === 'seller'
                      ? 'bg-amber-400 text-amber-950 shadow-xs'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                  title="Switch to Seller Mode"
                >
                  <Store className="w-3 h-3" />
                  <span>Seller</span>
                </button>
                <button
                  onClick={() => onSwitchRole('admin')}
                  className={`px-2.5 py-1 rounded-md transition-all cursor-pointer flex items-center gap-1 ${
                    userRole === 'admin'
                      ? 'bg-red-500 text-white shadow-xs'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                  title="Switch to Administrator Mode"
                >
                  <ShieldAlert className="w-3 h-3" />
                  <span>Admin</span>
                </button>
              </div>

              {/* Location Selector */}
              <div className="relative">
                <button
                  id="btn-location-picker"
                  onClick={() => setIsLocationOpen(!isLocationOpen)}
                  className="flex items-center gap-2 px-3 py-2 bg-white border-2 border-[#002f34] rounded-sm text-xs font-semibold text-[#002f34] w-52 justify-between hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 truncate">
                    <MapPin className="w-3.5 h-3.5 text-[#002f34] shrink-0" />
                    <span className="truncate">{selectedLocation}</span>
                  </div>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isLocationOpen ? 'rotate-180' : ''}`} />
                </button>

                {isLocationOpen && (
                  <div className="absolute top-full left-0 mt-1 w-56 bg-white border border-gray-200 rounded shadow-xl py-1 z-50">
                    <div className="px-3 py-2 text-[10px] font-bold text-gray-500 uppercase tracking-wider border-b border-gray-100">
                      Popular Locations
                    </div>
                    {locations.map((loc) => (
                      <button
                        key={loc}
                        onClick={() => {
                          setSelectedLocation(loc);
                          setIsLocationOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-teal-50 flex items-center gap-2 cursor-pointer"
                      >
                        <MapPin className="w-3 h-3 text-gray-400" />
                        {loc}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Global Search Bar */}
            <div className="flex-1 max-w-xl">
              <div className="relative flex items-center">
                <input
                  type="text"
                  placeholder="Find Cars, Mobile Phones, Electronics, Furniture and more..."
                  value={searchText}
                  onChange={(e) => {
                    setSearchText(e.target.value);
                    onSearchChange?.(e.target.value);
                  }}
                  className="w-full pl-4 pr-12 py-2 bg-white border-2 border-[#002f34] rounded-sm text-xs text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#002f34]"
                />
                <button
                  className="absolute right-0 top-0 bottom-0 px-3.5 bg-[#002f34] text-white flex items-center justify-center hover:bg-[#003d44] transition-colors cursor-pointer"
                  aria-label="Search"
                >
                  <Search className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Nav Options */}
            <div className="flex items-center gap-3">
              {/* Admin Portal Button */}
              {userRole === 'admin' && (
                <button
                  onClick={onOpenAdmin}
                  className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-black flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors"
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>Admin Hub</span>
                </button>
              )}

              {/* Subscriptions / Plans CTA */}
              <button
                onClick={onOpenSubscription}
                className="px-3 py-1.5 bg-linear-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-amber-950 rounded-lg text-xs font-black flex items-center gap-1.5 shadow-xs cursor-pointer transition-all"
                title="Gold, Platinum & Diamond Plans"
              >
                <Crown className="w-3.5 h-3.5 text-amber-950" />
                <span>Plans</span>
              </button>

              {/* Seller Dashboard button */}
              {(userRole === 'seller' || userRole === 'admin') && (
                <button
                  onClick={onOpenSellerDashboard}
                  className="px-3 py-1.5 bg-teal-50 border border-teal-300 hover:bg-teal-100 text-[#002f34] rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Store className="w-3.5 h-3.5 text-teal-600" />
                  <span>My Inventory</span>
                </button>
              )}

              {/* Chat icon */}
              <button
                id="btn-desktop-chat"
                onClick={onOpenChatDrawer}
                className="relative p-2 text-[#002f34] hover:bg-gray-200/60 rounded-full transition-colors cursor-pointer"
                title="Chats"
              >
                <MessageSquare className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-teal-500 rounded-full ring-2 ring-white"></span>
              </button>

              {/* Favorites shortcut */}
              <button
                onClick={onFavoriteToggle}
                className="relative p-2 text-[#002f34] hover:bg-gray-200/60 rounded-full transition-colors cursor-pointer"
                title="Saved Listings"
              >
                <Heart className={`w-5 h-5 ${isFavorite ? 'text-red-500 fill-current' : ''}`} />
                {favoritesCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                    {favoritesCount}
                  </span>
                )}
              </button>

              {/* User Menu / Login */}
              {isLoggedIn ? (
                <div className="relative">
                  <button
                    id="btn-user-profile-menu"
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center gap-2 py-1 px-2 rounded-lg hover:bg-gray-200/60 transition-colors cursor-pointer"
                  >
                    <img
                      src={userAvatar}
                      alt={userName}
                      className="w-8 h-8 rounded-full object-cover border border-gray-300"
                    />
                    <div className="text-left">
                      <div className="text-xs font-bold text-[#002f34] leading-tight">
                        {userFirstName}
                      </div>
                      <div className="text-[10px] text-teal-700 font-semibold uppercase">
                        {userTier}
                      </div>
                    </div>
                    <ChevronDown className="w-3 h-3 text-gray-500" />
                  </button>

                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-xl shadow-xl py-2 z-50 text-xs">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <p className="text-[10px] text-gray-400 font-bold uppercase">Active Profile</p>
                        <p className="text-sm font-black text-[#002f34]">{userName}</p>
                        <p className="text-[11px] text-gray-500">{userEmail}</p>
                        <div className="mt-1.5 inline-block bg-teal-50 text-teal-800 text-[10px] font-black uppercase px-2 py-0.5 rounded border border-teal-200">
                          {userRole} • {userTier} tier
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          onOpenCustomerProfile?.();
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 flex items-center gap-2 cursor-pointer"
                      >
                        <User className="w-4 h-4 text-teal-600" /> My Profile & Invoices
                      </button>

                      <button
                        onClick={() => {
                          onOpenSellerDashboard();
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 flex items-center gap-2 cursor-pointer"
                      >
                        <Layers className="w-4 h-4 text-teal-600" /> My Ads & Leads
                      </button>

                      <button
                        onClick={() => {
                          onOpenSubscription();
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 flex items-center gap-2 cursor-pointer"
                      >
                        <Crown className="w-4 h-4 text-amber-500" /> Upgrade Subscription
                      </button>

                      {userRole === 'admin' && (
                        <button
                          onClick={() => {
                            onOpenAdmin();
                            setIsUserMenuOpen(false);
                          }}
                          className="w-full text-left px-4 py-2 text-red-700 bg-red-50/60 hover:bg-red-50 font-bold flex items-center gap-2 cursor-pointer"
                        >
                          <ShieldAlert className="w-4 h-4" /> Open Admin Portal
                        </button>
                      )}

                      <div className="border-t border-gray-100 my-1"></div>
                      <button
                        onClick={() => {
                          onLogout();
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 flex items-center gap-2 cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" /> Switch / Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  id="btn-header-login"
                  onClick={onOpenLogin}
                  className="text-xs font-bold text-[#002f34] underline hover:no-underline px-2 py-1 cursor-pointer"
                >
                  Login
                </button>
              )}

              {/* Iconic OLX Sell Button */}
              <button
                id="btn-sell-ad"
                onClick={onOpenPostAd}
                className="relative inline-flex items-center justify-center p-0.5 overflow-hidden rounded-full font-bold shadow hover:scale-105 active:scale-95 transition-transform bg-gradient-to-r from-[#23e5db] via-[#ffce32] to-[#002f34] cursor-pointer"
              >
                <span className="flex items-center gap-1.5 px-4 py-1.5 bg-white text-[#002f34] rounded-full text-xs uppercase tracking-wider font-black">
                  <Plus className="w-4 h-4 text-[#002f34] stroke-[3]" />
                  SELL
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-categories Ribbon & All Categories Dropdown */}
      <div className="block bg-white border-b border-gray-200 relative">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 sm:gap-4 py-2 sm:py-2.5 text-xs font-semibold text-gray-800 overflow-x-auto whitespace-nowrap scrollbar-none">
            {/* All Categories Trigger */}
            <div className="relative shrink-0">
              <button
                type="button"
                id="btn-all-categories-dropdown"
                onClick={() => setIsAllCategoriesOpen((prev) => !prev)}
                className={`flex items-center gap-1.5 uppercase font-black text-[11px] sm:text-xs px-2.5 sm:px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  isAllCategoriesOpen
                    ? 'bg-[#002f34] text-white shadow-xs'
                    : 'text-[#002f34] hover:bg-gray-100'
                }`}
              >
                <span>ALL CATEGORIES</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    isAllCategoriesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            {/* Ribbon Items - All Clickable */}
            <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none py-0.5">
              {ribbonCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setIsAllCategoriesOpen(false);
                    onSelectCategory?.(cat);
                  }}
                  className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-[#002f34] text-white shadow-xs'
                      : 'text-gray-700 hover:text-[#002f34] hover:bg-gray-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mega All Categories Dropdown Menu */}
        {isAllCategoriesOpen && (
          <>
            <div
              className="fixed inset-0 z-40 bg-black/20"
              onClick={() => setIsAllCategoriesOpen(false)}
            />

            <div className="absolute left-2 right-2 sm:left-4 md:left-6 md:right-auto md:w-[860px] top-full mt-1 bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 p-4 sm:p-6 animate-in fade-in slide-in-from-top-2 duration-150">
              {/* Header & Quick Filter Search */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <h3 className="font-black text-sm text-[#002f34] uppercase tracking-wide">
                    All Categories & Subcategories
                  </h3>
                  <span className="text-[11px] font-semibold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                    {allCategoryItems.length} categories
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="relative w-full sm:w-64">
                    <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      value={categorySearchFilter}
                      onChange={(e) => setCategorySearchFilter(e.target.value)}
                      placeholder="Filter category or items..."
                      className="w-full pl-8 pr-7 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#002f34] focus:bg-white transition-all"
                    />
                    {categorySearchFilter && (
                      <button
                        onClick={() => setCategorySearchFilter('')}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  <button
                    onClick={() => setIsAllCategoriesOpen(false)}
                    className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                    aria-label="Close categories menu"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Categories and Subcategories Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 pt-4 max-h-[60vh] overflow-y-auto pr-2">
                {filteredCategories.map((cat) => (
                  <div key={cat.id} className="space-y-2 group">
                    <button
                      type="button"
                      onClick={() => {
                        setIsAllCategoriesOpen(false);
                        onSelectCategory?.(cat.name);
                      }}
                      className="w-full text-left font-bold text-xs text-[#002f34] hover:text-teal-700 flex items-center justify-between cursor-pointer pb-1.5 border-b border-gray-100 transition-colors"
                    >
                      <span className="flex items-center gap-2">
                        {getCategoryIcon(cat.icon)}
                        <span className="font-extrabold">{cat.name}</span>
                      </span>
                      <ChevronRight className="w-3.5 h-3.5 text-gray-400 group-hover:translate-x-0.5 group-hover:text-teal-700 transition-all" />
                    </button>

                    <ul className="space-y-1 pl-6">
                      {cat.subcategories.map((sub) => (
                        <li key={sub}>
                          <button
                            type="button"
                            onClick={() => {
                              setIsAllCategoriesOpen(false);
                              onSelectCategory?.(cat.name, sub);
                            }}
                            className="w-full text-left text-[11px] text-gray-600 hover:text-[#002f34] hover:font-bold hover:translate-x-0.5 transition-all cursor-pointer py-0.5 block truncate"
                            title={`Browse ${sub}`}
                          >
                            • {sub}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  );
};
