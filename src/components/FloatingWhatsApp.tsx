import React from 'react';
import { useSite } from '../context/SiteContext';
import { MessageCircle } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  const { siteConfig } = useSite();

  const cleanNum = siteConfig.whatsappNumber.replace(/[^0-9]/g, '');
  const url = `https://wa.me/${cleanNum}?text=${encodeURIComponent(siteConfig.whatsappPrefilledMessage)}`;

  return (
    <aside aria-label="WhatsApp Chat" className="fixed bottom-6 right-6 z-40 flex items-center gap-2 group">
      {/* Tooltip on hover */}
      <div className="hidden md:block bg-slate-900 text-white text-xs font-bold py-2 px-3.5 rounded-xl shadow-lg border border-slate-700 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        Besoin d'aide ? Écrivez-nous sur WhatsApp
      </div>

      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter RusseÀLomé sur WhatsApp"
        className="relative bg-emerald-500 hover:bg-emerald-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform group-hover:scale-110 active:scale-95 flex items-center justify-center border-2 border-white"
        id="floating-whatsapp-button"
      >
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-400"></span>
        </span>
        <MessageCircle className="w-7 h-7 fill-white stroke-emerald-500" />
      </a>
    </aside>
  );
};
