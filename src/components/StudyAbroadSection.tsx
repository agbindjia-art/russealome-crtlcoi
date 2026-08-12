import React from 'react';
import { useSite } from '../context/SiteContext';
import { initialStudySteps } from '../data/initialData';
import { MessageCircle, GraduationCap, CheckCircle2 } from 'lucide-react';

export const StudyAbroadSection: React.FC = () => {
  const { siteConfig, openRegistrationModal } = useSite();

  const whatsappCleanUrl = `https://wa.me/${siteConfig.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent("Bonjour RusseÀLomé, je souhaite échanger avec un conseiller pour mon projet d'études en Russie / Biélorussie.")}`;

  return (
    <section id="studies-section" className="py-16 lg:py-24 bg-white border-b border-slate-200 relative overflow-hidden">
      
      {/* Background Subtle Accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-50/50 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-red-700 bg-red-100/80 px-3 py-1 rounded-full uppercase tracking-wider">
            Mobilité Internationale & Bourses
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            « Votre projet d'études commence ici »
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Le CRTLCOI vous offre un parcours balisé en 6 étapes clés pour réussir votre admission et votre intégration académique en Russie et en Biélorussie.
          </p>
        </div>

        {/* 6 Steps Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {initialStudySteps.map((step) => (
            <div
              key={step.stepNumber}
              className="bg-slate-50 border border-slate-200/90 rounded-2xl p-6 relative hover:shadow-md hover:border-blue-300 transition-all space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-heading font-extrabold text-3xl text-blue-800 bg-blue-100/80 px-3 py-1 rounded-xl">
                  {step.stepNumber}
                </span>
                <GraduationCap className="w-6 h-6 text-slate-400" />
              </div>

              <div>
                <h3 className="font-heading font-bold text-slate-900 text-lg">
                  {step.title}
                </h3>
                <p className="text-xs font-semibold text-blue-700 mt-0.5">
                  {step.description}
                </p>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                {step.details}
              </p>

              <div className="pt-2 flex items-center gap-1.5 text-xs text-emerald-700 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Accompagnement garanti par le centre</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-14 bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-800 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <h3 className="font-heading font-extrabold text-2xl sm:text-3xl">
              Besoin d'un entretien personnalisé d'orientation ?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Discutez directement avec un conseiller du CRTLCOI pour évaluer votre dossier, choisir votre université et planifier votre formation à Lomé.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <a
              href={whatsappCleanUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-md transition-all active:scale-95"
              id="study-abroad-cta-whatsapp"
            >
              <MessageCircle className="w-4 h-4" />
              <span>PARLER À UN CONSEILLER</span>
            </a>

            <button
              onClick={() => openRegistrationModal('Projet Études Russie/Biélorussie')}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm px-6 py-3.5 rounded-xl transition-all"
              id="study-abroad-cta-register"
            >
              <span>DÉPOSER MON DOSSIER</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
