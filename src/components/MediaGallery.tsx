import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
  Play,
  Image as ImageIcon,
  RotateCcw
} from 'lucide-react';
import { MediaItem } from '../types';

interface MediaGalleryProps {
  media: MediaItem[];
  title: string;
  onTrackEvent?: (name: string, payload: Record<string, unknown>) => void;
}

export const MediaGallery: React.FC<MediaGalleryProps> = ({
  media,
  title,
  onTrackEvent,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);

  // Safe fallback if media is empty
  const items = media && media.length > 0 ? media : [
    {
      id: 'placeholder',
      type: 'image' as const,
      url: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=1000&q=80',
      caption: 'Product Photo Available on Request',
    }
  ];

  const currentItem = items[currentIndex] || items[0];

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const next = (currentIndex + 1) % items.length;
    setCurrentIndex(next);
    setZoomLevel(1);
    setIsPlayingVideo(false);
    onTrackEvent?.('Image viewed', { index: next + 1, total: items.length });
  };

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const prev = (currentIndex - 1 + items.length) % items.length;
    setCurrentIndex(prev);
    setZoomLevel(1);
    setIsPlayingVideo(false);
    onTrackEvent?.('Image viewed', { index: prev + 1, total: items.length });
  };

  const handleOpenFullscreen = () => {
    setIsFullscreen(true);
    setZoomLevel(1);
    onTrackEvent?.('Image gallery opened', {
      index: currentIndex + 1,
      total: items.length,
      itemType: currentItem.type,
    });
  };

  const handleCloseFullscreen = () => {
    setIsFullscreen(false);
    setZoomLevel(1);
    setIsPlayingVideo(false);
  };

  const handleZoomIn = () => setZoomLevel((z) => Math.min(z + 0.5, 3));
  const handleZoomOut = () => setZoomLevel((z) => Math.max(z - 0.5, 1));
  const handleResetZoom = () => setZoomLevel(1);

  // Mobile swipe gestures
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 50) {
      handleNext();
    } else if (diff < -50) {
      handlePrev();
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isFullscreen) return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape') handleCloseFullscreen();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen, currentIndex, items.length]);

  return (
    <div className="w-full bg-black rounded-lg overflow-hidden border border-gray-200">
      {/* Primary Media Display */}
      <div
        id="pdp-primary-media-container"
        className="relative w-full aspect-4/3 sm:aspect-16/10 md:aspect-16/10 bg-[#0a0f12] flex items-center justify-center select-none overflow-hidden cursor-pointer group"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onClick={handleOpenFullscreen}
      >
        {currentItem.type === 'video' ? (
          isPlayingVideo ? (
            <video
              src={currentItem.url}
              controls
              autoPlay
              className="w-full h-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <div className="relative w-full h-full flex items-center justify-center">
              <img
                src={currentItem.thumbnailUrl || currentItem.url}
                alt={title}
                className="w-full h-full object-contain"
              />
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  setIsPlayingVideo(true);
                }}
                className="absolute w-16 h-16 rounded-full bg-white/90 text-[#002f34] flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer"
              >
                <Play className="w-7 h-7 fill-current ml-1" />
              </div>
              <span className="absolute bottom-4 left-4 bg-black/75 text-white text-xs px-2.5 py-1 rounded font-medium flex items-center gap-1.5 backdrop-blur-xs">
                <Play className="w-3.5 h-3.5" /> Video Walkaround
              </span>
            </div>
          )
        ) : (
          <img
            src={currentItem.url}
            alt={currentItem.caption || `${title} - Image ${currentIndex + 1}`}
            className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-[1.01]"
            loading="eager"
          />
        )}

        {/* Navigation Arrows */}
        {items.length > 1 && (
          <>
            <button
              id="btn-gallery-prev"
              onClick={handlePrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-black/60 hover:bg-black/80 text-white rounded-full transition-all opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              id="btn-gallery-next"
              onClick={handleNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-black/60 hover:bg-black/80 text-white rounded-full transition-all opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}

        {/* Counter Badge */}
        <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-xs text-white text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
          <ImageIcon className="w-3.5 h-3.5" />
          <span>{currentIndex + 1} / {items.length}</span>
        </div>

        {/* Expand / Fullscreen Button */}
        <button
          id="btn-gallery-fullscreen"
          onClick={(e) => {
            e.stopPropagation();
            handleOpenFullscreen();
          }}
          className="absolute top-3 right-3 p-2 bg-black/70 hover:bg-black/90 text-white rounded-full backdrop-blur-xs transition-colors"
          title="Fullscreen view"
        >
          <Maximize2 className="w-4 h-4" />
        </button>

        {/* Caption bar */}
        {currentItem.caption && (
          <div className="absolute bottom-0 inset-x-0 bg-linear-to-t from-black/80 via-black/40 to-transparent p-3 pt-6 text-xs text-gray-200 text-center truncate">
            {currentItem.caption}
          </div>
        )}
      </div>

      {/* Thumbnail Bar */}
      {items.length > 1 && (
        <div className="bg-[#111619] p-2.5 flex items-center gap-2 overflow-x-auto scrollbar-thin border-t border-gray-800">
          {items.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentIndex(idx);
                setIsPlayingVideo(false);
                onTrackEvent?.('Image viewed', { index: idx + 1, total: items.length });
              }}
              className={`relative shrink-0 w-16 h-12 rounded overflow-hidden border-2 transition-all ${
                currentIndex === idx
                  ? 'border-[#23e5db] scale-105 opacity-100 ring-2 ring-[#23e5db]/30'
                  : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={item.type === 'video' ? (item.thumbnailUrl || item.url) : item.url}
                alt={`Thumbnail ${idx + 1}`}
                className="w-full h-full object-cover"
              />
              {item.type === 'video' && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <Play className="w-3.5 h-3.5 text-white fill-current" />
                </div>
              )}
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      {isFullscreen && (
        <div
          id="pdp-fullscreen-modal"
          className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between select-none"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-black/60 text-white z-10">
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold">
                {currentIndex + 1} of {items.length}
              </span>
              <span className="hidden sm:inline text-xs text-gray-400 truncate max-w-md">
                {currentItem.caption || title}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {currentItem.type === 'image' && (
                <>
                  <button
                    onClick={handleZoomOut}
                    disabled={zoomLevel <= 1}
                    className="p-2 text-gray-300 hover:text-white disabled:opacity-30 rounded-full hover:bg-white/10"
                    title="Zoom Out"
                  >
                    <ZoomOut className="w-5 h-5" />
                  </button>
                  <span className="text-xs text-gray-300 w-10 text-center font-mono">
                    {Math.round(zoomLevel * 100)}%
                  </span>
                  <button
                    onClick={handleZoomIn}
                    disabled={zoomLevel >= 3}
                    className="p-2 text-gray-300 hover:text-white disabled:opacity-30 rounded-full hover:bg-white/10"
                    title="Zoom In"
                  >
                    <ZoomIn className="w-5 h-5" />
                  </button>
                  {zoomLevel > 1 && (
                    <button
                      onClick={handleResetZoom}
                      className="p-2 text-gray-300 hover:text-white rounded-full hover:bg-white/10"
                      title="Reset Zoom"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  )}
                </>
              )}

              <button
                id="btn-close-fullscreen"
                onClick={handleCloseFullscreen}
                className="p-2 text-gray-300 hover:text-white rounded-full hover:bg-white/10 ml-2"
                title="Close (Esc)"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Main Fullscreen Stage */}
          <div className="relative flex-1 flex items-center justify-center p-4 overflow-hidden">
            {currentItem.type === 'video' ? (
              <video
                src={currentItem.url}
                controls
                autoPlay
                className="max-h-[85vh] max-w-full rounded"
              />
            ) : (
              <div
                className="transition-transform duration-150 ease-out max-h-full max-w-full flex items-center justify-center"
                style={{ transform: `scale(${zoomLevel})` }}
              >
                <img
                  src={currentItem.url}
                  alt={currentItem.caption || title}
                  className="max-h-[85vh] max-w-full object-contain rounded shadow-2xl pointer-events-none"
                />
              </div>
            )}

            {/* Prev/Next overlay controls */}
            {items.length > 1 && (
              <>
                <button
                  onClick={handlePrev}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/60 hover:bg-black/90 text-white rounded-full"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-8 h-8" />
                </button>
                <button
                  onClick={handleNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/60 hover:bg-black/90 text-white rounded-full"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-8 h-8" />
                </button>
              </>
            )}
          </div>

          {/* Bottom Thumbnails Strip in Lightbox */}
          {items.length > 1 && (
            <div className="p-3 bg-black/60 flex items-center justify-center gap-2 overflow-x-auto">
              {items.map((it, i) => (
                <button
                  key={it.id}
                  onClick={() => {
                    setCurrentIndex(i);
                    setZoomLevel(1);
                  }}
                  className={`w-14 h-10 rounded overflow-hidden border-2 transition-all ${
                    currentIndex === i ? 'border-[#23e5db] scale-105' : 'border-transparent opacity-50'
                  }`}
                >
                  <img
                    src={it.type === 'video' ? (it.thumbnailUrl || it.url) : it.url}
                    alt="thumbnail"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
