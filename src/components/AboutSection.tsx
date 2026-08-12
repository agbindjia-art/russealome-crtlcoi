import React from 'react';
import { useSite } from '../context/SiteContext';
import {
  GraduationCap,
  Globe,
  Compass,
  Award,
  Sparkles,
  BookOpen,
  CheckCircle2,
} from 'lucide-react';

export const AboutSection: React.FC = () => {
  const { siteConfig, openRegistrationModal } = useSite();

  const values = [
    { name: 'ÉDUCATION', desc: 'Transmission rigoureuse et méthodes d\'apprentissage modernes.', icon: GraduationCap },
    { name: 'CULTURE', desc: 'Découverte vivante des traditions, arts et modes de vie russophones.', icon: Sparkles },
    { name: 'OUVERTURE', desc: 'Pont d\'échange et de coopération entre le Togo, la Russie et la Biélorussie.', icon: Globe },
    { name: 'ORIENTATION', desc: 'Accompagnement stratégique sur mesure pour réussir les études à l\'étranger.', icon: Compass },
    { name: 'ÉCHANGE INTERNATIONAL', desc: 'Valorisation des mobilités et des partenariats internationaux.', icon: BookOpen },
    { name: 'PROFESSIONNALISME', desc: 'Encadrement par des enseignants expérimentés et un secrétariat réactif.', icon: Award },
  ];

  return (
    <section id="about-section" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Main About Intro Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold text-blue-700 bg-blue-100/80 px-3 py-1 rounded-full uppercase tracking-wider">
              Présentation Institutionnelle
            </span>

            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
              À Propos de RusseÀLomé / CRTLCOI
            </h2>

            <p className="text-slate-700 text-sm sm:text-base leading-relaxed bg-blue-50/60 p-6 rounded-2xl border border-blue-200/80 font-medium">
              « RusseÀLomé – CRTLCOI est un projet dédié au rapprochement linguistique, culturel et éducatif entre le Togo et le monde russophone. Le centre souhaite offrir aux jeunes, aux étudiants, aux professionnels et à toute personne intéressée la possibilité d'apprendre le russe et de mieux comprendre les cultures russophones. »
            </p>

            <p className="text-xs text-slate-600 leading-relaxed">
              Basé à Lomé (Togo), notre centre se distingue par son approche globale associant cours de langues certifiés, préparation culturelle immersive, accompagnement administratif et orientation vers les meilleures universités de Russie et de Biélorussie.
            </p>

            <div className="space-y-2 text-xs text-slate-700 pt-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Enseignants certifiés et expérimentés dans la pédagogie du russe langue étrangère</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Horaires adaptés aux travailleurs et étudiants (Matin, Soir & Week-end)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Partenariats stratégiques pour l'orientation universitaire et la mobilité</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => openRegistrationModal()}
                className="bg-blue-800 hover:bg-blue-900 text-white font-bold text-xs py-3.5 px-6 rounded-xl shadow-md transition-all"
              >
                Rejoindre le Centre Dès Aujourd'hui
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-xl bg-slate-900 text-white p-8 space-y-6">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-2xl pointer-events-none" />

              <span className="text-xs font-bold text-amber-400 bg-amber-950/80 px-3 py-1 rounded-md border border-amber-800">
                CRTLCOI Lomé
              </span>

              <h3 className="font-heading font-extrabold text-2xl text-white">
                {siteConfig.institutionalName}
              </h3>

              <div className="space-y-4 text-xs text-slate-300 leading-relaxed border-t border-slate-800 pt-4">
                <p>
                  <strong>Siège social :</strong> {siteConfig.location}
                </p>
                <p>
                  <strong>Contact :</strong> {siteConfig.phone} | {siteConfig.email}
                </p>
                <p>
                  <strong>Slogan :</strong> {siteConfig.slogan}
                </p>
              </div>

              <div className="pt-4 grid grid-cols-2 gap-4 text-center">
                <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                  <span className="block font-heading font-extrabold text-2xl text-amber-400">🇹🇬 🇷🇺</span>
                  <span className="text-[11px] text-slate-300 font-bold mt-1 block">Togo – Russie</span>
                </div>
                <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                  <span className="block font-heading font-extrabold text-2xl text-blue-400">🇹🇬 🇧🇾</span>
                  <span className="text-[11px] text-slate-300 font-bold mt-1 block">Togo – Biélorussie</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Core Values Grid */}
        <div className="space-y-8 pt-8 border-t border-slate-200">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold text-emerald-700 bg-emerald-100/80 px-3 py-1 rounded-full uppercase tracking-wider">
              Piliers Éthiques
            </span>
            <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 mt-2">
              Nos Valeurs Fondamentales
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, idx) => {
              const Icon = v.icon;
              return (
                <div
                  key={idx}
                  className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-3 hover:border-blue-300 hover:shadow-xs transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-900 text-amber-300 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-heading font-bold text-slate-900 text-base">
                    {v.name}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
