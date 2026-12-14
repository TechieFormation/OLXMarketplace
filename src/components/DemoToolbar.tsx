import React from 'react';
import {
  Sliders,
  Check,
  AlertTriangle,
  RefreshCw,
  User,
  Shield,
  Smartphone,
  Car,
  Home,
  Gamepad2,
  Armchair,
  Crown,
  ShieldAlert,
  Database,
  Plus,
  Store,
  Wifi
} from 'lucide-react';
import { ListingStatus, UserRole, UserProfile } from '../types';

interface DemoToolbarProps {
  currentListingId: string;
  onSelectListing: (id: string) => void;
  status: ListingStatus;
  onChangeStatus: (status: ListingStatus) => void;
  isLoading: boolean;
  onToggleLoading: () => void;
  currentUser: UserProfile;
  onSwitchRole: (role: UserRole) => void;
  onOpenSubscription: () => void;
  onOpenAdmin: () => void;
  onOpenPostAd: () => void;
  onOpenSellerDashboard: () => void;
  onExportDatabase?: () => void;
}

export const DemoToolbar: React.FC<DemoToolbarProps> = ({
  currentListingId,
  onSelectListing,
  status,
  onChangeStatus,
  isLoading,
  onToggleLoading,
  currentUser,
  onSwitchRole,
  onOpenSubscription,
  onOpenAdmin,
  onOpenPostAd,
  onOpenSellerDashboard,
}) => {
  const listings = [
    { id: 'listing_12345', label: 'iPhone 15 Pro', cat: 'Mobiles', icon: Smartphone },
    { id: 'listing_67890', label: 'Honda City ZX', cat: 'Cars', icon: Car },
    { id: 'listing_33445', label: '3 BHK Flat', cat: 'Properties', icon: Home },
    { id: 'listing_88990', label: 'PS5 Console', cat: 'Electronics', icon: Gamepad2 },
    { id: 'listing_55667', label: 'Dining Table', cat: 'Furniture', icon: Armchair },
  ];

  return (
    <div className="bg-[#001f24] text-white border-b border-teal-900/80 px-3 py-2 text-xs">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Left: Firestore status & Test items */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 text-[10px] font-bold">
            <Wifi className="w-3 h-3 text-emerald-400 animate-pulse" />
            <span>Firestore Database Live</span>
          </div>

          <span className="text-gray-400 font-bold uppercase tracking-wider text-[10px] hidden md:inline ml-1">
            Browse:
          </span>
          {listings.map((l) => {
            const Icon = l.icon;
            const isSel = currentListingId === l.id;
            return (
              <button
                key={l.id}
                onClick={() => onSelectListing(l.id)}
                className={`px-2.5 py-0.5 rounded-md text-[11px] font-semibold flex items-center gap-1 transition-all cursor-pointer ${
                  isSel
                    ? 'bg-[#23e5db] text-[#002f34] font-black shadow-xs'
                    : 'bg-white/10 hover:bg-white/20 text-gray-200'
                }`}
              >
                <Icon className="w-3 h-3" />
                <span>{l.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right: Quick actions for the 3 roles & Portals */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Active Role Indicator */}
          <div className="flex items-center gap-1 bg-black/40 p-0.5 rounded-lg border border-white/10 text-[11px]">
            <span className="px-2 text-gray-400 text-[10px] font-bold uppercase">Role:</span>
            <button
              onClick={() => onSwitchRole('customer')}
              className={`px-2 py-0.5 rounded font-bold cursor-pointer transition-colors ${
                currentUser.role === 'customer'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              Customer
            </button>
            <button
              onClick={() => onSwitchRole('seller')}
              className={`px-2 py-0.5 rounded font-bold cursor-pointer transition-colors flex items-center gap-1 ${
                currentUser.role === 'seller'
                  ? 'bg-amber-400 text-amber-950'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              <span>Seller ({currentUser.subscriptionTier})</span>
            </button>
            <button
              onClick={() => onSwitchRole('admin')}
              className={`px-2 py-0.5 rounded font-bold cursor-pointer transition-colors ${
                currentUser.role === 'admin'
                  ? 'bg-red-600 text-white'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              Admin
            </button>
          </div>

          {/* Post Ad Button */}
          <button
            onClick={onOpenPostAd}
            className="px-2.5 py-1 bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 border border-teal-400/40 rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-3 h-3" />
            <span>Post Ad</span>
          </button>

          {/* Subscriptions Plans Button */}
          <button
            onClick={onOpenSubscription}
            className="px-2.5 py-1 bg-amber-400/20 hover:bg-amber-400/30 text-amber-300 border border-amber-400/40 rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer"
          >
            <Crown className="w-3 h-3 text-amber-300" />
            <span>Subscriptions</span>
          </button>

          {/* Admin Hub button */}
          <button
            onClick={onOpenAdmin}
            className="px-2.5 py-1 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-400/40 rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer"
          >
            <ShieldAlert className="w-3 h-3 text-red-400" />
            <span>Admin Hub</span>
          </button>
        </div>
      </div>
    </div>
  );
};
