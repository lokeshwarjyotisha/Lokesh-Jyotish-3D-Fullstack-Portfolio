import React from 'react';
import { MessageCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { playClickSound, playHoverSound } from '../utils/sound';

export const WhatsAppFloat: React.FC = () => {
  const whatsappUrl = `https://wa.me/${PERSONAL_INFO.whatsapp}?text=Hi%20Lokesh,%20I%20visited%20your%203D%20portfolio!`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={playClickSound}
      onMouseEnter={playHoverSound}
      className="fixed bottom-6 right-6 z-50 group flex items-center gap-2.5 p-3.5 rounded-full bg-gradient-to-r from-red-600 via-rose-600 to-red-500 border border-red-400/50 text-white shadow-2xl shadow-red-600/60 hover:scale-110 active:scale-95 transition-all duration-300"
      title="Chat on WhatsApp"
    >
      <span className="absolute -top-1 -right-1 flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-300 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
      </span>

      <MessageCircle className="w-6 h-6 fill-current stroke-none" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap text-xs font-semibold font-mono pl-1">
        WhatsApp Me
      </span>
    </a>
  );
};
