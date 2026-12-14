import { StaticPage, CategoryItem } from '../types';

export const DEFAULT_STATIC_PAGES: StaticPage[] = [
  {
    id: 'page_about',
    slug: 'about-us',
    title: 'About OLX Classifieds & Techieformation',
    metaDescription: 'Discover the story behind India’s premier marketplace connecting local buyers and verified sellers.',
    lastUpdated: '2026-09-15',
    published: true,
    icon: 'info',
    content: `## Welcome to OLX Classifieds Marketplace

OLX Classifieds is India's premier digital marketplace connecting millions of local buyers, verified sellers, independent traders, and industrial machinery suppliers across 500+ cities.

### Our Mission
To unlock the hidden economic value in pre-owned goods, vehicles, industrial machinery, and real estate, empowering individuals and businesses with trust, security, and transparent transactions.

### Key Highlights
- **100% Verified Sellers & KYC Compliance**: Stringent identity and business document checks.
- **Dedicated Machinery & Heavy Equipment Hub**: Direct deals on excavators, farm tractors, CNC machinery, and industrial gear with zero middlemen.
- **Enterprise Subscription Tiers**: Gold, Platinum, and Diamond dealer packages with priority leads and verified storefronts.
- **Multi-Gateway Payment Processing**: Integrated with UPI, Razorpay, and Stripe for seamless escrow and listing boost activations.

For corporate inquiries or partnerships, reach out to **info@techieformation.com**.`,
  },
  {
    id: 'page_terms',
    slug: 'terms-and-conditions',
    title: 'Terms of Service & Marketplace Guidelines',
    metaDescription: 'Official rules, conditions, and agreements for posting listings and transacting on OLX.',
    lastUpdated: '2026-09-12',
    published: true,
    icon: 'file-text',
    content: `## Terms & Conditions of Use

*Effective Date: September 2026*

### 1. Acceptance of Terms
By creating an account (Customer, Seller, or Dealer) or utilizing our marketplace services, you agree to adhere to these Terms & Conditions.

### 2. User Accounts & KYC Verification
- Users must provide accurate, current, and verifiable information.
- Sellers posting high-value items, commercial vehicles, or heavy machinery are subject to KYC verification (PAN/GST/Aadhaar/Business License).
- Any fraudulent or misrepresented documents will lead to immediate account suspension.

### 3. Listing Policies & Prohibited Items
- All listings must represent real, legally owned goods currently in the seller's possession.
- Unsolicited, hazardous, counterfeit, or prohibited materials are strictly banned.
- All machinery listings must disclose accurate working hours, service records, and mechanical condition.

### 4. Subscription & Boost Payments
- Subscription upgrades (Gold, Platinum, Diamond) are activated immediately upon payment receipt.
- Admin reviews and payment gateways process all transactions securely according to RBI guidelines.`,
  },
  {
    id: 'page_privacy',
    slug: 'privacy-policy',
    title: 'Privacy Policy & Data Security',
    metaDescription: 'How we collect, safeguard, and process your personal and business data securely.',
    lastUpdated: '2026-09-10',
    published: true,
    icon: 'shield',
    content: `## Privacy & Data Protection Policy

Your trust and privacy are paramount. We follow industry best practices and legal standards to protect your sensitive personal and financial data.

### 1. Information We Collect
- **Profile Data**: Full name, telephone number, verified email address, and optional business details.
- **KYC Verification Data**: Encrypted storage of business registration, GSTIN, PAN, and identity proofs for authorized sellers.
- **Transaction Logs**: Invoice records, transaction identifiers, and chosen payment gateways (card details are never stored on our servers).

### 2. Communication Privacy
Buyer-seller chat conversations and offer negotiations are protected with end-to-end transport layer security (TLS 1.3). We do not share your private contact information with third-party advertisers.

### 3. Account Deletion & Data Rights
Users may edit their profiles, request data export, or delete accounts at any time through their respective dashboard consoles.`,
  },
  {
    id: 'page_safety',
    slug: 'safety-tips',
    title: 'Safety Tips & Scam Prevention',
    metaDescription: 'Essential recommendations for conducting safe in-person inspections and fraud-free transactions.',
    lastUpdated: '2026-09-14',
    published: true,
    icon: 'alert-triangle',
    content: `## Safe Trading & Fraud Prevention Guidelines

Follow these safety principles whenever dealing with buyers or sellers:

### Safe Deal Checklist:
1. **Meet in Well-Lit Public Places**: Never invite unknown parties to isolated locations. Use shopping malls, bank lobbies, or verified dealer showrooms.
2. **Inspect Before You Pay**: Always physically test electronic devices, mobile batteries, or machinery operation before releasing funds.
3. **Beware of Fake UPI QR Codes**: Never scan a QR code or enter your UPI PIN to "receive" money. UPI PIN is only needed to send money.
4. **Verify Seller KYC**: Look for the **Verified Seller** badge and check the dealer's business address on high-ticket equipment.
5. **Report Suspicious Ads**: Use the "Report Listing" button to immediately flag low-priced scams or suspicious communication.`,
  },
  {
    id: 'page_faq',
    slug: 'help-faq',
    title: 'Frequently Asked Questions & Support',
    metaDescription: 'Answers to common questions regarding posting ads, subscription plans, and KYC approvals.',
    lastUpdated: '2026-09-16',
    published: true,
    icon: 'help-circle',
    content: `## Frequently Asked Questions (FAQ)

### How do I become a Verified Seller?
1. Register or switch to a **Seller Account**.
2. Navigate to your **Seller Dashboard** and open the **KYC Verification** tab.
3. Submit your PAN/Aadhaar or GST business registration.
4. Our compliance team verifies details within 24 hours to award the **Verified Seller** badge.

### What are the benefits of Subscription Plans?
- **Gold Plan**: 15 Active ads, 3 featured homepage boosts, verified badge.
- **Platinum Plan**: 40 Active ads, 10 featured boosts, WhatsApp call button, dedicated digital storefront.
- **Diamond Plan**: Unlimited ads, 30 VIP featured placements, daily automated bumping, zero transaction fee.

### How do I post Heavy Machinery or Farm Equipment?
Choose the **Industrial Machines & Heavy Equipment** category. You can upload up to 20 photos, add a YouTube video walkaround link, and specify technical specifications like horsepower, operating hours, and year of manufacturing.`,
  },
  {
    id: 'page_contact',
    slug: 'contact-support',
    title: 'Contact Support & Corporate Office',
    metaDescription: 'Get in touch with customer support, dealer relationship managers, or platform administrators.',
    lastUpdated: '2026-09-16',
    published: true,
    icon: 'phone',
    content: `## Contact Customer Support & Business Inquiries

We are here to assist you 7 days a week from 9:00 AM to 8:00 PM IST.

### Direct Contact Channels:
- **Administrator Email**: info@techieformation.com
- **Customer Helpline**: +91 1800-103-3333 (Toll Free)
- **WhatsApp Support**: +91 98140 12345
- **Headquarters**: Techieformation Tower, Sector 62, Noida, Uttar Pradesh, India - 201309

For urgent assistance regarding suspicious accounts or payment dispute inquiries, please mention your Invoice Number or Listing ID.`,
  },
];

export const DEFAULT_CATEGORIES: CategoryItem[] = [
  {
    id: 'cat_machines',
    name: 'Industrial Machines & Heavy Equipment',
    slug: 'heavy-machines',
    icon: 'cogs',
    description: 'Earthmovers, farm tractors, CNC tools, diesel generators, and industrial machinery.',
    subcategories: [
      'Heavy Construction Machinery (JCB, Excavators, Cranes)',
      'Agricultural & Farm Equipment (Tractors, Harvesters)',
      'CNC, Lathe & Metalworking Machines',
      'Industrial Generators & Power Backup (DG Sets)',
      'Packaging, Printing & Food Processing Units',
      'Mining, Drilling & Concrete Mixers',
      'Commercial Tools, Hardware & Compressors',
    ],
    isMachineCategory: true,
    featured: true,
    active: true,
  },
  {
    id: 'cat_mobiles',
    name: 'Mobiles & Tablets',
    slug: 'mobiles',
    icon: 'smartphone',
    description: 'Smartphones, iPhones, tablets, smartwatches, and verified original accessories.',
    subcategories: ['Mobile Phones', 'Tablets & iPads', 'Smartwatches', 'Mobile Accessories'],
    isMachineCategory: false,
    featured: true,
    active: true,
  },
  {
    id: 'cat_cars',
    name: 'Cars & Commercial Vehicles',
    slug: 'cars',
    icon: 'car',
    description: 'Certified used cars, SUVs, pickup trucks, and commercial transport vehicles.',
    subcategories: ['Cars (Sedans & SUVs)', 'Commercial Transport Trucks', 'Pickup Vans', 'Spare Parts'],
    isMachineCategory: false,
    featured: true,
    active: true,
  },
  {
    id: 'cat_electronics',
    name: 'Electronics & Appliances',
    slug: 'electronics',
    icon: 'tv',
    description: 'Laptops, gaming consoles, home theatres, refrigerators, and AC units.',
    subcategories: ['Laptops & Computers', 'TV, Audio & Video', 'Kitchen Appliances', 'Cameras & Optics'],
    isMachineCategory: false,
    featured: true,
    active: true,
  },
  {
    id: 'cat_properties',
    name: 'Real Estate & Properties',
    slug: 'properties',
    icon: 'building',
    description: 'Apartments, independent villas, commercial shops, and industrial plots for sale/rent.',
    subcategories: ['For Sale: Houses & Apartments', 'For Rent: Houses & Flats', 'Commercial Shops & Offices', 'Industrial Land & Plots'],
    isMachineCategory: false,
    featured: true,
    active: true,
  },
  {
    id: 'cat_bikes',
    name: 'Bikes & Two Wheelers',
    slug: 'bikes',
    icon: 'bike',
    description: 'Motorcycles, sports bikes, scooters, and electric two wheelers.',
    subcategories: ['Motorcycles', 'Scooters', 'Electric Bikes', 'Riding Gear & Helmets'],
    isMachineCategory: false,
    featured: true,
    active: true,
  },
  {
    id: 'cat_furniture',
    name: 'Furniture & Home Decor',
    slug: 'furniture',
    icon: 'sofa',
    description: 'Sofa sets, wooden beds, dining tables, and office workstations.',
    subcategories: ['Sofa & Dining Sets', 'Beds & Wardrobes', 'Office Furniture', 'Home Decor'],
    isMachineCategory: false,
    featured: false,
    active: true,
  },
];
