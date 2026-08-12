import React from 'react';
import { useSite } from '../context/SiteContext';
import {
  GraduationCap,
  Briefcase,
  Plane,
  Building2,
  Landmark,
  Compass,
  Palette,
  Globe,
  Sparkles,
} from 'lucide-react';

export const WhyLearnRussian: React.FC = () => {
  const { openRegistrationModal } = useSite();

  const benefits = [
    {
      icon: GraduationCap,
      title: 'Études Supérieures',
      desc: 'Accès aux universités de pointe en médecine, ingénierie et technologies en Russie & Biélorussie.',
      color: 'text-blue-600 bg-blue-50 border-blue-200',
    },
    {
      icon: Briefcase,
      title: 'Opportunités Professionnelles',
      desc: 'Valorisable dans les entreprises multimodales, les ONGs internationales et le commerce transfrontalier.',
      color: 'text-emerald-600 bg-emerald-50 border-emerald-200',
    },
    {
      icon: Building2,
      title: 'Commerce International',
      desc: 'Développement des échanges économiques stratégiques entre le Togo, la Russie et l\'Espace Eurasiatique.',
      color: 'text-amber-600 bg-amber-50 border-amber-200',
    },
    {
      icon: Landmark,
      title: 'Diplomatie & Relations',
      desc: 'Compétence clé pour les carrières diplomatiques, la coopération bilatérale et les organisations internationales.',
      color: 'text-purple-600 bg-purple-50 border-purple-200',
    },
    {
      icon: Plane,
      title: 'Voyages & Mobilité',
      desc: 'Voyagez sereinement à travers plus de 12 pays russophones avec assurance et aisance linguistique.',
      color: 'text-indigo-600 bg-indigo-50 border-indigo-200',
    },
    {
      icon: Palette,
      title: 'Culture & Patrimoine',
      desc: 'Lisez Tolstoï et Dostoïevski en version originale, découvrez le cinéma, le théâtre et l\'histoire.',
      color: 'text-rose-600 bg-rose-50 border-rose-200',
    },
    {
      icon: Globe,
      title: 'Communication Globale',
      desc: 'Le russe est l\'une des 6 langues officielles de l\'ONU et parlée par plus de 250 millions de personnes.',
      color: 'text-sky-600 bg-sky-50 border-sky-200',
    },
    {
      icon: Compass,
      title: 'Relations Togo – Pays Russophones',
      desc: 'Accompagnement privilégié pour les partenariats éducatifs, culturels et professionnels.',
      color: 'text-teal-600 bg-teal-50 border-teal-200',
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-blue-700 bg-blue-100/80 px-3 py-1 rounded-full uppercase tracking-wider">
            Pourquoi RusseÀLomé ?
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            « Le russe ouvre les portes d'un monde international »
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Apprendre la langue russe au Togo est un véritable levier académique et professionnel pour booster votre carrière et concrétiser vos projets d'études à l'étranger.
          </p>
        </div>

        {/* Advantage Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${item.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-bold text-slate-900 text-lg">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="mt-12 text-center">
          <button
            onClick={() => openRegistrationModal()}
            className="inline-flex items-center gap-2 bg-blue-800 hover:bg-blue-900 text-white font-bold text-sm px-8 py-4 rounded-xl shadow-md hover:shadow-lg transition-all active:scale-95"
            id="why-learn-cta-button"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>COMMENCER MON APPRENTISSAGE</span>
          </button>
        </div>

      </div>
    </section>
  );
};
