import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';
import { PageId } from '../types';
import {
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  QrCode,
  Settings,
  Sparkles,
  MessageCircle,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    activePage,
    setActivePage,
    siteConfig,
    openRegistrationModal,
    openQrModal,
    setIsAdminOpen,
  } = useSite();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: 'ACCUEIL' },
    { id: 'about', label: 'À PROPOS' },
    { id: 'formations', label: 'FORMATIONS' },
    { id: 'studies', label: 'ÉTUDES' },
    { id: 'services', label: 'SERVICES' },
    { id: 'culture', label: 'CULTURE' },
    { id: 'news', label: 'ACTUALITÉS' },
    { id: 'registration', label: 'INSCRIPTION' },
    { id: 'contact', label: 'CONTACT' },
  ];

  const handleNavClick = (id: PageId) => {
    setActivePage(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-xs border-b border-slate-200">
      {/* Top Banner with Contact Info & Flags */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-start">
            <span className="flex items-center gap-1.5 text-slate-200">
              <MapPin className="w-3.5 h-3.5 text-blue-400" />
              {siteConfig.location}
            </span>
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              {siteConfig.phone}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="hidden md:flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-red-400" />
              {siteConfig.email}
            </a>
          </div>

          <div className="flex items-center gap-3">
            {/* Country Flags Indicator */}
            <div className="flex items-center gap-1.5 text-[11px] bg-slate-800 px-2.5 py-0.5 rounded-full text-slate-200">
              <span>🇹🇬 Togo</span>
              <span className="text-slate-500">•</span>
              <span>🇷🇺 Russie</span>
              <span className="text-slate-500">•</span>
              <span>🇧🇾 Biélorussie</span>
            </div>

            {/* Quick Admin Toggle Button */}
            <button
              onClick={() => setIsAdminOpen(true)}
              className="flex items-center gap-1 text-[11px] text-amber-400 hover:text-amber-300 bg-amber-950/40 px-2 py-0.5 rounded-md border border-amber-800/50 transition-colors"
              title="Interface Administrateur (Modifier les contenus)"
              id="admin-settings-button"
            >
              <Settings className="w-3 h-3" />
              <span>Admin</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between">
          {/* Brand Logo & Name */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left group focus:outline-none"
            id="brand-logo-button"
          >
            <div className="relative w-11 h-11 rounded-xl bg-gradient-to-tr from-blue-900 via-blue-700 to-red-600 p-0.5 shadow-md group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center font-bold text-blue-950 text-xl font-heading">
                R<span className="text-red-600">L</span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-heading font-extrabold text-xl sm:text-2xl tracking-tight text-blue-950">
                  RUSSE<span className="text-red-600">À</span>LOMÉ
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-slate-500 font-medium leading-none tracking-tight">
                CRTLCOI — Centre Russo-Togolais
              </p>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-1.5 text-xs font-semibold tracking-wide rounded-lg transition-all ${
                  activePage === item.id
                    ? 'bg-blue-50 text-blue-900 border border-blue-200/80 shadow-xs'
                    : 'text-slate-600 hover:text-blue-900 hover:bg-slate-100'
                }`}
                id={`nav-link-${item.id}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center gap-2">
            {/* QR Code Modal Launcher */}
            <button
              onClick={openQrModal}
              className="p-2 text-slate-600 hover:text-blue-900 hover:bg-slate-100 rounded-lg transition-colors border border-slate-200"
              title="Afficher & Générer les QR Codes"
              id="qr-code-launcher-button"
            >
              <QrCode className="w-5 h-5" />
            </button>

            {/* Primary S'Inscrire Button */}
            <button
              onClick={() => openRegistrationModal()}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-700 to-blue-900 hover:from-blue-800 hover:to-blue-950 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-sm hover:shadow transition-all transform active:scale-95"
              id="navbar-cta-register"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>S'INSCRIRE MAINTENANT</span>
            </button>
          </div>

          {/* Mobile Hamburger Toggle Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={openQrModal}
              className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
              title="QR Code"
            >
              <QrCode className="w-5 h-5" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-blue-900 hover:bg-slate-100 rounded-lg focus:outline-none"
              aria-label="Toggle menu"
              id="mobile-menu-toggle-button"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3 shadow-lg">
          <div className="grid grid-cols-2 gap-2 pt-2 pb-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left px-3 py-2.5 rounded-lg text-xs font-bold tracking-wide transition-colors ${
                  activePage === item.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-100 space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openRegistrationModal();
              }}
              className="w-full flex items-center justify-center gap-2 bg-blue-700 text-white font-bold text-sm py-3 rounded-xl shadow-md"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>🚀 S'INSCRIRE MAINTENANT</span>
            </button>

            <a
              href={`https://wa.me/${siteConfig.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(siteConfig.whatsappPrefilledMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 text-white font-bold text-sm py-3 rounded-xl shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              <span>CONTACTER SUR WHATSAPP</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
