import React from 'react';
import {
  ShieldAlert,
  Crown,
  Database,
  HelpCircle,
  FileText,
  Mail,
  Briefcase,
  Globe,
  MapPin,
  Lock,
  Phone,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { StaticPage } from '../types';

interface FooterProps {
  staticPages: StaticPage[];
  onOpenStaticPage: (slug: string) => void;
  onOpenAdmin: () => void;
  onOpenSubscription: () => void;
  onExportDatabase?: () => void;
  onLocationSelect: (city: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  staticPages,
  onOpenStaticPage,
  onOpenAdmin,
  onOpenSubscription,
  onLocationSelect,
}) => {
  return (
    <footer className="bg-[#002f34] text-white/80 py-12 mt-16 border-t border-teal-900/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-xs pb-10 border-b border-teal-900/60">
          {/* Col 1: Popular Locations */}
          <div>
            <h4 className="font-bold uppercase tracking-wider text-white mb-3 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#23e5db]" />
              <span>Locations</span>
            </h4>
            <ul className="space-y-2 text-teal-100/70">
              <li>
                <button
                  onClick={() => onLocationSelect('Ludhiana')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Ludhiana, Punjab
                </button>
              </li>
              <li>
                <button
                  onClick={() => onLocationSelect('Mumbai')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Mumbai, Maharashtra
                </button>
              </li>
              <li>
                <button
                  onClick={() => onLocationSelect('New Delhi')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  New Delhi, NCR
                </button>
              </li>
              <li>
                <button
                  onClick={() => onLocationSelect('Bengaluru')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Bengaluru, Karnataka
                </button>
              </li>
              <li>
                <button
                  onClick={() => onLocationSelect('Chandigarh')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Chandigarh Tricity
                </button>
              </li>
            </ul>
          </div>

          {/* Col 2: About & Company */}
          <div>
            <h4 className="font-bold uppercase tracking-wider text-white mb-3 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-[#23e5db]" />
              <span>About OLX</span>
            </h4>
            <ul className="space-y-2 text-teal-100/70">
              <li>
                <button
                  onClick={() => onOpenStaticPage('about-us')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  About OLX Group
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenStaticPage('careers')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Careers & Hiring
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenStaticPage('contact-us')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Contact Us & Support
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenStaticPage('sitemap')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Marketplace Sitemap
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Legal & Trust */}
          <div>
            <h4 className="font-bold uppercase tracking-wider text-white mb-3 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-[#23e5db]" />
              <span>Legal & Policies</span>
            </h4>
            <ul className="space-y-2 text-teal-100/70">
              <li>
                <button
                  onClick={() => onOpenStaticPage('terms-and-conditions')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Terms & Conditions
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenStaticPage('privacy-policy')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Privacy Policy (GDPR / DPDPA)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenStaticPage('help-safety')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Safety & Fraud Protection
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Solutions & Subscriptions */}
          <div>
            <h4 className="font-bold uppercase tracking-wider text-white mb-3 flex items-center gap-1.5">
              <Crown className="w-3.5 h-3.5 text-amber-400" />
              <span>Seller Plans</span>
            </h4>
            <ul className="space-y-2 text-teal-100/70">
              <li>
                <button
                  onClick={onOpenSubscription}
                  className="hover:text-amber-300 transition-colors cursor-pointer text-left font-semibold"
                >
                  Gold Plan (15 Ads)
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenSubscription}
                  className="hover:text-amber-300 transition-colors cursor-pointer text-left font-semibold"
                >
                  Platinum Plan (40 Ads)
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenSubscription}
                  className="hover:text-amber-300 transition-colors cursor-pointer text-left font-semibold"
                >
                  Diamond Plan (Unlimited)
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Security & Administration */}
          <div className="col-span-2 md:col-span-1">
            <h4 className="font-bold uppercase tracking-wider text-white mb-3 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-rose-400" />
              <span>Central Hub</span>
            </h4>
            <ul className="space-y-2 text-teal-100/70">
              <li>
                <button
                  onClick={onOpenAdmin}
                  className="hover:text-rose-300 transition-colors cursor-pointer text-left flex items-center gap-1 text-rose-200 font-bold"
                >
                  <ShieldAlert className="w-3 h-3 text-rose-400" />
                  <span>Admin Access (Restricted)</span>
                </button>
              </li>
              <li className="pt-1 text-[11px] text-teal-300/80">
                Official Support: <br />
                <strong className="text-white">info@techieformation.com</strong>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-teal-200/70">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-black text-[#23e5db] tracking-tighter">OLX</span>
            <span>Free Classifieds in India. Connect with local buyers & sellers.</span>
          </div>
          <div className="text-[11px]">
            © 2026 Techieformation OLX Marketplace. All trademarks & brand names belong to their respective owners.
          </div>
        </div>
      </div>
    </footer>
  );
};
