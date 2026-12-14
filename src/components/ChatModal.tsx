import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Send,
  Image as ImageIcon,
  Paperclip,
  CheckCheck,
  ShieldCheck,
  Sparkles,
  Tag,
  Phone
} from 'lucide-react';
import { Listing, ChatMessage, UserProfile } from '../types';

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  listing: Listing;
  user?: UserProfile;
  currentUser?: UserProfile;
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  onOpenOffer: () => void;
}

export const ChatModal: React.FC<ChatModalProps> = ({
  isOpen,
  onClose,
  listing,
  user: userProp,
  currentUser,
  messages,
  onSendMessage,
  onOpenOffer,
}) => {
  const user = userProp || currentUser;
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedChips = [
    'Hi, is this still available?',
    'Is the price negotiable?',
    'Can I come and see it today?',
    'What is your final price?',
  ];

  const formatPrice = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: listing.currency,
      maximumFractionDigits: 0,
    }).format(val);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  if (!isOpen) return null;

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    onSendMessage(text);
    setInputText('');

    // Simulate realistic seller reply after 1.2s
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
    }, 1400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-white w-full sm:max-w-lg h-[90vh] sm:h-[620px] rounded-t-2xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200 animate-in slide-in-from-bottom-6 sm:zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-4 py-3 bg-[#002f34] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={listing?.seller?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
                alt={listing?.seller?.name || 'Seller'}
                className="w-10 h-10 rounded-full object-cover border border-white/30"
              />
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-[#002f34] rounded-full" />
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <h4 className="font-bold text-sm text-white">{listing?.seller?.name || 'Seller'}</h4>
                {listing?.seller?.verified && (
                  <ShieldCheck className="w-3.5 h-3.5 text-[#23e5db]" />
                )}
              </div>
              <p className="text-[11px] text-teal-200">
                {isTyping ? 'Typing...' : 'Online • Replies in minutes'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-white/80 hover:text-white rounded-full hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Product Context Banner */}
        <div className="px-4 py-2 bg-gray-100 border-b border-gray-200 flex items-center justify-between shrink-0 gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={listing.media[0]?.url}
              alt={listing.title}
              className="w-10 h-10 rounded object-cover border border-gray-300 shrink-0"
            />
            <div className="truncate">
              <p className="text-xs font-bold text-gray-800 truncate">{listing.title}</p>
              <p className="text-xs font-black text-[#002f34]">{formatPrice(listing.price)}</p>
            </div>
          </div>

          <button
            onClick={onOpenOffer}
            className="shrink-0 text-xs font-bold px-2.5 py-1 bg-white hover:bg-teal-50 text-[#002f34] border border-[#002f34] rounded transition-colors flex items-center gap-1"
          >
            <Tag className="w-3 h-3" /> Offer
          </button>
        </div>

        {/* Chat Messages Feed */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#f0f2f5]">
          <div className="text-center my-1">
            <span className="text-[10px] uppercase font-bold text-gray-400 bg-white/70 px-2.5 py-1 rounded-full shadow-2xs">
              Chat initiated today
            </span>
          </div>

          {messages.map((msg) => {
            const isBuyer = msg.sender === 'buyer';
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isBuyer ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm shadow-2xs ${
                    isBuyer
                      ? 'bg-[#002f34] text-white rounded-br-xs'
                      : 'bg-white text-gray-800 border border-gray-200 rounded-bl-xs'
                  }`}
                >
                  <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  <div
                    className={`flex items-center justify-end gap-1 mt-1 text-[10px] ${
                      isBuyer ? 'text-teal-200' : 'text-gray-400'
                    }`}
                  >
                    <span>{msg.timestamp}</span>
                    {isBuyer && <CheckCheck className="w-3.5 h-3.5 text-[#23e5db]" />}
                  </div>
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs text-gray-500 bg-white px-3 py-2 rounded-full border border-gray-200 w-fit shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-teal-600 animate-bounce" />
              <span className="w-2 h-2 rounded-full bg-teal-600 animate-bounce [animation-delay:0.2s]" />
              <span className="w-2 h-2 rounded-full bg-teal-600 animate-bounce [animation-delay:0.4s]" />
              <span className="text-[11px] ml-1">{listing?.seller?.name || 'Seller'} is typing...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Chips Carousel */}
        <div className="px-3 py-2 bg-white border-t border-gray-200 flex items-center gap-2 overflow-x-auto scrollbar-none shrink-0">
          {suggestedChips.map((chip) => (
            <button
              key={chip}
              onClick={() => handleSend(chip)}
              className="shrink-0 text-xs text-[#002f34] bg-teal-50/80 hover:bg-teal-100 border border-teal-200 px-3 py-1.5 rounded-full font-medium transition-colors cursor-pointer"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Message Input Box */}
        <div className="p-3 bg-white border-t border-gray-200 shrink-0 flex items-center gap-2">
          <button
            onClick={() => alert('Photo attachment: You can attach item inspection photos.')}
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors"
            title="Attach Photo"
          >
            <ImageIcon className="w-5 h-5" />
          </button>

          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend(inputText);
              }
            }}
            placeholder="Type your message to seller..."
            className="flex-1 py-2 px-3.5 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#002f34] focus:bg-white transition-all"
          />

          <button
            onClick={() => handleSend(inputText)}
            disabled={!inputText.trim()}
            className="p-2 bg-[#002f34] text-white rounded-full hover:bg-[#003d44] disabled:opacity-40 disabled:hover:bg-[#002f34] transition-all cursor-pointer"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
