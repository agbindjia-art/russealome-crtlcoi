import React from 'react';
import { useSite } from '../context/SiteContext';
import { QRCodeSVG } from 'qrcode.react';
import { ExternalLink, Sparkles, QrCode, FileText, CheckCircle2 } from 'lucide-react';

export const RegistrationSection: React.FC = () => {
  const { siteConfig, openRegistrationModal, openQrModal } = useSite();

  return (
    <section id="registration-section" className="py-16 lg:py-24 bg-slate-900 text-white border-b border-slate-800 relative overflow-hidden">
      
      {/* Background Subtle Gradient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/30 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-amber-300 bg-amber-950/80 border border-amber-800/60 px-3 py-1 rounded-full uppercase tracking-wider">
            Procédure d'Inscription 2026
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            « Inscrivez-vous dès maintenant »
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Vous souhaitez apprendre le russe ou préparer un projet d'études dans un pays russophone ? Remplissez notre formulaire d'inscription en ligne. Notre équipe vous contactera rapidement.
          </p>
        </div>

        {/* 2 Options Cards Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* OPTION 1: Google Forms Direct Link / Interactive Form Modal */}
          <div className="bg-slate-800/90 rounded-3xl p-8 border border-slate-700 shadow-xl space-y-6 flex flex-col justify-between hover:border-blue-500 transition-colors">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 bg-blue-900/80 border border-blue-700/60 text-blue-300 text-xs font-bold px-3 py-1 rounded-lg">
                <FileText className="w-4 h-4 text-blue-400" />
                <span>OPTION 1 — FORMULAIRE EN LIGNE</span>
              </div>

              <h3 className="font-heading font-extrabold text-2xl text-white">
                Remplir le Formulaire Officiel
              </h3>

              <p className="text-xs text-slate-300 leading-relaxed">
                Accédez directement à notre formulaire d'inscription pour préciser vos informations personnelles, le niveau de formation souhaité, ainsi que vos disponibilités d'apprentissage.
              </p>

              <ul className="space-y-2 text-xs text-slate-300 pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Prise en compte rapide de votre candidature</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Choix des créneaux (Matin, Soir, Week-end)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Confirmation directe par e-mail et WhatsApp</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 space-y-3">
              <button
                onClick={() => openRegistrationModal()}
                className="w-full inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white font-bold text-sm py-4 rounded-2xl shadow-lg transition-all active:scale-95"
                id="option1-interactive-form-button"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>🚀 REMPLIR LE FORMULAIRE INTERACTIF SUR SITE</span>
              </button>

              <a
                href={siteConfig.googleFormsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-950 text-slate-300 hover:text-white font-medium text-xs py-3 rounded-xl border border-slate-700 transition-colors"
                id="option1-google-forms-external-button"
              >
                <span>Ouvrir dans Google Forms [LIEN_GOOGLE_FORMS]</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* OPTION 2: QR Code Scan Access */}
          <div className="bg-slate-800/90 rounded-3xl p-8 border border-slate-700 shadow-xl space-y-6 flex flex-col justify-between hover:border-emerald-500 transition-colors text-center lg:text-left">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 bg-emerald-950/80 border border-emerald-700/60 text-emerald-300 text-xs font-bold px-3 py-1 rounded-lg">
                <QrCode className="w-4 h-4 text-emerald-400" />
                <span>OPTION 2 — SCAN QR CODE MOBILE</span>
              </div>

              <h3 className="font-heading font-extrabold text-2xl text-white">
                Scan Rapide Smartphone
              </h3>

              <p className="text-xs text-slate-300 leading-relaxed">
                Si vous consultez ce site depuis un ordinateur ou souhaitez partager l'inscription sur un flyer, scannez simplement ce QR Code avec l'appareil photo de votre téléphone.
              </p>

              {/* QR Code Container */}
              <div className="pt-2 flex flex-col items-center lg:items-start space-y-2">
                <div className="bg-white p-3.5 rounded-2xl shadow-md border border-slate-200">
                  <QRCodeSVG
                    value={siteConfig.googleFormsUrl}
                    size={140}
                    level="M"
                  />
                </div>
                <p className="text-[11px] text-amber-300 font-medium">
                  « Scannez le QR Code avec votre téléphone pour vous inscrire. »
                </p>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={openQrModal}
                className="w-full inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs py-4 rounded-2xl shadow-md transition-all active:scale-95"
                id="option2-qr-modal-button"
              >
                <QrCode className="w-4 h-4" />
                <span>AFFICHER TOUS LES QR CODES (A3, FLYERS, PRINT)</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
