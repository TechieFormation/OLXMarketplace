import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
} from 'firebase/firestore';
import { db } from './firebase';
import {
  Listing,
  UserProfile,
  SubscriptionPlan,
  PaymentGatewayConfig,
  PaymentTransaction,
  SiteSettings,
  StaticPage,
  CategoryItem,
  KYCDocument,
} from '../types';
import { mockListings } from '../data/mockListings';
import { DEFAULT_STATIC_PAGES, DEFAULT_CATEGORIES } from '../data/defaultStaticPages';

// Default Subscription Plans
export const DEFAULT_PLANS: SubscriptionPlan[] = [
  {
    id: 'plan_gold',
    tier: 'gold',
    name: 'Gold Plan',
    price: 499,
    currency: 'INR',
    durationDays: 30,
    maxActiveAds: 15,
    maxFeaturedAds: 3,
    bumpFrequencyDays: 10,
    hasVerifiedBadge: true,
    priorityChat: true,
    directWhatsAppCalls: false,
    dedicatedStorefront: false,
    analyticsAccess: true,
    zeroCommission: true,
    badgeColor: 'from-amber-400 to-yellow-600',
    features: [
      'Post up to 15 Active Ads simultaneously',
      '3 Featured Ads with Top Banner Placement',
      'Auto-Bump Every 10 Days',
      'Verified Seller Badge on Profile & Ads',
      'Priority Chat with Fast-Response Badge',
      'Standard In-App Analytics',
    ],
  },
  {
    id: 'plan_platinum',
    tier: 'platinum',
    name: 'Platinum Plan',
    price: 999,
    currency: 'INR',
    durationDays: 30,
    maxActiveAds: 40,
    maxFeaturedAds: 10,
    bumpFrequencyDays: 5,
    hasVerifiedBadge: true,
    priorityChat: true,
    directWhatsAppCalls: true,
    dedicatedStorefront: true,
    analyticsAccess: true,
    zeroCommission: true,
    recommended: true,
    badgeColor: 'from-cyan-400 to-blue-600',
    features: [
      'Post up to 40 Active Ads simultaneously',
      '10 Featured Ads with Highlight Border',
      'Auto-Bump Every 5 Days to top of search',
      'Verified Dealer Badge & Custom Storefront',
      'Direct WhatsApp & One-Click Phone Call to Buyer',
      'Detailed Performance & Buyer Inquiry Analytics',
      'Zero Transaction Commission',
    ],
  },
  {
    id: 'plan_diamond',
    tier: 'diamond',
    name: 'Diamond Plan',
    price: 1999,
    currency: 'INR',
    durationDays: 30,
    maxActiveAds: 999,
    maxFeaturedAds: 30,
    bumpFrequencyDays: 1,
    hasVerifiedBadge: true,
    priorityChat: true,
    directWhatsAppCalls: true,
    dedicatedStorefront: true,
    analyticsAccess: true,
    zeroCommission: true,
    badgeColor: 'from-purple-500 via-pink-500 to-rose-500',
    features: [
      'Unlimited Active Ads (No posting limits)',
      '30 Featured Ads with VIP Homepage Placement',
      'Daily Automatic Ad Bumping (Top 1% Visibility)',
      'VIP Diamond Dealer Badge & Verified Store URL',
      'Direct WhatsApp, Phone, & Instant Callback leads',
      'Dedicated Account Manager & Priority Support',
      'Export Lead Contacts & Full CSV Reporting',
    ],
  },
];

// Default Payment Gateways
export const DEFAULT_GATEWAYS: PaymentGatewayConfig[] = [
  {
    id: 'gw_razorpay',
    slug: 'razorpay',
    name: 'Razorpay',
    enabled: true,
    isLive: false,
    keyId: 'rzp_test_884jLaOp91Kx',
    keySecret: 'sec_test_rzp_9948271aBcdEfg',
    webhookSecret: 'whsec_9948aBcDeFgHiJkLmNoP',
    currency: 'INR',
    transactionFeePercent: 2.0,
    description: 'UPI, Credit/Debit Cards, NetBanking, Wallets (Paytm/PhonePe)',
    iconName: 'razorpay',
  },
  {
    id: 'gw_stripe',
    slug: 'stripe',
    name: 'Stripe',
    enabled: true,
    isLive: false,
    keyId: 'pk_test_51MzAbcDefGhiJklMnoPqrStuv',
    keySecret: 'sk_test_51MzAbcDefGhiJklMnoPqrStuvSecretKey',
    webhookSecret: 'whsec_stripe_test_live_9948',
    currency: 'INR',
    transactionFeePercent: 2.9,
    description: 'International & Domestic Visa, Mastercard, RuPay, Amex',
    iconName: 'stripe',
  },
  {
    id: 'gw_upi',
    slug: 'upi',
    name: 'UPI Instant QR Gateway',
    enabled: true,
    isLive: true,
    keyId: 'olxpay@okhdfcbank',
    keySecret: 'UPI_INTERNAL_TOKEN_KEY',
    upiVpa: 'olxclassifieds@okhdfcbank',
    merchantName: 'OLX Classifieds India Pvt Ltd',
    currency: 'INR',
    transactionFeePercent: 0,
    description: 'Instant zero-fee QR payment via GPay, PhonePe, Paytm, BHIM',
    iconName: 'upi',
  },
  {
    id: 'gw_cashfree',
    slug: 'cashfree',
    name: 'Cashfree Payments',
    enabled: false,
    isLive: false,
    keyId: 'CF_TEST_APP_ID_9921',
    keySecret: 'cf_sec_test_key_994821',
    currency: 'INR',
    transactionFeePercent: 1.8,
    description: 'Cards, NetBanking, PayLater, and Cardless EMI for high ticket items',
    iconName: 'cashfree',
  },
];

// Default Users (Customer, Seller, Admin)
export const DEFAULT_USERS: UserProfile[] = [
  {
    id: 'user_customer_1',
    name: 'Amit Verma',
    email: 'amit.customer@example.com',
    phone: '+91 98765 43210',
    password: 'Customer@123!',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    isLoggedIn: false,
    role: 'customer',
    subscriptionTier: 'free',
    adsPostedCount: 1,
    featuredAdsUsed: 0,
    phoneVerified: true,
    address: 'Flat 402, Green Valley Apartments, Civil Lines',
    city: 'Ludhiana',
    createdAt: '2026-02-10',
  },
  {
    id: 'user_seller_1',
    name: 'Vikram Electronics & Motors',
    email: 'vikram.seller@dealers.com',
    phone: '+91 98140 12345',
    password: 'Seller@123!',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=200&q=80',
    isLoggedIn: true,
    role: 'seller',
    subscriptionTier: 'gold',
    subscriptionExpiresAt: '2026-10-30',
    adsPostedCount: 8,
    featuredAdsUsed: 2,
    phoneVerified: true,
    businessName: 'Vikram Motors & Heavy Equipment Hub',
    address: 'Plot 48, Transport Nagar, GT Road',
    city: 'Ludhiana',
    kyc: {
      documentType: 'gst',
      documentNumber: '03AABCV9948K1Z5',
      documentName: 'GST Registration & Heavy Motor Trade License',
      documentFileUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80',
      submittedAt: '2026-08-15',
      verifiedAt: '2026-08-16',
      status: 'approved',
    },
    createdAt: '2026-01-20',
  },
  {
    id: 'user_admin_1',
    name: 'Techieformation Super Admin',
    email: 'info@techieformation.com',
    phone: '+91 99887 76655',
    password: 'Admin@567!',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    isLoggedIn: false,
    role: 'admin',
    subscriptionTier: 'diamond',
    subscriptionExpiresAt: '2030-12-31',
    adsPostedCount: 15,
    featuredAdsUsed: 8,
    phoneVerified: true,
    businessName: 'Techieformation Corporate Admin Hub',
    address: 'Tower A, Techieformation Headquarters',
    city: 'Noida',
    kyc: {
      documentType: 'business_license',
      documentNumber: 'CIN-U72900UP2026PTC19948',
      documentName: 'Corporate Master License',
      submittedAt: '2026-01-01',
      verifiedAt: '2026-01-01',
      status: 'approved',
    },
    createdAt: '2026-01-01',
  },
];

// Default Site Settings & SEO
export const DEFAULT_SETTINGS: SiteSettings = {
  siteName: 'OLX Classifieds Marketplace',
  supportEmail: 'info@techieformation.com',
  supportPhone: '+91 1800-103-3333',
  currencySymbol: '₹',
  currencyCode: 'INR',
  autoApproveListings: true,
  taxGstPercent: 18,
  enableGuestBrowsing: true,
  adminUsername: 'info@techieformation.com',
  adminPassword: 'Admin@567!',
  bannerNotice: '⚡ Heavy Machinery & Commercial Equipment Verified Seller Portal is now LIVE!',
  bannerNoticeEnabled: true,
  maxPhotosPerListing: {
    free: 5,
    gold: 10,
    platinum: 20,
    diamond: 30,
  },
  seo: {
    metaTitle: 'OLX Classifieds India | Buy & Sell Mobiles, Cars, Heavy Machines & Real Estate',
    metaDescription: 'Find verified local listings on OLX. Browse smartphones, cars, heavy machinery, tractors, electronics, and houses for sale and rent with KYC-verified sellers.',
    metaKeywords: 'olx clone, classifieds india, heavy machinery, jcb for sale, tractors, buy used cars, second hand mobiles, verified sellers',
    canonicalUrl: 'https://olx.in',
    ogImageUrl: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=1200&q=80',
    googleAnalyticsId: 'G-TECHIE2026OLX',
    googleSearchConsoleTag: 'google-site-verification=TECHIE_FORMATION_OLX_SECURE_2026',
    robotsDirective: 'index, follow',
    structuredDataEnabled: true,
  },
};

// Initial Seed Transactions
export const DEFAULT_TRANSACTIONS: PaymentTransaction[] = [
  {
    id: 'tx_1001',
    invoiceNumber: 'INV-2026-0081',
    userId: 'user_seller_1',
    userName: 'Vikram Electronics & Motors',
    userEmail: 'vikram.seller@dealers.com',
    userPhone: '+91 98140 12345',
    userRole: 'seller',
    purpose: 'subscription_upgrade',
    planTier: 'gold',
    planName: 'Gold Plan (30 Days)',
    amount: 588.82, // 499 + 18% GST
    currency: 'INR',
    gateway: 'Razorpay',
    status: 'success',
    timestamp: '2026-09-10 11:24 AM',
    paymentMethod: 'UPI (GPay)',
    transactionReference: 'pay_RP99482103K',
  },
  {
    id: 'tx_1002',
    invoiceNumber: 'INV-2026-0082',
    userId: 'user_seller_1',
    userName: 'Vikram Electronics & Motors',
    userEmail: 'vikram.seller@dealers.com',
    userRole: 'seller',
    purpose: 'featured_ad_boost',
    listingId: 'listing_12345',
    listingTitle: 'iPhone 15 Pro 256GB Natural Titanium',
    amount: 199.0,
    currency: 'INR',
    gateway: 'UPI Instant QR',
    status: 'success',
    timestamp: '2026-09-12 04:15 PM',
    paymentMethod: 'UPI (PhonePe)',
    transactionReference: 'upi_TXN_991823746',
  },
  {
    id: 'tx_1003',
    invoiceNumber: 'INV-2026-0083',
    userId: 'user_seller_1',
    userName: 'Vikram Electronics & Motors',
    userEmail: 'vikram.seller@dealers.com',
    userRole: 'seller',
    purpose: 'featured_ad_boost',
    listingId: 'listing_jcb_machinery',
    listingTitle: 'JCB 3DX Super EcoXcellence Backhoe Loader',
    amount: 499.0,
    currency: 'INR',
    gateway: 'Stripe',
    status: 'success',
    timestamp: '2026-09-14 02:30 PM',
    paymentMethod: 'Card (Visa Commercial)',
    transactionReference: 'ch_3NzK81992487192',
  },
];

class DatabaseService {
  private initialized = false;

  async initDatabase() {
    if (this.initialized) return;
    try {
      // Check if listings exist
      const listingsSnap = await getDocs(collection(db, 'listings'));
      if (listingsSnap.empty) {
        console.log('Seeding initial listings to Firestore...');
        for (const item of mockListings) {
          await setDoc(doc(db, 'listings', item.id), item);
        }
      }

      // Check users
      const usersSnap = await getDocs(collection(db, 'users'));
      if (usersSnap.empty) {
        console.log('Seeding default users to Firestore...');
        for (const u of DEFAULT_USERS) {
          await setDoc(doc(db, 'users', u.id), u);
        }
      }

      // Check subscription plans
      const plansSnap = await getDocs(collection(db, 'subscription_plans'));
      if (plansSnap.empty) {
        console.log('Seeding subscription plans to Firestore...');
        for (const p of DEFAULT_PLANS) {
          await setDoc(doc(db, 'subscription_plans', p.id), p);
        }
      }

      // Check payment gateways
      const gwSnap = await getDocs(collection(db, 'payment_gateways'));
      if (gwSnap.empty) {
        console.log('Seeding payment gateways to Firestore...');
        for (const gw of DEFAULT_GATEWAYS) {
          await setDoc(doc(db, 'payment_gateways', gw.id), gw);
        }
      }

      // Check settings
      const settingsRef = doc(db, 'site_settings', 'main_config');
      const settingsSnap = await getDoc(settingsRef);
      if (!settingsSnap.exists()) {
        await setDoc(settingsRef, DEFAULT_SETTINGS);
      }

      // Check static pages
      const pagesSnap = await getDocs(collection(db, 'static_pages'));
      if (pagesSnap.empty) {
        for (const pg of DEFAULT_STATIC_PAGES) {
          await setDoc(doc(db, 'static_pages', pg.id), pg);
        }
      }

      // Check categories
      const catSnap = await getDocs(collection(db, 'categories'));
      if (catSnap.empty) {
        for (const c of DEFAULT_CATEGORIES) {
          await setDoc(doc(db, 'categories', c.id), c);
        }
      }

      // Check transactions
      const txSnap = await getDocs(collection(db, 'transactions'));
      if (txSnap.empty) {
        for (const tx of DEFAULT_TRANSACTIONS) {
          await setDoc(doc(db, 'transactions', tx.id), tx);
        }
      }

      this.initialized = true;
    } catch (err) {
      console.warn('Firestore initialization notice (operating with memory fallback if offline):', err);
      this.initialized = true;
    }
  }

  // --- Listings ---
  async getListings(): Promise<Listing[]> {
    try {
      const snap = await getDocs(collection(db, 'listings'));
      if (!snap.empty) {
        return snap.docs.map((d) => d.data() as Listing);
      }
    } catch (e) {
      console.warn('Falling back to local listings:', e);
    }
    return mockListings;
  }

  async saveListing(listing: Listing): Promise<void> {
    try {
      await setDoc(doc(db, 'listings', listing.id), listing);
    } catch (e) {
      console.warn('Error saving listing to Firestore:', e);
    }
  }

  async updateListing(id: string, partial: Partial<Listing>): Promise<void> {
    try {
      await updateDoc(doc(db, 'listings', id), partial);
    } catch (e) {
      console.warn('Error updating listing:', e);
    }
  }

  async deleteListing(id: string): Promise<void> {
    try {
      await deleteDoc(doc(db, 'listings', id));
    } catch (e) {
      console.warn('Error deleting listing:', e);
    }
  }

  // --- Users ---
  async getUsers(): Promise<UserProfile[]> {
    try {
      const snap = await getDocs(collection(db, 'users'));
      if (!snap.empty) {
        return snap.docs.map((d) => d.data() as UserProfile);
      }
    } catch (e) {
      console.warn('Error loading users:', e);
    }
    return DEFAULT_USERS;
  }

  async saveUser(user: UserProfile): Promise<void> {
    try {
      await setDoc(doc(db, 'users', user.id), user);
    } catch (e) {
      console.warn('Error saving user:', e);
    }
  }

  async updateUser(id: string, partial: Partial<UserProfile>): Promise<void> {
    try {
      await updateDoc(doc(db, 'users', id), partial);
    } catch (e) {
      console.warn('Error updating user:', e);
    }
  }

  async updateUserKYC(id: string, kyc: KYCDocument): Promise<void> {
    try {
      await updateDoc(doc(db, 'users', id), { kyc });
    } catch (e) {
      console.warn('Error updating user KYC:', e);
    }
  }

  // --- Plans ---
  async getSubscriptionPlans(): Promise<SubscriptionPlan[]> {
    try {
      const snap = await getDocs(collection(db, 'subscription_plans'));
      if (!snap.empty) {
        return snap.docs.map((d) => d.data() as SubscriptionPlan);
      }
    } catch (e) {
      console.warn('Error loading plans:', e);
    }
    return DEFAULT_PLANS;
  }

  async updatePlan(id: string, partial: Partial<SubscriptionPlan>): Promise<void> {
    try {
      await updateDoc(doc(db, 'subscription_plans', id), partial);
    } catch (e) {
      console.warn('Error updating plan:', e);
    }
  }

  // --- Gateways ---
  async getGateways(): Promise<PaymentGatewayConfig[]> {
    try {
      const snap = await getDocs(collection(db, 'payment_gateways'));
      if (!snap.empty) {
        return snap.docs.map((d) => d.data() as PaymentGatewayConfig);
      }
    } catch (e) {
      console.warn('Error loading gateways:', e);
    }
    return DEFAULT_GATEWAYS;
  }

  async updateGateway(id: string, partial: Partial<PaymentGatewayConfig>): Promise<void> {
    try {
      await updateDoc(doc(db, 'payment_gateways', id), partial);
    } catch (e) {
      console.warn('Error updating gateway:', e);
    }
  }

  // --- Transactions ---
  async getTransactions(): Promise<PaymentTransaction[]> {
    try {
      const snap = await getDocs(collection(db, 'transactions'));
      if (!snap.empty) {
        return snap.docs.map((d) => d.data() as PaymentTransaction);
      }
    } catch (e) {
      console.warn('Error loading transactions:', e);
    }
    return DEFAULT_TRANSACTIONS;
  }

  async recordTransaction(tx: PaymentTransaction): Promise<void> {
    try {
      await setDoc(doc(db, 'transactions', tx.id), tx);
    } catch (e) {
      console.warn('Error saving transaction:', e);
    }
  }

  async updateTransactionStatus(id: string, status: 'success' | 'pending' | 'failed' | 'refunded'): Promise<void> {
    try {
      await updateDoc(doc(db, 'transactions', id), { status });
    } catch (e) {
      console.warn('Error updating transaction status:', e);
    }
  }

  // --- Site Settings ---
  async getSettings(): Promise<SiteSettings> {
    try {
      const snap = await getDoc(doc(db, 'site_settings', 'main_config'));
      if (snap.exists()) {
        const data = snap.data() as SiteSettings;
        return {
          ...DEFAULT_SETTINGS,
          ...data,
          seo: {
            ...DEFAULT_SETTINGS.seo,
            ...(data.seo || {}),
          },
        };
      }
    } catch (e) {
      console.warn('Error loading settings:', e);
    }
    return DEFAULT_SETTINGS;
  }

  async saveSettings(settings: SiteSettings): Promise<void> {
    try {
      await setDoc(doc(db, 'site_settings', 'main_config'), settings);
    } catch (e) {
      console.warn('Error saving settings:', e);
    }
  }

  // --- Static Pages ---
  async getStaticPages(): Promise<StaticPage[]> {
    try {
      const snap = await getDocs(collection(db, 'static_pages'));
      if (!snap.empty) {
        return snap.docs.map((d) => d.data() as StaticPage);
      }
    } catch (e) {
      console.warn('Error loading static pages:', e);
    }
    return DEFAULT_STATIC_PAGES;
  }

  async saveStaticPage(page: StaticPage): Promise<void> {
    try {
      await setDoc(doc(db, 'static_pages', page.id), page);
    } catch (e) {
      console.warn('Error saving static page:', e);
    }
  }

  async updateStaticPage(id: string, partial: Partial<StaticPage>): Promise<void> {
    try {
      await updateDoc(doc(db, 'static_pages', id), partial);
    } catch (e) {
      console.warn('Error updating static page:', e);
    }
  }

  // --- Categories ---
  async getCategories(): Promise<CategoryItem[]> {
    try {
      const snap = await getDocs(collection(db, 'categories'));
      if (!snap.empty) {
        return snap.docs.map((d) => d.data() as CategoryItem);
      }
    } catch (e) {
      console.warn('Error loading categories:', e);
    }
    return DEFAULT_CATEGORIES;
  }

  async saveCategory(cat: CategoryItem): Promise<void> {
    try {
      await setDoc(doc(db, 'categories', cat.id), cat);
    } catch (e) {
      console.warn('Error saving category:', e);
    }
  }

  async updateCategory(id: string, partial: Partial<CategoryItem>): Promise<void> {
    try {
      await updateDoc(doc(db, 'categories', id), partial);
    } catch (e) {
      console.warn('Error updating category:', e);
    }
  }

  async deleteCategory(id: string): Promise<void> {
    try {
      await deleteDoc(doc(db, 'categories', id));
    } catch (e) {
      console.warn('Error deleting category:', e);
    }
  }

  // --- Full Database Export for Backup / Download ---
  async exportFullDatabaseJSON() {
    const [listings, users, plans, gateways, transactions, settings, staticPages, categories] = await Promise.all([
      this.getListings(),
      this.getUsers(),
      this.getSubscriptionPlans(),
      this.getGateways(),
      this.getTransactions(),
      this.getSettings(),
      this.getStaticPages(),
      this.getCategories(),
    ]);

    return {
      appName: 'OLX Classifieds Marketplace & Machinery Hub',
      version: '2.5.0',
      exportedAt: new Date().toISOString(),
      adminUsername: settings.adminUsername,
      collections: {
        listings,
        users,
        subscription_plans: plans,
        payment_gateways: gateways,
        transactions,
        site_settings: settings,
        static_pages: staticPages,
        categories,
      },
    };
  }

  // --- Real-time Auto-Sync Subscriptions (Firestore onSnapshot + Local fallback) ---
  subscribeToListings(callback: (listings: Listing[]) => void): () => void {
    try {
      const unsub = onSnapshot(collection(db, 'listings'), (snap) => {
        if (!snap.empty) {
          const list = snap.docs.map((d) => d.data() as Listing);
          callback(list);
        }
      }, (err) => {
        console.warn('Real-time listings snapshot notice:', err);
      });
      return unsub;
    } catch {
      return () => {};
    }
  }

  subscribeToCategories(callback: (categories: CategoryItem[]) => void): () => void {
    try {
      const unsub = onSnapshot(collection(db, 'categories'), (snap) => {
        if (!snap.empty) {
          const cats = snap.docs.map((d) => d.data() as CategoryItem);
          callback(cats);
        }
      }, (err) => {
        console.warn('Real-time categories snapshot notice:', err);
      });
      return unsub;
    } catch {
      return () => {};
    }
  }

  subscribeToUsers(callback: (users: UserProfile[]) => void): () => void {
    try {
      const unsub = onSnapshot(collection(db, 'users'), (snap) => {
        if (!snap.empty) {
          const uList = snap.docs.map((d) => d.data() as UserProfile);
          callback(uList);
        }
      }, (err) => {
        console.warn('Real-time users snapshot notice:', err);
      });
      return unsub;
    } catch {
      return () => {};
    }
  }

  subscribeToSettings(callback: (settings: SiteSettings) => void): () => void {
    try {
      const unsub = onSnapshot(doc(db, 'site_settings', 'main_config'), (snap) => {
        if (snap.exists()) {
          callback(snap.data() as SiteSettings);
        }
      }, (err) => {
        console.warn('Real-time settings snapshot notice:', err);
      });
      return unsub;
    } catch {
      return () => {};
    }
  }

  subscribeToTransactions(callback: (txs: PaymentTransaction[]) => void): () => void {
    try {
      const unsub = onSnapshot(collection(db, 'transactions'), (snap) => {
        if (!snap.empty) {
          const list = snap.docs.map((d) => d.data() as PaymentTransaction);
          callback(list);
        }
      }, (err) => {
        console.warn('Real-time transactions snapshot notice:', err);
      });
      return unsub;
    } catch {
      return () => {};
    }
  }

  subscribeToPlans(callback: (plans: SubscriptionPlan[]) => void): () => void {
    try {
      const unsub = onSnapshot(collection(db, 'subscription_plans'), (snap) => {
        if (!snap.empty) {
          const list = snap.docs.map((d) => d.data() as SubscriptionPlan);
          callback(list);
        }
      }, (err) => {
        console.warn('Real-time plans snapshot notice:', err);
      });
      return unsub;
    } catch {
      return () => {};
    }
  }

  subscribeToGateways(callback: (gateways: PaymentGatewayConfig[]) => void): () => void {
    try {
      const unsub = onSnapshot(collection(db, 'payment_gateways'), (snap) => {
        if (!snap.empty) {
          const list = snap.docs.map((d) => d.data() as PaymentGatewayConfig);
          callback(list);
        }
      }, (err) => {
        console.warn('Real-time gateways snapshot notice:', err);
      });
      return unsub;
    } catch {
      return () => {};
    }
  }

  subscribeToStaticPages(callback: (pages: StaticPage[]) => void): () => void {
    try {
      const unsub = onSnapshot(collection(db, 'static_pages'), (snap) => {
        if (!snap.empty) {
          const list = snap.docs.map((d) => d.data() as StaticPage);
          callback(list);
        }
      }, (err) => {
        console.warn('Real-time static pages snapshot notice:', err);
      });
      return unsub;
    } catch {
      return () => {};
    }
  }
}

export const dbService = new DatabaseService();
