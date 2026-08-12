import React from 'react';
import { useSite } from '../context/SiteContext';
import {
  BookOpen,
  GraduationCap,
  Landmark,
  Globe,
  Languages,
  Mic,
  FileText,
  Compass,
  ArrowRight,
} from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const { services, openRegistrationModal } = useSite();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'BookOpen':
        return <BookOpen className="w-6 h-6 text-blue-600" />;
      case 'GraduationCap':
        return <GraduationCap className="w-6 h-6 text-emerald-600" />;
      case 'Landmark':
        return <Landmark className="w-6 h-6 text-red-600" />;
      case 'Globe':
        return <Globe className="w-6 h-6 text-amber-600" />;
      case 'Languages':
        return <Languages className="w-6 h-6 text-purple-600" />;
      case 'Mic':
        return <Mic className="w-6 h-6 text-teal-600" />;
      case 'FileText':
        return <FileText className="w-6 h-6 text-indigo-600" />;
      case 'Compass':
        return <Compass className="w-6 h-6 text-sky-600" />;
      default:
        return <BookOpen className="w-6 h-6 text-blue-600" />;
    }
  };

  return (
    <section id="services-section" className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-blue-700 bg-blue-100/80 px-3 py-1 rounded-full uppercase tracking-wider">
            Expertise & Support CRTLCOI
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Nos Services Institutionnels
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Un accompagnement global pour vos projets linguistiques, académiques et administratifs en lien avec la Russie et la Biélorussie.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:border-blue-400 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center">
                  {getIcon(service.iconName)}
                </div>

                <div>
                  <h3 className="font-heading font-bold text-slate-900 text-lg">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    {service.shortDesc}
                  </p>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {service.fullDesc}
                </p>

                <ul className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-700">
                  {service.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 mt-4 border-t border-slate-100">
                <button
                  onClick={() => openRegistrationModal(`Demande de service: ${service.title}`)}
                  className="w-full flex items-center justify-center gap-2 text-xs font-bold text-blue-900 hover:text-white bg-blue-50 hover:bg-blue-700 py-2.5 rounded-xl border border-blue-200 transition-colors"
                >
                  <span>Demander ce service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
