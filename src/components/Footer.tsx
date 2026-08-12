import React from 'react';
import { useSite } from '../context/SiteContext';
import { PageId } from '../types';
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Globe,
  ExternalLink,
  Shield,
  FileText,
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { siteConfig, setActivePage, openRegistrationModal, setIsAdminOpen } = useSite();

  const handleLinkClick = (pageId: PageId) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappCleanUrl = `https://wa.me/${siteConfig.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(siteConfig.whatsappPrefilledMessage)}`;

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand & Mission Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-700 to-red-600 p-0.5 shadow-md">
                <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center font-extrabold text-white text-lg">
                  RL
                </div>
              </div>
              <div>
                <span className="font-heading font-extrabold text-xl tracking-tight text-white">
                  RUSSE<span className="text-red-500">À</span>LOMÉ
                </span>
                <p className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase">
                  {siteConfig.sigle}
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              {siteConfig.institutionalName}
            </p>

            <p className="text-xs text-amber-300/90 italic font-medium bg-slate-900 p-3 rounded-xl border border-slate-800">
              {siteConfig.slogan}
            </p>

            {/* Country Flags */}
            <div className="flex items-center gap-2 pt-1 text-xs text-slate-400">
              <span className="bg-slate-900 px-2.5 py-1 rounded-md border border-slate-800">🇹🇬 Togo</span>
              <span className="bg-slate-900 px-2.5 py-1 rounded-md border border-slate-800">🇷🇺 Russie</span>
              <span className="bg-slate-900 px-2.5 py-1 rounded-md border border-slate-800">🇧🇾 Biélorussie</span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-4">
            <h3 className="font-heading font-bold text-sm text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              Navigation Rapide
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => handleLinkClick('home')}
                  className="hover:text-blue-400 transition-colors"
                >
                  Accueil
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('about')}
                  className="hover:text-blue-400 transition-colors"
                >
                  À Propos du CRTLCOI
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('formations')}
                  className="hover:text-blue-400 transition-colors"
                >
                  Cours & Formations de Russe
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('studies')}
                  className="hover:text-blue-400 transition-colors"
                >
                  Études en Russie & Biélorussie
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('services')}
                  className="hover:text-blue-400 transition-colors"
                >
                  Nos Services & Traduction
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('culture')}
                  className="hover:text-blue-400 transition-colors"
                >
                  Culture Russophone
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('news')}
                  className="hover:text-blue-400 transition-colors"
                >
                  Actualités & Articles
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h3 className="font-heading font-bold text-sm text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              Coordonnées
            </h3>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>{siteConfig.location}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`tel:${siteConfig.phone}`} className="hover:text-white transition-colors">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={whatsappCleanUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors"
                >
                  WhatsApp: {siteConfig.whatsappNumber}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-red-400 shrink-0" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-white transition-colors">
                  {siteConfig.email}
                </a>
              </li>
            </ul>

            {/* Quick Action Buttons */}
            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => openRegistrationModal()}
                className="w-full text-center bg-blue-700 hover:bg-blue-600 text-white font-bold text-xs py-2.5 px-3 rounded-lg transition-colors"
              >
                Inscrivez-vous en Ligne
              </button>
              <a
                href={whatsappCleanUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs py-2.5 px-3 rounded-lg transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Discussion WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Social Media & Google Forms Direct Link */}
          <div className="space-y-4">
            <h3 className="font-heading font-bold text-sm text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              Réseaux Sociaux
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Suivez RusseÀLomé sur nos plateformes pour ne rien manquer des nouvelles sessions et événements culturels.
            </p>

            <div className="flex items-center gap-2 flex-wrap">
              {siteConfig.facebookUrl && (
                <a
                  href={siteConfig.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-900 hover:bg-blue-800 text-slate-300 hover:text-white text-xs px-3 py-2 rounded-lg border border-slate-800 transition-colors"
                >
                  Facebook
                </a>
              )}
              {siteConfig.instagramUrl && (
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-900 hover:bg-pink-800 text-slate-300 hover:text-white text-xs px-3 py-2 rounded-lg border border-slate-800 transition-colors"
                >
                  Instagram
                </a>
              )}
              {siteConfig.tiktokUrl && (
                <a
                  href={siteConfig.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white text-xs px-3 py-2 rounded-lg border border-slate-800 transition-colors"
                >
                  TikTok
                </a>
              )}
              {siteConfig.telegramUrl && (
                <a
                  href={siteConfig.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-900 hover:bg-sky-800 text-slate-300 hover:text-white text-xs px-3 py-2 rounded-lg border border-slate-800 transition-colors"
                >
                  Telegram
                </a>
              )}
            </div>

            {/* Google Forms Badge */}
            <div className="pt-2">
              <a
                href={siteConfig.googleFormsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs text-amber-400 hover:text-amber-300 font-medium underline underline-offset-4"
              >
                <span>Accéder au Google Forms officiel</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal bar */}
        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 RusseÀLomé – CRTLCOI. Tous droits réservés.</p>

          <div className="flex items-center gap-6 flex-wrap justify-center">
            <button
              onClick={() => handleLinkClick('privacy')}
              className="hover:text-slate-200 transition-colors flex items-center gap-1"
            >
              <Shield className="w-3 h-3" />
              <span>Politique de Confidentialité</span>
            </button>
            <button
              onClick={() => handleLinkClick('terms')}
              className="hover:text-slate-200 transition-colors flex items-center gap-1"
            >
              <FileText className="w-3 h-3" />
              <span>Conditions d'Utilisation</span>
            </button>
            <button
              onClick={() => handleLinkClick('legal')}
              className="hover:text-slate-200 transition-colors flex items-center gap-1"
            >
              <Globe className="w-3 h-3" />
              <span>Mentions Légales</span>
            </button>
            <button
              onClick={() => setIsAdminOpen(true)}
              className="text-slate-600 hover:text-slate-400 transition-colors"
            >
              • Mode Admin
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
