import React, { useState } from 'react';
import {
  Globe,
  Save,
  CheckCircle2,
  Search,
  BarChart3,
  Terminal,
  ShieldCheck,
  Code2,
  ExternalLink
} from 'lucide-react';
import { SEOSettings, SiteSettings } from '../../types';

interface AdminSeoManagerProps {
  settings: SiteSettings;
  onUpdateSettings: (settings: SiteSettings) => Promise<void>;
}

export const AdminSeoManager: React.FC<AdminSeoManagerProps> = ({
  settings,
  onUpdateSettings,
}) => {
  const currentSeo = settings.seo || {
    metaTitle: 'OLX Classifieds India | Buy & Sell Mobiles, Cars, Heavy Machines & Real Estate',
    metaDescription: 'Find verified local listings on OLX. Browse smartphones, cars, heavy machinery, tractors, and properties for sale and rent.',
    metaKeywords: 'olx clone, classifieds india, heavy machinery, jcb for sale, tractors, buy used cars, second hand mobiles',
    canonicalUrl: 'https://olx.in',
    ogImageUrl: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=1200&q=80',
    googleAnalyticsId: 'G-TECHIE2026OLX',
    googleSearchConsoleTag: 'google-site-verification=TECHIE_FORMATION_OLX_SECURE_2026',
    robotsDirective: 'index, follow',
    structuredDataEnabled: true,
  };

  const [metaTitle, setMetaTitle] = useState(currentSeo.metaTitle);
  const [metaDescription, setMetaDescription] = useState(currentSeo.metaDescription);
  const [metaKeywords, setMetaKeywords] = useState(currentSeo.metaKeywords);
  const [canonicalUrl, setCanonicalUrl] = useState(currentSeo.canonicalUrl);
  const [ogImageUrl, setOgImageUrl] = useState(currentSeo.ogImageUrl);
  const [gaId, setGaId] = useState(currentSeo.googleAnalyticsId);
  const [gscTag, setGscTag] = useState(currentSeo.googleSearchConsoleTag);
  const [robotsDirective, setRobotsDirective] = useState(currentSeo.robotsDirective);
  const [structuredDataEnabled, setStructuredDataEnabled] = useState(currentSeo.structuredDataEnabled);

  const [isSaving, setIsSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    const updatedSeo: SEOSettings = {
      metaTitle,
      metaDescription,
      metaKeywords,
      canonicalUrl,
      ogImageUrl,
      googleAnalyticsId: gaId,
      googleSearchConsoleTag: gscTag,
      robotsDirective,
      structuredDataEnabled,
    };

    await onUpdateSettings({
      ...settings,
      seo: updatedSeo,
    });

    setIsSaving(false);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-black text-gray-900 flex items-center gap-2">
            <Globe className="w-5 h-5 text-[#002f34]" />
            <span>SEO & Webmaster Central Console</span>
          </h3>
          <p className="text-xs text-gray-500">
            Control search engine indexing, on-page meta tags, Google Analytics 4, and Google Search Console verification.
          </p>
        </div>

        <button
          type="submit"
          disabled={isSaving}
          className="px-5 py-2 bg-[#002f34] hover:bg-black disabled:opacity-50 text-[#23e5db] font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5 cursor-pointer transition-all shrink-0"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'Applying SEO...' : 'Save & Publish SEO'}</span>
        </button>
      </div>

      {savedSuccess && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl p-4 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>SEO settings updated successfully! On-page meta tags and webmaster scripts refreshed.</span>
        </div>
      )}

      {/* Google Search Live Simulation Card */}
      <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs">
        <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <Search className="w-3.5 h-3.5 text-[#002f34]" />
          <span>Google Search SERP Preview Snippet</span>
        </h4>
        <div className="p-4 bg-gray-50 rounded-xl border border-gray-200/80 max-w-2xl font-sans">
          <div className="text-[11px] text-gray-600 flex items-center gap-1 mb-1 truncate">
            <span>{canonicalUrl || 'https://olx.in'}</span>
            <span>› classifieds › machinery-and-cars</span>
          </div>
          <div className="text-base font-medium text-[#1a0dab] hover:underline cursor-pointer leading-snug">
            {metaTitle || 'OLX Classifieds India'}
          </div>
          <div className="text-xs text-gray-700 mt-1 line-clamp-2 leading-relaxed">
            {metaDescription || 'Browse verified classified ads, mobile phones, cars, and heavy machinery with buyer protection.'}
          </div>
        </div>
      </div>

      {/* Meta Tags Configuration */}
      <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs space-y-4">
        <h4 className="text-sm font-black text-gray-900 flex items-center gap-2">
          <Search className="w-4 h-4 text-[#002f34]" />
          <span>On-Page Meta & Social Graph Optimization</span>
        </h4>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Global Meta Title (Recommended: 50–60 characters)
          </label>
          <input
            type="text"
            value={metaTitle}
            onChange={(e) => setMetaTitle(e.target.value)}
            required
            className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3.5 py-2 text-xs text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
          />
          <div className="text-[11px] text-gray-400 mt-1 flex justify-between">
            <span>Current: {metaTitle.length} characters</span>
            <span className={metaTitle.length > 60 ? 'text-amber-600' : 'text-emerald-600'}>
              {metaTitle.length <= 60 ? 'Optimal Length' : 'Consider trimming'}
            </span>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Global Meta Description (Recommended: 150–160 characters)
          </label>
          <textarea
            rows={3}
            value={metaDescription}
            onChange={(e) => setMetaDescription(e.target.value)}
            required
            className="w-full bg-gray-50 border border-gray-300 rounded-xl p-3 text-xs text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
          />
          <div className="text-[11px] text-gray-400 mt-1 flex justify-between">
            <span>Current: {metaDescription.length} characters</span>
            <span className={metaDescription.length <= 160 ? 'text-emerald-600' : 'text-amber-600'}>
              {metaDescription.length <= 160 ? 'Optimal Length' : 'Too long for snippet'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Target Search Keywords</label>
            <input
              type="text"
              value={metaKeywords}
              onChange={(e) => setMetaKeywords(e.target.value)}
              placeholder="e.g. olx clone, heavy machinery, tractors, used cars"
              className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3.5 py-2 text-xs text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Canonical URL</label>
            <input
              type="url"
              value={canonicalUrl}
              onChange={(e) => setCanonicalUrl(e.target.value)}
              placeholder="https://olx.in"
              className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3.5 py-2 text-xs text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">OpenGraph Social Share Card Image URL</label>
          <input
            type="url"
            value={ogImageUrl}
            onChange={(e) => setOgImageUrl(e.target.value)}
            placeholder="https://..."
            className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3.5 py-2 text-xs text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
          />
        </div>
      </div>

      {/* Analytics & Search Console Integration */}
      <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs space-y-4">
        <h4 className="text-sm font-black text-gray-900 flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-[#002f34]" />
          <span>Webmaster Verification & Traffic Analytics</span>
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Google Analytics 4 Measurement ID
            </label>
            <input
              type="text"
              value={gaId}
              onChange={(e) => setGaId(e.target.value)}
              placeholder="G-XXXXXXXXXX"
              className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3.5 py-2 text-xs font-mono text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
            />
            <span className="text-[11px] text-gray-400">Tracks marketplace visits, product views, and seller inquiries.</span>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Google Search Console Verification Tag
            </label>
            <input
              type="text"
              value={gscTag}
              onChange={(e) => setGscTag(e.target.value)}
              placeholder="google-site-verification=XXXXXXXX"
              className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3.5 py-2 text-xs font-mono text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
            />
            <span className="text-[11px] text-gray-400">Injected into document &lt;head&gt; for instant domain verification.</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Robots Indexing Directive</label>
            <select
              value={robotsDirective}
              onChange={(e) => setRobotsDirective(e.target.value as any)}
              className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-xs text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
            >
              <option value="index, follow">index, follow (Allow All Search Engines)</option>
              <option value="noindex, follow">noindex, follow (Hide in Search, Follow Links)</option>
              <option value="noindex, nofollow">noindex, nofollow (Strict Private Staging Mode)</option>
            </select>
          </div>

          <div className="flex items-center pt-5">
            <label className="flex items-center gap-2 text-xs font-bold text-gray-800 cursor-pointer">
              <input
                type="checkbox"
                checked={structuredDataEnabled}
                onChange={(e) => setStructuredDataEnabled(e.target.checked)}
                className="w-4 h-4 rounded text-[#002f34] focus:ring-[#002f34]"
              />
              <span className="flex items-center gap-1">
                <Code2 className="w-3.5 h-3.5 text-teal-700" /> Enable Schema.org JSON-LD Structured Data
              </span>
            </label>
          </div>
        </div>
      </div>
    </form>
  );
};
