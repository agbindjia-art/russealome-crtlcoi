import React from 'react';
import { useSite } from '../context/SiteContext';
import { Users, BookOpen, GraduationCap, Globe } from 'lucide-react';

export const StatsSection: React.FC = () => {
  const { stats } = useSite();

  const statItems = [
    {
      value: stats.studentsCount,
      label: 'Apprenants formés',
      subLabel: 'RusseÀLomé CRTLCOI',
      icon: Users,
      color: 'text-blue-400 bg-blue-950 border-blue-800',
    },
    {
      value: stats.coursesCount,
      label: 'Cours dispensés',
      subLabel: 'Sessions réalisées',
      icon: BookOpen,
      color: 'text-emerald-400 bg-emerald-950 border-emerald-800',
    },
    {
      value: stats.programsCount,
      label: 'Programmes',
      subLabel: 'Niveaux A1 à B2, Oral & Pro',
      icon: GraduationCap,
      color: 'text-amber-400 bg-amber-950 border-amber-800',
    },
    {
      value: stats.countriesCount,
      label: 'Pays concernés',
      subLabel: 'Russie & Biélorussie',
      icon: Globe,
      color: 'text-rose-400 bg-rose-950 border-rose-800',
    },
  ];

  return (
    <section className="py-16 bg-slate-950 text-white border-b border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {statItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 flex flex-col items-center text-center space-y-3 hover:border-slate-700 transition-colors"
              >
                <div className={`w-12 h-12 rounded-xl border flex items-center justify-center ${item.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                  {item.value}
                </div>
                <div>
                  <h3 className="font-heading font-bold text-sm text-slate-200">
                    {item.label}
                  </h3>
                  <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                    {item.subLabel}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
