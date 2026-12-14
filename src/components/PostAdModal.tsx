import React, { useState } from 'react';
import {
  X,
  Camera,
  Plus,
  Tag,
  MapPin,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Crown,
  Upload,
  Video,
  Youtube,
  Trash2,
  Tractor,
  Layers
} from 'lucide-react';
import { Listing, UserProfile, SubscriptionPlan, CategoryItem, SiteSettings, MediaItem } from '../types';

interface PostAdModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser?: UserProfile;
  user?: UserProfile;
  userPlan?: SubscriptionPlan | null;
  onAdCreated: (newListing: Listing) => void;
  onRequestUpgrade: () => void;
  categories?: CategoryItem[];
  siteSettings?: SiteSettings;
}

const DEFAULT_CATEGORIES = [
  'Heavy Machinery & Industrial Equipment',
  'Commercial Vehicles & Tractors',
  'Cars & Vehicles',
  'Mobiles & Tablets',
  'Electronics & Appliances',
  'Properties & Real Estate',
  'Bikes & Scooters',
  'Furniture & Home Decor',
  'Fashion & Beauty',
];

const PRESET_IMAGES = [
  {
    name: 'JCB 3DX EcoXpert Backhoe',
    url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
    category: 'Heavy Machinery & Industrial Equipment',
  },
  {
    name: 'CAT Hydraulic Excavator',
    url: 'https://images.unsplash.com/photo-1579487785973-74d2ca7abdd5?auto=format&fit=crop&w=1000&q=80',
    category: 'Heavy Machinery & Industrial Equipment',
  },
  {
    name: 'Mahindra 575 DI 4WD Tractor',
    url: 'https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?auto=format&fit=crop&w=1000&q=80',
    category: 'Commercial Vehicles & Tractors',
  },
  {
    name: 'Hyundai Creta SX Petrol',
    url: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1000&q=80',
    category: 'Cars & Vehicles',
  },
  {
    name: 'Samsung Galaxy S24 Ultra',
    url: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=1000&q=80',
    category: 'Mobiles & Tablets',
  },
  {
    name: 'MacBook Pro M3 Max',
    url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=80',
    category: 'Electronics & Appliances',
  },
];

export const PostAdModal: React.FC<PostAdModalProps> = ({
  isOpen,
  onClose,
  currentUser: userProp,
  user,
  userPlan,
  onAdCreated,
  onRequestUpgrade,
  categories,
  siteSettings,
}) => {
  const activeUser = userProp || user;
  const availableCategories =
    categories && categories.length > 0
      ? categories.map((c) => c.name)
      : DEFAULT_CATEGORIES;

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(availableCategories[0]);
  const [subcategory, setSubcategory] = useState('Heavy Earthmovers');
  const [condition, setCondition] = useState<'Brand New' | 'Like New' | 'Good' | 'Fair'>('Like New');
  const [price, setPrice] = useState('');
  const [negotiable, setNegotiable] = useState(true);
  const [description, setDescription] = useState('');

  // Location
  const [area, setArea] = useState('Focal Point Industrial Phase 7');
  const [city, setCity] = useState(activeUser?.city || 'Ludhiana');
  const [stateName, setStateName] = useState('Punjab');

  // Multi-photo state
  const tier = activeUser?.subscriptionTier || 'free';
  const maxPhotosAllowed =
    siteSettings?.maxPhotosPerListing?.[tier] || (tier === 'diamond' ? 35 : tier === 'platinum' ? 20 : tier === 'gold' ? 12 : 6);

  const [photoList, setPhotoList] = useState<string[]>([
    PRESET_IMAGES[0].url,
  ]);
  const [customPhotoInput, setCustomPhotoInput] = useState('');

  // Video / YouTube Walkaround state
  const [videoUrl, setVideoUrl] = useState('');
  const [includeVideo, setIncludeVideo] = useState(false);

  // Ad Boosts
  const [isFeatured, setIsFeatured] = useState(false);
  const [isUrgent, setIsUrgent] = useState(false);

  if (!isOpen) return null;

  const currentAdsCount = activeUser?.role === 'seller' ? 3 : 1;
  const maxAllowed = userPlan?.maxActiveAds || (activeUser?.role === 'seller' ? 15 : 2);
  const isQuotaReached = currentAdsCount >= maxAllowed;

  const handleAddPhoto = (url: string) => {
    if (!url.trim()) return;
    if (photoList.length >= maxPhotosAllowed) {
      alert(`Maximum photo limit of ${maxPhotosAllowed} reached for ${tier.toUpperCase()} tier!`);
      return;
    }
    if (!photoList.includes(url.trim())) {
      setPhotoList([...photoList, url.trim()]);
    }
    setCustomPhotoInput('');
  };

  const handleRemovePhoto = (index: number) => {
    setPhotoList(photoList.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isQuotaReached) {
      onRequestUpgrade();
      return;
    }

    // Build media items
    const mediaItems: MediaItem[] = [];

    // Add photos
    const effectivePhotos =
      photoList.length > 0
        ? photoList
        : ['https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80'];

    effectivePhotos.forEach((imgUrl, idx) => {
      mediaItems.push({
        id: `m_${Date.now()}_${idx}`,
        type: 'image',
        url: imgUrl,
        caption: `${title} - Photo ${idx + 1}`,
      });
    });

    // Add Video / YouTube if provided
    if (includeVideo && videoUrl.trim()) {
      const isYt = videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be');
      mediaItems.push({
        id: `v_${Date.now()}`,
        type: 'video',
        url: videoUrl.trim(),
        caption: `${title} - Official Video Walkaround & Engine Inspection`,
        thumbnailUrl: effectivePhotos[0],
        isYouTube: isYt,
      });
    }

    const newListing: Listing = {
      id: `ad_${Date.now()}`,
      title,
      price: Number(price) || 10000,
      originalPrice: Number(price) ? Math.round(Number(price) * 1.2) : 12500,
      currency: 'INR',
      negotiable,
      condition,
      quantity: 1,
      category,
      subcategory,
      description:
        description ||
        `Genuine machinery/item in operational condition. Located at ${area}, ${city}. Immediate inspection and testing welcome.`,
      media: mediaItems,
      location: {
        area,
        city,
        state: stateName,
        latitude: 30.901,
        longitude: 75.8573,
      },
      seller: {
        id: activeUser?.id || 'usr_seller',
        name: activeUser?.name || 'Seller',
        avatar: activeUser?.avatar || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80',
        verified: activeUser?.phoneVerified || activeUser?.kyc?.status === 'approved' || activeUser?.subscriptionTier !== 'free',
        type: activeUser?.role === 'seller' ? 'dealer' : 'individual',
        memberSince: 'Sep 2026',
        responseTime: 'Within 30 mins',
        activeListingsCount: currentAdsCount + 1,
        soldListingsCount: 0,
        rating: 4.9,
        reviewsCount: 16,
        phoneNumber: activeUser?.phone || '+91 98765 43210',
        location: `${city}, ${stateName}`,
        subscriptionTier: activeUser?.subscriptionTier || 'free',
        storeName: activeUser?.businessName,
      },
      attributes: {
        Condition: condition,
        Category: category,
        Availability: 'Ready for Dispatch / Pickup',
        Authenticity: '100% Genuine Verified',
      },
      specifications: [
        { label: 'Condition', value: condition, highlight: true },
        { label: 'Category', value: category },
        { label: 'Hub Location', value: `${area}, ${city}` },
        { label: 'Seller Verification', value: activeUser?.kyc?.status === 'approved' ? 'KYC Verified Merchant' : 'Verified Member' },
      ],
      status: 'active',
      approvalStatus: 'approved',
      postedAt: 'Just now',
      views: 1,
      favorites: 0,
      featured: isFeatured,
      urgent: isUrgent,
    };

    onAdCreated(newListing);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/65 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white w-full max-w-2xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden border border-gray-100 flex flex-col my-auto">
        {/* Header */}
        <div className="bg-[#002f34] text-white p-5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-400/30 flex items-center justify-center text-[#23e5db]">
              <Tag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black tracking-tight text-white">
                Post New Listing / Machinery Ad
              </h2>
              <p className="text-xs text-teal-200">
                Logged in as <strong>{activeUser?.name || 'Seller'}</strong> ({(activeUser?.subscriptionTier || 'free').toUpperCase()} Plan • {maxPhotosAllowed} Photos Allowed)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-white/80 hover:text-white rounded-full hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1">
          {/* Title & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Ad Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. JCB 3DX Plus Backhoe Loader 2022 Model (Mint Condition)"
                className="w-full text-xs py-2 px-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#002f34] focus:outline-hidden"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full text-xs py-2 px-3 border border-gray-300 rounded-xl bg-white focus:outline-hidden"
              >
                {availableCategories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Condition *
              </label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value as any)}
                className="w-full text-xs py-2 px-3 border border-gray-300 rounded-xl bg-white focus:outline-hidden"
              >
                <option value="Brand New">Brand New (Factory Sealed)</option>
                <option value="Like New">Like New (Mint Operator Maintained)</option>
                <option value="Good">Good (Tested & Operational)</option>
                <option value="Fair">Fair (Needs Minor Refurbishment)</option>
              </select>
            </div>
          </div>

          {/* Price & Negotiable */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Price (₹ INR) *
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-xs font-bold text-gray-500">₹</span>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="2450000"
                  className="w-full text-xs py-2 pl-7 pr-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#002f34] focus:outline-hidden font-bold"
                  required
                />
              </div>
            </div>

            <div className="flex items-center gap-3 pt-6">
              <label className="flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={negotiable}
                  onChange={(e) => setNegotiable(e.target.checked)}
                  className="w-4 h-4 rounded text-[#002f34]"
                />
                <span>Price is Negotiable</span>
              </label>
            </div>
          </div>

          {/* MULTI-PHOTO UPLOAD SECTION (Requirement 10) */}
          <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Camera className="w-4 h-4 text-[#002f34]" />
                <label className="text-xs font-black text-gray-900 uppercase tracking-wider">
                  Product Photos ({photoList.length} / {maxPhotosAllowed} Allowed on {tier.toUpperCase()})
                </label>
              </div>
              <span className="text-[11px] text-gray-500">
                {maxPhotosAllowed - photoList.length} slots remaining
              </span>
            </div>

            {/* Current Photos Gallery */}
            <div className="flex flex-wrap gap-2.5">
              {photoList.map((url, idx) => (
                <div
                  key={idx}
                  className="relative group w-20 h-20 rounded-xl overflow-hidden border-2 border-gray-300 bg-white shadow-2xs"
                >
                  <img src={url} alt={`Preview ${idx}`} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => handleRemovePhoto(idx)}
                    className="absolute top-1 right-1 bg-rose-600 text-white rounded-full p-1 opacity-90 group-hover:opacity-100 hover:bg-rose-700 transition-opacity"
                    title="Remove Photo"
                  >
                    <X className="w-3 h-3" />
                  </button>
                  {idx === 0 && (
                    <span className="absolute bottom-0 inset-x-0 bg-[#002f34]/80 text-[#23e5db] text-[9px] font-bold text-center py-0.5">
                      Cover
                    </span>
                  )}
                </div>
              ))}

              {photoList.length < maxPhotosAllowed && (
                <div className="w-20 h-20 rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 p-1">
                  <Camera className="w-5 h-5 text-gray-400" />
                  <span className="text-[9px] text-gray-500 font-semibold mt-0.5">Add more</span>
                </div>
              )}
            </div>

            {/* Photo input / Preset buttons */}
            <div className="flex gap-2">
              <input
                type="url"
                value={customPhotoInput}
                onChange={(e) => setCustomPhotoInput(e.target.value)}
                placeholder="Paste Image URL (https://...) to add photo"
                className="flex-1 text-xs py-1.5 px-3 border border-gray-300 rounded-xl bg-white focus:outline-hidden focus:border-[#002f34]"
              />
              <button
                type="button"
                onClick={() => handleAddPhoto(customPhotoInput)}
                className="px-3 py-1.5 bg-[#002f34] text-white font-bold text-xs rounded-xl hover:bg-black transition-colors cursor-pointer"
              >
                Add Photo
              </button>
            </div>

            {/* Presets chips */}
            <div className="pt-1">
              <span className="text-[11px] font-bold text-gray-500 block mb-1.5">Quick Presets:</span>
              <div className="flex flex-wrap gap-1.5">
                {PRESET_IMAGES.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleAddPhoto(preset.url)}
                    className="text-[11px] bg-white border border-gray-200 hover:border-teal-500 text-gray-700 px-2 py-1 rounded-lg transition-colors cursor-pointer truncate max-w-[200px]"
                  >
                    + {preset.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* VIDEO / YOUTUBE LINK SECTION (Requirement 10) */}
          <div className="p-4 bg-teal-50/50 rounded-2xl border border-teal-200/80 space-y-3">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs font-black text-[#002f34] uppercase tracking-wider cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeVideo}
                  onChange={(e) => setIncludeVideo(e.target.checked)}
                  className="w-4 h-4 rounded text-[#002f34]"
                />
                <span className="flex items-center gap-1.5">
                  <Youtube className="w-4 h-4 text-red-600" />
                  Attach Video Walkaround or YouTube Video Link
                </span>
              </label>
              <span className="text-[10px] bg-red-100 text-red-800 font-bold px-2 py-0.5 rounded-full">
                Increases Leads 4x
              </span>
            </div>

            {includeVideo && (
              <div className="space-y-2 pt-1 animate-in fade-in duration-200">
                <input
                  type="url"
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=kYJjZ7Z8e9s or direct MP4 URL"
                  className="w-full text-xs py-2 px-3 border border-teal-300 rounded-xl bg-white focus:outline-hidden focus:ring-2 focus:ring-[#002f34]"
                />
                <p className="text-[11px] text-teal-800">
                  Paste any YouTube walkaround, machinery start-up demo, or engine test video link. It will be embedded directly on the listing's media gallery!
                </p>
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
              Description & Specifications *
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="State engine hours, operating weight, insurance validity, service records, and testing options..."
              className="w-full text-xs p-3 border border-gray-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-[#002f34]"
            />
          </div>

          {/* Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Area / Locality
              </label>
              <input
                type="text"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="e.g. Focal Point Industrial Phase 7"
                className="w-full text-xs py-2 px-3 border border-gray-300 rounded-xl focus:outline-hidden"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                City
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Ludhiana"
                className="w-full text-xs py-2 px-3 border border-gray-300 rounded-xl focus:outline-hidden"
                required
              />
            </div>
          </div>

          {/* Ad Boost toggles */}
          <div className="pt-2 border-t border-gray-100 flex flex-wrap gap-4">
            <label className="flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="w-4 h-4 rounded text-amber-500"
              />
              <span className="flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Apply Featured Tag
              </span>
            </label>

            <label className="flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={isUrgent}
                onChange={(e) => setIsUrgent(e.target.checked)}
                className="w-4 h-4 rounded text-rose-500"
              />
              <span>Mark as Urgent Sale</span>
            </label>
          </div>

          {/* Submit */}
          <div className="pt-3">
            <button
              type="submit"
              className="w-full py-3 bg-[#002f34] hover:bg-[#003d44] text-[#23e5db] font-black text-sm rounded-xl shadow-md cursor-pointer transition-all flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Post Listing on OLX India</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
