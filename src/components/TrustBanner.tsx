import React from 'react';

export const TrustBanner: React.FC = () => {
  const pillars = [
    {
      flag: '🇷🇺',
      title: 'Langue russe',
      description: 'Formation progressive et pratique.',
    },
    {
      flag: '🎓',
      title: 'Orientation',
      description: 'Accompagnement des projets d\'études internationales.',
    },
    {
      flag: '🌍',
      title: 'Ouverture internationale',
      description: 'Togo – Russie – Biélorussie.',
    },
    {
      flag: '👨‍🏫',
      title: 'Accompagnement',
      description: 'Suivi personnalisé des apprenants.',
    },
  ];

  return (
    <section className="bg-white border-b border-slate-200 py-8 shadow-xs relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-blue-300 hover:shadow-sm transition-all"
            >
              <span className="text-3xl shrink-0 leading-none">{item.flag}</span>
              <div>
                <h3 className="font-heading font-bold text-slate-900 text-sm sm:text-base">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
