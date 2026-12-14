import React, { useState } from 'react';
import { MapPin, Navigation, ZoomIn, ZoomOut, ShieldAlert, Compass } from 'lucide-react';
import { ListingLocation } from '../types';

interface LocationMapProps {
  location: ListingLocation;
}

export const LocationMap: React.FC<LocationMapProps> = ({ location }) => {
  const [zoom, setZoom] = useState(14);

  const handleDirections = () => {
    const query = encodeURIComponent(`${location.area}, ${location.city}, ${location.state}`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5 md:p-6 shadow-2xs">
      <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-[#002f34]" />
          <h2 className="text-lg font-bold text-gray-900">Listing Location</h2>
        </div>
        <button
          onClick={handleDirections}
          className="text-xs font-bold text-[#002f34] hover:text-teal-700 flex items-center gap-1.5 px-3 py-1 bg-teal-50 border border-teal-200 rounded cursor-pointer transition-colors"
        >
          <Navigation className="w-3.5 h-3.5" />
          Get Directions
        </button>
      </div>

      <p className="text-sm font-semibold text-gray-800 mb-3">
        {location.area}, {location.city}, {location.state} {location.pincode ? `— ${location.pincode}` : ''}
      </p>

      {/* Interactive Map Visualizer */}
      <div className="relative w-full h-56 sm:h-64 rounded-lg overflow-hidden border border-gray-200 bg-[#e8ecef] select-none">
        {/* SVG Styled Vector Map Background */}
        <svg
          className="w-full h-full object-cover"
          viewBox="0 0 800 400"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="100%" height="100%" fill="#e5ece8" />
          {/* Parks & Greenery */}
          <path d="M50 80 Q140 30 200 110 T320 90 L290 200 L120 180 Z" fill="#d4e8d8" opacity="0.8" />
          <path d="M520 220 Q610 180 690 250 T760 320 L620 370 Z" fill="#d4e8d8" opacity="0.8" />
          {/* Waterway / Canal */}
          <path
            d="M0 260 C 220 280, 360 210, 540 240 S 720 290, 800 270"
            fill="none"
            stroke="#bfe3f2"
            strokeWidth="28"
          />
          {/* Road Grid */}
          <path
            d="M0 120 H800 M0 200 H800 M0 310 H800 M180 0 V400 M380 0 V400 M560 0 V400 M680 0 V400"
            stroke="#ffffff"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M40 0 L760 400 M780 40 L20 380"
            stroke="#f9f3cf"
            strokeWidth="9"
          />
          {/* Secondary streets */}
          <path
            d="M80 60 H340 M220 120 V280 M440 80 H720 M600 160 V340"
            stroke="#ffffff"
            strokeWidth="3.5"
            strokeDasharray="6 4"
          />
        </svg>

        {/* Approximate Radius Circle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
          <div className="w-36 h-36 rounded-full bg-[#00a49f]/15 border-2 border-dashed border-[#002f34]/40 animate-pulse flex items-center justify-center">
            <span className="text-[10px] font-bold text-[#002f34] bg-white/90 px-2 py-0.5 rounded shadow-xs">
              ~500m vicinity
            </span>
          </div>
        </div>

        {/* Center Pin Marker */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -mt-4 flex flex-col items-center pointer-events-none">
          <div className="p-2 bg-[#002f34] text-white rounded-full shadow-lg ring-4 ring-white">
            <MapPin className="w-5 h-5 text-[#23e5db] fill-current" />
          </div>
          <div className="w-2 h-2 bg-[#002f34] rotate-45 -mt-1" />
        </div>

        {/* Zoom Controls Overlay */}
        <div className="absolute bottom-3 right-3 flex flex-col bg-white rounded shadow border border-gray-200 overflow-hidden">
          <button
            onClick={() => setZoom((z) => Math.min(z + 1, 18))}
            className="p-2 hover:bg-gray-100 text-gray-700 transition-colors border-b border-gray-200"
            aria-label="Zoom in"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => setZoom((z) => Math.max(z - 1, 10))}
            className="p-2 hover:bg-gray-100 text-gray-700 transition-colors"
            aria-label="Zoom out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
        </div>

        {/* Compass indicator */}
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded shadow-xs text-xs font-semibold text-gray-700 flex items-center gap-1.5 border border-gray-200">
          <Compass className="w-3.5 h-3.5 text-teal-600" />
          <span>Zoom: {zoom}x</span>
        </div>
      </div>

      {/* Privacy Notice */}
      <div className="mt-3.5 flex items-start gap-2 text-xs text-gray-500 bg-gray-50 p-2.5 rounded border border-gray-200">
        <ShieldAlert className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
        <span>
          <strong>Buyer & Seller Safety:</strong> Exact residential address is kept confidential for privacy. Mutual meetup locations can be coordinated via direct chat.
        </span>
      </div>
    </div>
  );
};
