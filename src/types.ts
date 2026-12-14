export type ListingStatus = 'active' | 'sold' | 'expired' | 'removed' | 'pending_review';

export type SellerType = 'individual' | 'dealer' | 'business';

export type UserRole = 'customer' | 'seller' | 'admin';

export type SubscriptionTier = 'free' | 'gold' | 'platinum' | 'diamond';

export interface SubscriptionPlan {
  id: string;
  tier: SubscriptionTier;
  name: string;
  price: number;
  currency: string;
  durationDays: number;
  maxActiveAds: number; // e.g. 5 for free, 15 for gold, 40 for platinum, 9999 for diamond
  maxFeaturedAds: number; // e.g. 0 for free, 3 for gold, 10 for platinum, 30 for diamond
  bumpFrequencyDays: number; // Auto-renew / bump up in search
  hasVerifiedBadge: boolean;
  priorityChat: boolean;
  directWhatsAppCalls: boolean;
  dedicatedStorefront: boolean;
  analyticsAccess: boolean;
  zeroCommission: boolean;
  features: string[];
  badgeColor: string;
  recommended?: boolean;
}

export interface PaymentGatewayConfig {
  id: string;
  slug: 'razorpay' | 'stripe' | 'upi' | 'cashfree';
  name: string;
  enabled: boolean;
  isLive: boolean; // false = Sandbox/Test, true = Production/Live
  keyId: string;
  keySecret: string;
  webhookSecret?: string;
  currency: string;
  transactionFeePercent: number;
  upiVpa?: string;
  merchantName?: string;
  description: string;
  iconName: string;
}

export interface PaymentTransaction {
  id: string;
  invoiceNumber: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone?: string;
  userRole: UserRole;
  purpose: 'subscription_upgrade' | 'featured_ad_boost' | 'bump_ad';
  planTier?: SubscriptionTier;
  planName?: string;
  listingId?: string;
  listingTitle?: string;
  amount: number;
  currency: string;
  gateway: string;
  status: 'success' | 'pending' | 'failed' | 'refunded';
  timestamp: string;
  paymentMethod: string; // 'UPI', 'Card', 'NetBanking', 'Wallet'
  transactionReference: string;
}

export interface Seller {
  id: string;
  name: string;
  avatar: string;
  verified: boolean;
  type: SellerType;
  memberSince: string;
  responseTime: string;
  activeListingsCount: number;
  soldListingsCount: number;
  rating: number;
  reviewsCount: number;
  phoneNumber?: string;
  location: string;
  about?: string;
  isFollowed?: boolean;
  subscriptionTier?: SubscriptionTier;
  storeName?: string;
}

export interface ListingLocation {
  area: string;
  city: string;
  state: string;
  pincode?: string;
  latitude: number;
  longitude: number;
}

export interface MediaItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  thumbnailUrl?: string;
  caption?: string;
  isYouTube?: boolean;
  youtubeId?: string;
}

export interface SpecificationItem {
  label: string;
  value: string | number | boolean;
  highlight?: boolean;
}

export interface KYCDocument {
  documentType: 'gst' | 'pan' | 'aadhaar' | 'business_license' | 'msme_reg';
  documentNumber: string;
  documentName?: string;
  documentFileUrl?: string;
  submittedAt: string;
  verifiedAt?: string;
  status: 'not_submitted' | 'pending' | 'approved' | 'rejected';
  rejectionReason?: string;
}

export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description?: string;
  subcategories: string[];
  isMachineCategory?: boolean;
  featured?: boolean;
  active: boolean;
}

export interface StaticPage {
  id: string;
  slug: string;
  title: string;
  content: string;
  metaDescription?: string;
  lastUpdated: string;
  published: boolean;
  icon?: string;
}

export interface SEOSettings {
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  canonicalUrl: string;
  ogImageUrl: string;
  googleAnalyticsId: string;
  googleSearchConsoleTag: string;
  robotsDirective: 'index, follow' | 'noindex, follow' | 'noindex, nofollow';
  structuredDataEnabled: boolean;
}

export interface Listing {
  id: string;
  title: string;
  price: number;
  originalPrice?: number;
  currency: string;
  negotiable: boolean;
  condition: 'Brand New' | 'Like New' | 'Good' | 'Fair';
  quantity?: number;
  category: string;
  subcategory: string;
  description: string;
  media: MediaItem[];
  location: ListingLocation;
  seller: Seller;
  attributes: Record<string, string | number | boolean>;
  specifications: SpecificationItem[];
  status: ListingStatus;
  approvalStatus?: 'approved' | 'pending' | 'rejected';
  postedAt: string;
  views: number;
  favorites: number;
  isFavorite?: boolean;
  featured?: boolean;
  urgent?: boolean;
}

export interface Offer {
  id: string;
  listingId: string;
  buyerName: string;
  buyerId?: string;
  askingPrice: number;
  offerAmount: number;
  message?: string;
  status: 'pending' | 'accepted' | 'rejected' | 'counter';
  counterAmount?: number;
  timestamp: string;
}

export interface ChatMessage {
  id: string;
  sender: 'buyer' | 'seller' | 'system';
  text: string;
  timestamp: string;
  offerSnippet?: {
    amount: number;
    status: string;
  };
}

export interface AnalyticsEvent {
  id: string;
  name: string;
  timestamp: string;
  payload: Record<string, unknown>;
}

export interface UserProfile {
  id: string;
  name: string;
  phone: string;
  email: string;
  avatar: string;
  isLoggedIn: boolean;
  role: UserRole; // customer | seller | admin
  subscriptionTier: SubscriptionTier; // free | gold | platinum | diamond
  subscriptionExpiresAt?: string;
  adsPostedCount?: number;
  featuredAdsUsed?: number;
  phoneVerified?: boolean;
  businessName?: string;
  password?: string;
  address?: string;
  city?: string;
  kyc?: KYCDocument;
  createdAt?: string;
}

export interface SiteSettings {
  siteName: string;
  supportEmail: string;
  supportPhone: string;
  currencySymbol: string;
  currencyCode: string;
  autoApproveListings: boolean;
  taxGstPercent: number;
  enableGuestBrowsing: boolean;
  adminUsername: string; // Default: info@techieformation.com
  adminPassword: string; // Default: Admin@567!
  seo: SEOSettings;
  bannerNotice?: string;
  bannerNoticeEnabled?: boolean;
  maxPhotosPerListing: {
    free: number;
    gold: number;
    platinum: number;
    diamond: number;
  };
}
