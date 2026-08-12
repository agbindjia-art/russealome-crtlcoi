import React from 'react';
import { initialMethodSteps } from '../data/initialData';
import { Sparkles } from 'lucide-react';

export const MethodSection: React.FC = () => {
  return (
    <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-blue-700 bg-blue-100/80 px-3 py-1 rounded-full uppercase tracking-wider">
            Approche Pédagogique
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Notre Méthode d'Enseignement
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Une démarche progressive et immersive centrée sur la pratique orale et l'acquisition naturelle des réflexes linguistiques.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {initialMethodSteps.map((step) => (
            <div
              key={step.num}
              className="bg-slate-50 border border-slate-200 rounded-2xl p-6 relative hover:border-blue-400 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <span className="w-10 h-10 rounded-xl bg-blue-900 text-white font-extrabold font-heading text-lg flex items-center justify-center shadow-xs">
                  {step.num}
                </span>

                <div>
                  <h3 className="font-heading font-extrabold text-lg text-slate-900 tracking-wider">
                    {step.title}
                  </h3>
                  <p className="text-xs font-bold text-blue-700 mt-0.5">
                    {step.subtitle}
                  </p>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-200/80 flex items-center gap-1.5 text-[11px] text-slate-500 font-medium">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Standard CRTLCOI</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
