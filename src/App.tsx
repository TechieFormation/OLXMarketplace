import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { mockListings, mockSimilarListings } from './data/mockListings';
import {
  Listing,
  ListingStatus,
  UserProfile,
  UserRole,
  SubscriptionPlan,
  PaymentGatewayConfig,
  PaymentTransaction,
  SiteSettings,
  Offer,
  ChatMessage,
  AnalyticsEvent,
  StaticPage,
  CategoryItem,
} from './types';
import { dbService, DEFAULT_PLANS, DEFAULT_GATEWAYS, DEFAULT_USERS, DEFAULT_SETTINGS } from './lib/dbService';
import { DEFAULT_STATIC_PAGES, DEFAULT_CATEGORIES } from './data/defaultStaticPages';
import { Header } from './components/Header';
import { MediaGallery } from './components/MediaGallery';
import { ProductSummary } from './components/ProductSummary';
import { ProductDescription } from './components/ProductDescription';
import { Specifications } from './components/Specifications';
import { LocationMap } from './components/LocationMap';
import { SellerCard } from './components/SellerCard';
import { SafetySection } from './components/SafetySection';
import { SimilarListings } from './components/SimilarListings';
import { MoreFromSeller } from './components/MoreFromSeller';
import { MobileStickyBar } from './components/MobileStickyBar';
import { ChatModal } from './components/ChatModal';
import { OfferModal } from './components/OfferModal';
import { ShareModal } from './components/ShareModal';
import { ReportModal } from './components/ReportModal';
import { AuthModal } from './components/AuthModal';
import { SellerProfileModal } from './components/SellerProfileModal';
import { ListingSkeleton } from './components/ListingSkeleton';
import { ListingError } from './components/ListingError';
import { AnalyticsDrawer } from './components/AnalyticsDrawer';
import { DemoToolbar } from './components/DemoToolbar';
import { SubscriptionModal } from './components/SubscriptionModal';
import { PaymentCheckoutModal } from './components/PaymentCheckoutModal';
import { AdminPortal } from './components/AdminPortal';
import { AdminLoginModal } from './components/AdminLoginModal';
import { PostAdModal } from './components/PostAdModal';
import { SellerDashboardModal } from './components/SellerDashboardModal';
import { CustomerProfileModal } from './components/CustomerProfileModal';
import { StaticPageModal } from './components/StaticPageModal';
import { Footer } from './components/Footer';

export default function App() {
  // Database States
  const [allListings, setAllListings] = useState<Listing[]>(mockListings);
  const [allUsers, setAllUsers] = useState<UserProfile[]>(DEFAULT_USERS);
  const [subscriptionPlans, setSubscriptionPlans] = useState<SubscriptionPlan[]>(DEFAULT_PLANS);
  const [paymentGateways, setPaymentGateways] = useState<PaymentGatewayConfig[]>(DEFAULT_GATEWAYS);
  const [transactions, setTransactions] = useState<PaymentTransaction[]>([]);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [categories, setCategories] = useState<CategoryItem[]>(DEFAULT_CATEGORIES);
  const [staticPages, setStaticPages] = useState<StaticPage[]>(DEFAULT_STATIC_PAGES);

  // Active Current User (Default: Seller Vikram Electronics to showcase seller capabilities)
  const [user, setUser] = useState<UserProfile>(DEFAULT_USERS[1]);

  // Selected Category filter from Ribbon or Mega Menu
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [categoryFeedbackToast, setCategoryFeedbackToast] = useState<string | null>(null);

  // Current active listing
  const [currentListingId, setCurrentListingId] = useState<string>('listing_12345');
  const [listingOverrideStatus, setListingOverrideStatus] = useState<ListingStatus | null>(null);

  // Admin Access Control
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(false);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState<boolean>(false);

  // Static Page Modal State
  const [activeStaticPage, setActiveStaticPage] = useState<StaticPage | null>(null);
  const [isStaticPageOpen, setIsStaticPageOpen] = useState<boolean>(false);

  // Customer Profile Modal State
  const [isCustomerProfileOpen, setIsCustomerProfileOpen] = useState<boolean>(false);

  // Favorites Set
  const [favorites, setFavorites] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('olx_favorites');
      return saved ? new Set(JSON.parse(saved)) : new Set(['listing_67890']);
    } catch {
      return new Set();
    }
  });

  // Followed sellers Set
  const [followedSellers, setFollowedSellers] = useState<Set<string>>(new Set());

  // UI state toggles
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [errorType, setErrorType] = useState<'network_error' | 'not_found'>('network_error');

  // Modals
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isOfferOpen, setIsOfferOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isSellerProfileOpen, setIsSellerProfileOpen] = useState(false);
  const [isSubscriptionOpen, setIsSubscriptionOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isPostAdOpen, setIsPostAdOpen] = useState(false);
  const [isSellerDashboardOpen, setIsSellerDashboardOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState<string | null>(null);

  // Checkout targets
  const [selectedPlanForUpgrade, setSelectedPlanForUpgrade] = useState<SubscriptionPlan | null>(null);
  const [checkoutPurpose, setCheckoutPurpose] = useState<'subscription_upgrade' | 'featured_ad_boost'>('subscription_upgrade');

  // Active offers map (listingId -> Offer)
  const [offers, setOffers] = useState<Record<string, Offer>>({});

  // Chat conversations (listingId -> ChatMessage[])
  const [conversations, setConversations] = useState<Record<string, ChatMessage[]>>({
    listing_12345: [
      {
        id: 'c1',
        sender: 'seller',
        text: 'Hello! Thanks for your interest in the iPhone 15 Pro. The phone is in mint condition with battery health at 98%.',
        timestamp: '10:30 AM',
      },
    ],
  });

  // Analytics event log
  const [analyticsEvents, setAnalyticsEvents] = useState<AnalyticsEvent[]>([]);

  // SEO Synchronization Effect
  useEffect(() => {
    if (settings.seo) {
      if (settings.seo.metaTitle) {
        document.title = settings.seo.metaTitle;
      }
      if (settings.seo.metaDescription) {
        let descMeta = document.querySelector('meta[name="description"]');
        if (!descMeta) {
          descMeta = document.createElement('meta');
          descMeta.setAttribute('name', 'description');
          document.head.appendChild(descMeta);
        }
        descMeta.setAttribute('content', settings.seo.metaDescription);
      }
    }
  }, [settings.seo]);

  // Initialize Firestore on mount & wire up Bidirectional Real-Time Auto-Sync Subscriptions
  useEffect(() => {
    let unsubs: (() => void)[] = [];

    const initApp = async () => {
      try {
        await dbService.initDatabase();
        const [
          loadedListings,
          loadedUsers,
          loadedPlans,
          loadedGateways,
          loadedTx,
          loadedSettings,
          loadedCategories,
          loadedStaticPages,
        ] = await Promise.all([
          dbService.getListings(),
          dbService.getUsers(),
          dbService.getSubscriptionPlans(),
          dbService.getGateways(),
          dbService.getTransactions(),
          dbService.getSettings(),
          dbService.getCategories(),
          dbService.getStaticPages(),
        ]);

        if (loadedListings && loadedListings.length) setAllListings(loadedListings);
        if (loadedUsers && loadedUsers.length) {
          setAllUsers(loadedUsers);
          const match = loadedUsers.find((u) => u && u.id === user?.id) || loadedUsers[1] || DEFAULT_USERS[1];
          if (match) setUser(match);
        }
        if (loadedPlans && loadedPlans.length) setSubscriptionPlans(loadedPlans);
        if (loadedGateways && loadedGateways.length) setPaymentGateways(loadedGateways);
        if (loadedTx && loadedTx.length) setTransactions(loadedTx);
        if (loadedSettings) setSettings(loadedSettings);
        if (loadedCategories && loadedCategories.length) setCategories(loadedCategories);
        if (loadedStaticPages && loadedStaticPages.length) setStaticPages(loadedStaticPages);

        // Wire up bidirectional live subscriptions for immediate Admin <-> Front-end sync
        const unsubListings = dbService.subscribeToListings((liveListings) => {
          if (liveListings && liveListings.length) {
            setAllListings(liveListings);
          }
        });

        const unsubCats = dbService.subscribeToCategories((liveCategories) => {
          if (liveCategories && liveCategories.length) {
            setCategories(liveCategories);
          }
        });

        const unsubUsers = dbService.subscribeToUsers((liveUsers) => {
          if (liveUsers && liveUsers.length) {
            setAllUsers(liveUsers);
            setUser((currentUser) => {
              if (!currentUser) return liveUsers[1] || DEFAULT_USERS[1];
              const updated = liveUsers.find((u) => u && u.id === currentUser.id);
              return updated || currentUser;
            });
          }
        });

        const unsubSettings = dbService.subscribeToSettings((liveSettings) => {
          if (liveSettings) {
            setSettings(liveSettings);
          }
        });

        const unsubTx = dbService.subscribeToTransactions((liveTx) => {
          if (liveTx && liveTx.length) {
            setTransactions(liveTx);
          }
        });

        const unsubPlans = dbService.subscribeToPlans((livePlans) => {
          if (livePlans && livePlans.length) {
            setSubscriptionPlans(livePlans);
          }
        });

        const unsubGateways = dbService.subscribeToGateways((liveGateways) => {
          if (liveGateways && liveGateways.length) {
            setPaymentGateways(liveGateways);
          }
        });

        const unsubStaticPages = dbService.subscribeToStaticPages((livePages) => {
          if (livePages && livePages.length) {
            setStaticPages(livePages);
          }
        });

        unsubs = [
          unsubListings,
          unsubCats,
          unsubUsers,
          unsubSettings,
          unsubTx,
          unsubPlans,
          unsubGateways,
          unsubStaticPages,
        ];
      } catch (err) {
        console.warn('Initialization notice:', err);
      }
    };

    initApp();

    return () => {
      unsubs.forEach((fn) => fn());
    };
  }, []);

  // Save favorites to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('olx_favorites', JSON.stringify(Array.from(favorites)));
    } catch {
      // ignore
    }
  }, [favorites]);

  // Find active listing object from allListings
  const baseListing = useMemo(() => {
    return allListings.find((l) => l && l.id === currentListingId) || allListings[0] || mockListings[0];
  }, [allListings, currentListingId]);

  // Apply manual override if tested in DemoToolbar
  const listing = useMemo<Listing>(() => {
    if (!listingOverrideStatus) return baseListing;
    return {
      ...baseListing,
      status: listingOverrideStatus,
    };
  }, [baseListing, listingOverrideStatus]);

  // Other listings from the same seller
  const currentSellerListings = useMemo(() => {
    const sellerId = listing?.seller?.id;
    if (!sellerId) return [];
    return allListings.filter((l) => l && l.seller?.id === sellerId && l.id !== listing.id);
  }, [allListings, listing?.seller?.id, listing?.id]);

  // User posted listings
  const userPostedListings = useMemo(() => {
    const currentUserId = user?.id;
    if (!currentUserId) return [];
    return allListings.filter((l) => l && l.seller?.id === currentUserId);
  }, [allListings, user?.id]);

  // Active subscription plan for current user
  const currentUserPlan = useMemo(() => {
    const tier = user?.subscriptionTier || 'free';
    return subscriptionPlans.find((p) => p.tier === tier) || null;
  }, [subscriptionPlans, user?.subscriptionTier]);

  // Track analytics event
  const trackEvent = useCallback((name: string, payload: Record<string, unknown> = {}) => {
    const newEvent: AnalyticsEvent = {
      id: `ev_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      name,
      timestamp: new Date().toLocaleTimeString(),
      payload: {
        listingId: currentListingId,
        listingTitle: baseListing?.title,
        userRole: user?.role || 'buyer',
        ...payload,
      },
    };
    setAnalyticsEvents((prev) => [newEvent, ...prev.slice(0, 49)]);
  }, [currentListingId, baseListing, user?.role]);

  // --- Actions ---

  // Role switching
  const handleSwitchRole = (role: UserRole) => {
    const targetUser = allUsers.find((u) => u.role === role);
    if (targetUser) {
      setUser(targetUser);
    } else {
      setUser((prev) => ({
        ...prev,
        role,
        subscriptionTier: role === 'seller' ? 'gold' : role === 'admin' ? 'diamond' : 'free',
      }));
    }
    trackEvent('Role switched', { targetRole: role });
  };

  // Toggle favorite
  const handleToggleFavorite = (targetId = listing.id) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(targetId)) {
        next.delete(targetId);
        trackEvent('Favorite removed', { targetId });
      } else {
        next.add(targetId);
        trackEvent('Favorite added', { targetId });
      }
      return next;
    });
  };

  // Toggle follow seller
  const handleToggleFollow = (sellerId = listing.seller.id) => {
    setFollowedSellers((prev) => {
      const next = new Set(prev);
      if (next.has(sellerId)) {
        next.delete(sellerId);
        trackEvent('Seller unfollowed', { sellerId });
      } else {
        next.add(sellerId);
        trackEvent('Seller followed', { sellerId });
      }
      return next;
    });
  };

  // Select listing
  const handleSelectListing = (id: string) => {
    setIsLoading(true);
    setListingOverrideStatus(null);
    setTimeout(() => {
      setCurrentListingId(id);
      setIsLoading(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      trackEvent('Listing viewed', { newListingId: id });
    }, 250);
  };

  // Contact seller
  const handleContactSeller = () => {
    if (!user.isLoggedIn) {
      setPendingAction('Chat with Seller');
      setIsAuthOpen(true);
      return;
    }
    setIsChatOpen(true);
    trackEvent('Chat drawer opened', { listingId: listing.id });
  };

  // Make offer
  const handleMakeOffer = () => {
    if (!user.isLoggedIn) {
      setPendingAction('Make an Offer');
      setIsAuthOpen(true);
      return;
    }
    setIsOfferOpen(true);
    trackEvent('Offer modal opened', { listingId: listing.id });
  };

  // Send offer
  const handleSendOffer = (amount: number, message?: string) => {
    const newOffer: Offer = {
      id: `off_${Date.now()}`,
      listingId: listing.id,
      buyerName: user?.name || 'Customer',
      buyerId: user?.id || 'usr_customer',
      askingPrice: listing.price,
      offerAmount: amount,
      message,
      status: 'pending',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setOffers((prev) => ({ ...prev, [listing.id]: newOffer }));

    // Append to chat
    const offerMsg: ChatMessage = {
      id: `c_${Date.now()}`,
      sender: 'buyer',
      text: message ? `Offer submitted: ₹${amount.toLocaleString('en-IN')} - "${message}"` : `Offered ₹${amount.toLocaleString('en-IN')}`,
      timestamp: 'Just now',
      offerSnippet: {
        amount,
        status: 'pending',
      },
    };

    setConversations((prev) => ({
      ...prev,
      [listing.id]: [...(prev[listing.id] || []), offerMsg],
    }));

    trackEvent('Offer submitted', { amount, listingId: listing.id });
  };

  // Respond to counter offer
  const handleRespondCounter = (accept: boolean) => {
    setOffers((prev) => {
      const curr = prev[listing.id];
      if (!curr) return prev;
      return {
        ...prev,
        [listing.id]: {
          ...curr,
          status: accept ? 'accepted' : 'rejected',
        },
      };
    });
    trackEvent('Counter response', { accept, listingId: listing.id });
  };

  // Send chat message
  const handleSendChatMessage = (text: string) => {
    const newMsg: ChatMessage = {
      id: `c_${Date.now()}`,
      sender: 'buyer',
      text,
      timestamp: 'Just now',
    };

    setConversations((prev) => ({
      ...prev,
      [listing.id]: [...(prev[listing.id] || []), newMsg],
    }));

    trackEvent('Chat message sent', { length: text.length });
  };

  // Submit abuse report
  const handleSubmitReport = (reason: string, details: string) => {
    trackEvent('Abuse reported', { reason, details, listingId: listing.id });
    alert('Thank you for your report. Our safety moderation team will review this listing shortly.');
  };

  // Successful login
  const handleSuccessLogin = (userData: Partial<UserProfile>) => {
    const updated = {
      ...user,
      ...userData,
      isLoggedIn: true,
    };
    setUser(updated);
    trackEvent('User signed in', { role: updated.role, name: updated.name });
  };

  // Logout
  const handleLogout = () => {
    setUser((prev) => ({
      ...prev,
      isLoggedIn: false,
    }));
    trackEvent('User logged out');
  };

  // Choose Plan to Upgrade
  const handleSelectPlan = (plan: SubscriptionPlan) => {
    setSelectedPlanForUpgrade(plan);
    setCheckoutPurpose('subscription_upgrade');
    setIsSubscriptionOpen(false);
    setIsCheckoutOpen(true);
  };

  // Payment checkout success handler
  const handlePaymentSuccess = async (newTx: PaymentTransaction) => {
    await dbService.recordTransaction(newTx);
    setTransactions((prev) => [newTx, ...prev]);

    if (newTx.purpose === 'subscription_upgrade' && newTx.planTier) {
      const expDate = new Date();
      expDate.setDate(expDate.getDate() + 30);
      const expStr = expDate.toISOString().split('T')[0];

      const updatedUser: UserProfile = {
        ...user,
        subscriptionTier: newTx.planTier,
        subscriptionExpiresAt: expStr,
      };

      setUser(updatedUser);
      setAllUsers((prev) => prev.map((u) => (u && u.id === user?.id ? updatedUser : u)));
      if (user?.id) {
        await dbService.updateUser(user.id, {
          subscriptionTier: newTx.planTier,
          subscriptionExpiresAt: expStr,
        });
      }
      trackEvent('Subscription upgraded', { tier: newTx.planTier, amount: newTx.amount });
    } else if (newTx.purpose === 'featured_ad_boost' && newTx.listingId) {
      await handleUpdateListing(newTx.listingId, { featured: true });
      trackEvent('Listing featured via payment', { listingId: newTx.listingId });
    }
  };

  // Create new listing
  const handleCreateAd = async (newListing: Listing) => {
    await dbService.saveListing(newListing);
    setAllListings((prev) => [newListing, ...prev]);

    const updatedCount = ((user?.adsPostedCount) || 0) + 1;
    setUser((prev) => ({ ...prev, adsPostedCount: updatedCount }));
    if (user?.id) {
      await dbService.updateUser(user.id, { adsPostedCount: updatedCount });
    }

    setCurrentListingId(newListing.id);
    trackEvent('New ad posted', { id: newListing.id, title: newListing.title });
  };

  // Update listing in Firestore & local
  const handleUpdateListing = async (id: string, partial: Partial<Listing>) => {
    await dbService.updateListing(id, partial);
    setAllListings((prev) => prev.map((l) => (l && l.id === id ? { ...l, ...partial } : l)));
    trackEvent('Listing updated', { id, ...partial });
  };

  // Delete listing in Firestore & local
  const handleDeleteListing = async (id: string) => {
    await dbService.deleteListing(id);
    setAllListings((prev) => prev.filter((l) => l && l.id !== id));
    if (currentListingId === id) {
      const remaining = allListings.filter((l) => l && l.id !== id);
      if (remaining.length) setCurrentListingId(remaining[0].id);
    }
    trackEvent('Listing deleted', { id });
  };

  // Update User
  const handleUpdateUser = async (id: string, partial: Partial<UserProfile>) => {
    await dbService.updateUser(id, partial);
    setAllUsers((prev) => prev.map((u) => (u && u.id === id ? { ...u, ...partial } : u)));
    if (user?.id === id) {
      setUser((prev) => ({ ...prev, ...partial }));
    }
  };

  // Update Plan
  const handleUpdatePlan = async (id: string, partial: Partial<SubscriptionPlan>) => {
    await dbService.updatePlan(id, partial);
    setSubscriptionPlans((prev) => prev.map((p) => (p.id === id ? { ...p, ...partial } : p)));
  };

  // Update Gateway
  const handleUpdateGateway = async (id: string, partial: Partial<PaymentGatewayConfig>) => {
    await dbService.updateGateway(id, partial);
    setPaymentGateways((prev) => prev.map((g) => (g.id === id ? { ...g, ...partial } : g)));
  };

  // Update Settings
  const handleUpdateSettings = async (newSettings: SiteSettings) => {
    await dbService.saveSettings(newSettings);
    setSettings(newSettings);
  };

  // 1-Click Database Export
  const handleExportDatabase = async () => {
    const data = await dbService.exportFullDatabaseJSON();
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `olx_database_backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    trackEvent('Database exported');
  };

  // Categories CRUD
  const handleUpdateCategory = async (id: string, partial: Partial<CategoryItem>) => {
    await dbService.updateCategory(id, partial);
    setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, ...partial } : c)));
  };

  const handleSaveCategory = async (cat: CategoryItem) => {
    await dbService.saveCategory(cat);
    setCategories((prev) => {
      const exists = prev.some((c) => c.id === cat.id);
      return exists ? prev.map((c) => (c.id === cat.id ? cat : c)) : [cat, ...prev];
    });
  };

  const handleDeleteCategory = async (id: string) => {
    await dbService.deleteCategory(id);
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  // Static Pages CRUD
  const handleUpdateStaticPage = async (id: string, partial: Partial<StaticPage>) => {
    await dbService.updateStaticPage(id, partial);
    setStaticPages((prev) => prev.map((p) => (p.id === id ? { ...p, ...partial } : p)));
  };

  const handleSaveStaticPage = async (page: StaticPage) => {
    await dbService.saveStaticPage(page);
    setStaticPages((prev) => {
      const exists = prev.some((p) => p.id === page.id);
      return exists ? prev.map((p) => (p.id === page.id ? page : p)) : [page, ...prev];
    });
  };

  const handleOpenStaticPageBySlug = (slug: string) => {
    const page = staticPages.find((p) => p.slug === slug) || DEFAULT_STATIC_PAGES.find((p) => p.slug === slug);
    if (page) {
      setActiveStaticPage(page);
      setIsStaticPageOpen(true);
    }
  };

  // Update Transaction Status
  const handleUpdateTransactionStatus = async (
    id: string,
    status: 'success' | 'pending' | 'failed' | 'refunded'
  ) => {
    await dbService.updateTransactionStatus(id, status);
    setTransactions((prev) => prev.map((tx) => (tx.id === id ? { ...tx, status } : tx)));
  };

  // Open Admin Hub (password restricted)
  const handleTriggerAdminHub = () => {
    if (isAdminAuthenticated) {
      setIsAdminOpen(true);
    } else {
      setIsAdminLoginOpen(true);
    }
  };

  // Admin login success
  const handleAdminLoginSuccess = () => {
    setIsAdminAuthenticated(true);
    const adminUser = allUsers.find((u) => u.email === 'info@techieformation.com') || DEFAULT_USERS[2];
    setUser(adminUser);
    setIsAdminOpen(true);
  };

  // Admin logout
  const handleAdminLogout = () => {
    setIsAdminAuthenticated(false);
    setIsAdminOpen(false);
    const regularSeller = allUsers.find((u) => u.role === 'seller') || DEFAULT_USERS[1];
    setUser(regularSeller);
  };

  // Handle Category click from Mega Menu or Sub-category ribbon
  const handleSelectCategory = (catName: string, subcatName?: string) => {
    setSelectedCategory(catName);
    const target = (subcatName || catName).toLowerCase();

    // Look for best matching listing in allListings
    const match = allListings.find((l) => {
      const titleLower = (l?.title || '').toLowerCase();
      const catLower = (l?.category || '').toLowerCase();
      const subLower = (l?.subcategory || '').toLowerCase();

      if (target.includes('motorcycle') || target.includes('bike')) {
        return catLower.includes('bike') || subLower.includes('motorcycle') || titleLower.includes('royal enfield');
      }
      if (target.includes('scooter') || target.includes('activa')) {
        return subLower.includes('scooter') || titleLower.includes('activa');
      }
      if (target.includes('car')) {
        return catLower.includes('car') && !subLower.includes('truck');
      }
      if (target.includes('truck') || target.includes('commercial')) {
        return subLower.includes('commercial') || subLower.includes('truck') || titleLower.includes('tata');
      }
      if (target.includes('machine') || target.includes('heavy') || target.includes('jcb')) {
        return catLower.includes('machine') || titleLower.includes('jcb') || (l?.id || '').includes('jcb');
      }
      if (target.includes('mobile') || target.includes('phone')) {
        return catLower.includes('mobile') || titleLower.includes('iphone');
      }
      if (target.includes('rent')) {
        return subLower.includes('rent') || titleLower.includes('rent');
      }
      if (target.includes('house') || target.includes('sale') || target.includes('estate') || target.includes('apartment')) {
        return catLower.includes('estate') || catLower.includes('real') || subLower.includes('sale') || titleLower.includes('apartment');
      }
      if (target.includes('electronic') || target.includes('laptop')) {
        return catLower.includes('electronic') || titleLower.includes('macbook');
      }
      if (target.includes('furniture') || target.includes('sofa')) {
        return catLower.includes('furniture') || titleLower.includes('sofa');
      }

      return catLower.includes(target) || subLower.includes(target) || titleLower.includes(target);
    });

    if (match) {
      setCurrentListingId(match.id);
      setListingOverrideStatus(null);
      setCategoryFeedbackToast(`Filtered: ${catName}${subcatName ? ` › ${subcatName}` : ''} • Showing ${match.title}`);
    } else {
      setCategoryFeedbackToast(`Category selected: ${catName}${subcatName ? ` › ${subcatName}` : ''}`);
    }

    trackEvent('Category selected', { category: catName, subcategory: subcatName });

    setTimeout(() => {
      setCategoryFeedbackToast(null);
    }, 4500);
  };

  return (
    <div className="min-h-screen bg-[#f2f4f5] flex flex-col font-sans text-gray-900 selection:bg-[#23e5db] selection:text-[#002f34]">
      {/* Top Demo & Role Control Bar */}
      <DemoToolbar
        currentListingId={currentListingId}
        onSelectListing={handleSelectListing}
        status={listing.status}
        onChangeStatus={(newStatus) => setListingOverrideStatus(newStatus)}
        isLoading={isLoading}
        onToggleLoading={() => setIsLoading(!isLoading)}
        currentUser={user}
        onSwitchRole={handleSwitchRole}
        onOpenSubscription={() => setIsSubscriptionOpen(true)}
        onOpenAdmin={handleTriggerAdminHub}
        onOpenPostAd={() => setIsPostAdOpen(true)}
        onOpenSellerDashboard={() => setIsSellerDashboardOpen(true)}
      />

      {/* Main OLX Header with Categories & Live Sync */}
      <Header
        user={user}
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
        onOpenLogin={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
        onShare={() => setIsShareOpen(true)}
        onFavoriteToggle={() => handleToggleFavorite()}
        isFavorite={favorites.has(listing.id)}
        favoritesCount={favorites.size}
        onOpenChatDrawer={() => setIsChatOpen(true)}
        onOpenSubscription={() => setIsSubscriptionOpen(true)}
        onOpenAdmin={handleTriggerAdminHub}
        onOpenPostAd={() => setIsPostAdOpen(true)}
        onOpenSellerDashboard={() => setIsSellerDashboardOpen(true)}
        onOpenCustomerProfile={() => setIsCustomerProfileOpen(true)}
        onSwitchRole={handleSwitchRole}
        onSearchChange={(query) => {
          const match = allListings.find(
            (l) =>
              l.title.toLowerCase().includes(query.toLowerCase()) ||
              l.category.toLowerCase().includes(query.toLowerCase())
          );
          if (match && match.id !== currentListingId) {
            handleSelectListing(match.id);
          }
        }}
      />

      {/* Active Category Filter Notification Banner */}
      {categoryFeedbackToast && (
        <div className="bg-[#002f34] text-white py-2 px-4 text-xs font-semibold shadow-xs transition-all animate-in fade-in slide-in-from-top-1">
          <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#23e5db] animate-ping" />
              {categoryFeedbackToast}
            </span>
            <button
              onClick={() => {
                setSelectedCategory('');
                setCategoryFeedbackToast(null);
              }}
              className="text-[#23e5db] hover:text-white underline text-xs cursor-pointer ml-4 font-bold"
            >
              Clear Filter
            </button>
          </div>
        </div>
      )}

      {/* Main Marketplace Product Detail Page */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
        {isLoading ? (
          <ListingSkeleton />
        ) : hasError ? (
          <ListingError
            type={errorType}
            onRetry={() => {
              setHasError(false);
              setIsLoading(true);
              setTimeout(() => setIsLoading(false), 400);
            }}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Left Col (Media, Specs, Desc, Location) */}
            <div className="lg:col-span-2 space-y-5">
              <MediaGallery
                media={listing.media}
                title={listing.title}
                onTrackEvent={trackEvent}
              />
              <Specifications specifications={listing.specifications} />
              <ProductDescription description={listing.description} />
              <LocationMap location={listing.location} />
            </div>

            {/* Right Col (Summary, Seller Card, Safety) */}
            <div className="space-y-5">
              <ProductSummary
                listing={listing}
                onContactSeller={handleContactSeller}
                onMakeOffer={handleMakeOffer}
                onToggleFavorite={() => handleToggleFavorite()}
                isFavorite={favorites.has(listing.id)}
                currentOffer={offers[listing.id] || null}
                onOpenOfferModal={handleMakeOffer}
              />
              <SellerCard
                seller={listing.seller}
                onViewProfile={() => setIsSellerProfileOpen(true)}
                onFollowToggle={() => handleToggleFollow(listing.seller.id)}
                isFollowed={followedSellers.has(listing.seller.id)}
                onContactSeller={handleContactSeller}
              />
              <SafetySection onReportAbuse={() => setIsReportOpen(true)} />
            </div>
          </div>
        )}

        {/* Similar Listings & More From Seller */}
        {!isLoading && !hasError && (
          <div className="mt-12 space-y-10">
            <SimilarListings
              currentListing={listing}
              similarListings={mockSimilarListings}
              onSelectListing={handleSelectListing}
              onToggleFavorite={handleToggleFavorite}
              favorites={favorites}
            />
            {currentSellerListings.length > 0 && (
              <MoreFromSeller
                seller={listing.seller}
                listings={currentSellerListings}
                onSelectListing={handleSelectListing}
                onToggleFavorite={handleToggleFavorite}
                favorites={favorites}
              />
            )}
          </div>
        )}
      </main>

      {/* Mobile Sticky Bar */}
      <MobileStickyBar
        price={listing.price}
        currency={listing.currency}
        isNegotiable={listing.negotiable}
        status={listing.status}
        onChat={handleContactSeller}
        onMakeOffer={handleMakeOffer}
      />

      {/* Floating Analytics Drawer Trigger */}
      <AnalyticsDrawer events={analyticsEvents} />

      {/* --- ALL SYSTEM MODALS --- */}

      {/* Admin Login Verification Modal (Requirement 1: Password Restricted) */}
      <AdminLoginModal
        isOpen={isAdminLoginOpen}
        onClose={() => setIsAdminLoginOpen(false)}
        onSuccess={handleAdminLoginSuccess}
        expectedPassword={settings.adminPassword || 'Admin@567!'}
      />

      {/* Central Admin Portal */}
      <AdminPortal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        currentUser={user}
        listings={allListings}
        users={allUsers}
        plans={subscriptionPlans}
        gateways={paymentGateways}
        transactions={transactions}
        settings={settings}
        categories={categories}
        staticPages={staticPages}
        onUpdateListing={handleUpdateListing}
        onDeleteListing={handleDeleteListing}
        onUpdateUser={handleUpdateUser}
        onUpdatePlan={handleUpdatePlan}
        onUpdateGateway={handleUpdateGateway}
        onUpdateSettings={handleUpdateSettings}
        onExportDatabase={handleExportDatabase}
        onUpdateCategory={handleUpdateCategory}
        onSaveCategory={handleSaveCategory}
        onDeleteCategory={handleDeleteCategory}
        onUpdateStaticPage={handleUpdateStaticPage}
        onSaveStaticPage={handleSaveStaticPage}
        onPreviewStaticPage={(page) => {
          setActiveStaticPage(page);
          setIsStaticPageOpen(true);
        }}
        onUpdateTransactionStatus={handleUpdateTransactionStatus}
        onAdminLogout={handleAdminLogout}
      />

      {/* Subscription Plans Modal */}
      <SubscriptionModal
        isOpen={isSubscriptionOpen}
        onClose={() => setIsSubscriptionOpen(false)}
        currentUser={user}
        plans={subscriptionPlans}
        onSelectPlan={handleSelectPlan}
      />

      {/* Payment Checkout Modal */}
      <PaymentCheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        currentUser={user}
        plan={selectedPlanForUpgrade}
        purpose={checkoutPurpose}
        gateways={paymentGateways}
        onPaymentSuccess={handlePaymentSuccess}
      />

      {/* Post New Ad Modal (Requirement 10: Multi-Photo & YouTube video link) */}
      <PostAdModal
        isOpen={isPostAdOpen}
        onClose={() => setIsPostAdOpen(false)}
        currentUser={user}
        userPlan={currentUserPlan}
        onAdCreated={handleCreateAd}
        onRequestUpgrade={() => setIsSubscriptionOpen(true)}
        categories={categories}
        siteSettings={settings}
      />

      {/* Seller Dashboard & KYC Onboarding Modal (Requirement 2 & 9) */}
      <SellerDashboardModal
        isOpen={isSellerDashboardOpen}
        onClose={() => setIsSellerDashboardOpen(false)}
        currentUser={user}
        userPlan={currentUserPlan}
        sellerListings={userPostedListings}
        transactions={transactions}
        onOpenPostAd={() => setIsPostAdOpen(true)}
        onOpenSubscription={() => setIsSubscriptionOpen(true)}
        onToggleStatus={(id, status) => handleUpdateListing(id, { status })}
        onDeleteListing={handleDeleteListing}
        onSelectListing={handleSelectListing}
        onUpdateProfile={(partial) => handleUpdateUser(user?.id || 'usr_seller', partial)}
      />

      {/* Customer Profile & Invoices Modal (Requirement 3 & 9) */}
      <CustomerProfileModal
        isOpen={isCustomerProfileOpen}
        onClose={() => setIsCustomerProfileOpen(false)}
        currentUser={user}
        transactions={transactions}
        onUpdateProfile={(partial) => handleUpdateUser(user?.id || 'usr_customer', partial)}
      />

      {/* Static Page Markdown Viewer Modal (Requirement 4 & 7) */}
      <StaticPageModal
        isOpen={isStaticPageOpen}
        onClose={() => setIsStaticPageOpen(false)}
        page={activeStaticPage}
      />

      {/* Live Chat Modal */}
      <ChatModal
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        listing={listing}
        user={user}
        messages={conversations[listing.id] || []}
        onSendMessage={handleSendChatMessage}
        onOpenOffer={() => {
          setIsChatOpen(false);
          setIsOfferOpen(true);
        }}
      />

      {/* Make an Offer Modal */}
      <OfferModal
        isOpen={isOfferOpen}
        onClose={() => setIsOfferOpen(false)}
        listing={listing}
        currentOffer={offers[listing.id] || null}
        onSendOffer={handleSendOffer}
        onRespondCounter={handleRespondCounter}
        onResetOffer={() => {
          setOffers((prev) => {
            const next = { ...prev };
            delete next[listing.id];
            return next;
          });
        }}
      />

      {/* Share Modal */}
      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        listing={listing}
        onTrackEvent={trackEvent}
      />

      {/* Report Modal */}
      <ReportModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        listingTitle={listing.title}
        listingId={listing.id}
        onSubmitReport={handleSubmitReport}
      />

      {/* Auth Modal with Customer / Seller / Admin login */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        pendingActionName={pendingAction}
        onSuccessLogin={handleSuccessLogin}
        users={allUsers}
      />

      {/* Seller Profile Modal */}
      <SellerProfileModal
        isOpen={isSellerProfileOpen}
        onClose={() => setIsSellerProfileOpen(false)}
        seller={listing.seller}
        activeListings={currentSellerListings}
        onSelectListing={handleSelectListing}
        onContactSeller={handleContactSeller}
        onFollowToggle={handleToggleFollow}
        isFollowed={followedSellers.has(listing.seller.id)}
        onReportSeller={() => {
          setIsSellerProfileOpen(false);
          setIsReportOpen(true);
        }}
      />

      {/* Responsive Working Footer with all static pages & links (Requirement 4 & 5) */}
      <Footer
        staticPages={staticPages}
        onOpenStaticPage={handleOpenStaticPageBySlug}
        onOpenAdmin={handleTriggerAdminHub}
        onOpenSubscription={() => setIsSubscriptionOpen(true)}
        onExportDatabase={handleExportDatabase}
        onLocationSelect={(city) => {
          const match = allListings.find((l) => l.location.city.toLowerCase().includes(city.toLowerCase()));
          if (match) handleSelectListing(match.id);
        }}
      />
    </div>
  );
}
