import React from 'react';
import { useSite } from '../context/SiteContext';
import { Sparkles, MessageCircle, ArrowRight, GraduationCap, Globe2, BookOpenCheck } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { siteConfig, openRegistrationModal, setActivePage } = useSite();

  const whatsappCleanUrl = `https://wa.me/${siteConfig.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(siteConfig.whatsappPrefilledMessage)}`;

  return (
    <section className="relative overflow-hidden bg-slate-900 text-white pt-12 pb-20 lg:pt-16 lg:pb-28">
      {/* Background Subtle Gradient & Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/40 via-slate-900 to-slate-950 pointer-events-none" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 bg-blue-950/80 border border-blue-700/50 text-blue-300 text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-inner">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>CENTRE RUSSO-TOGOLAIS (CRTLCOI) — LOMÉ, TOGO</span>
            </div>

            {/* Main Title */}
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[1.1]">
              <span className="text-white">RUSSE</span>
              <span className="text-red-500">À</span>
              <span className="text-white">LOMÉ</span>
            </h1>

            {/* Slogan */}
            <p className="text-lg sm:text-xl font-heading font-semibold text-amber-300 tracking-wide">
              {siteConfig.slogan}
            </p>

            {/* Main Welcome Description */}
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Bienvenue chez <strong className="text-white">RusseÀLomé</strong>, le Centre Russo-Togolais de Langue, de Culture et d'Orientation Internationale (CRTLCOI). Nous vous accompagnons dans l'apprentissage du russe, la découverte des cultures russophones et la préparation rigoureuse de vos projets d'études et de mobilité internationale.
            </p>

            {/* 3 Main Requested CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 justify-center lg:justify-start">
              {/* Button 1: S'inscrire aux cours */}
              <button
                onClick={() => openRegistrationModal()}
                className="inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-lg hover:shadow-blue-900/50 transition-all active:scale-95"
                id="hero-cta-register"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>S'INSCRIRE AUX COURS</span>
              </button>

              {/* Button 2: WhatsApp */}
              <a
                href={whatsappCleanUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-md hover:shadow-emerald-900/50 transition-all active:scale-95"
                id="hero-cta-whatsapp"
              >
                <MessageCircle className="w-4 h-4" />
                <span>NOUS CONTACTER SUR WHATSAPP</span>
              </a>

              {/* Button 3: Découvrir nos formations */}
              <button
                onClick={() => {
                  setActivePage('formations');
                  const elem = document.getElementById('formations-section');
                  if (elem) elem.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-semibold text-sm px-5 py-3.5 rounded-xl border border-slate-700 transition-all"
                id="hero-cta-discover"
              >
                <span>DÉCOUVRIR NOS FORMATIONS</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Feature Highlights */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-3 text-left">
              <div className="flex items-center gap-2">
                <BookOpenCheck className="w-4 h-4 text-blue-400 shrink-0" />
                <span className="text-xs text-slate-300">Niveaux A1 à B2 & Oral</span>
              </div>
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-xs text-slate-300">Orientation Russie & Biélorussie</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-xs text-slate-300">Centre agréé à Lomé</span>
              </div>
            </div>

          </div>

          {/* Right Image Visual Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Decorative Ring */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-blue-600 via-emerald-600 to-red-600 opacity-30 blur-lg" />

              {/* Main Image Container */}
              <div className="relative rounded-2xl overflow-hidden border border-slate-700 shadow-2xl bg-slate-800">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
                  alt="Étudiants et professeur chez RusseÀLomé CRTLCOI"
                  className="w-full h-[380px] sm:h-[440px] object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                {/* Overlay Card Details */}
                <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-md p-4 rounded-xl border border-slate-700/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                      CRTLCOI Lomé
                    </span>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-full font-medium">
                      Inscriptions Ouvertes 2026
                    </span>
                  </div>
                  <p className="text-xs text-slate-200 font-medium">
                    Formations intensives en langue russe, préparation linguistique pour l'université et accompagnement visa/dossiers.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
