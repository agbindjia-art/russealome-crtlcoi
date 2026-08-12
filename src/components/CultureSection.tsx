import React from 'react';
import { initialCultureThemes } from '../data/initialData';
import { Sparkles, Book, Music, Castle, Heart, Utensils } from 'lucide-react';

export const CultureSection: React.FC = () => {
  const getCultureIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-amber-600" />;
      case 'Book':
        return <Book className="w-6 h-6 text-blue-600" />;
      case 'Music':
        return <Music className="w-6 h-6 text-purple-600" />;
      case 'Castle':
        return <Castle className="w-6 h-6 text-red-600" />;
      case 'Heart':
        return <Heart className="w-6 h-6 text-rose-600" />;
      case 'Utensils':
        return <Utensils className="w-6 h-6 text-emerald-600" />;
      default:
        return <Sparkles className="w-6 h-6 text-blue-600" />;
    }
  };

  return (
    <section id="culture-section" className="py-16 lg:py-24 bg-slate-900 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-amber-300 bg-amber-950/80 border border-amber-800/60 px-3 py-1 rounded-full uppercase tracking-wider">
            Immersion Culturelle
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            « Apprendre une langue, c'est découvrir une culture »
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Au CRTLCOI, les cours de russe s'accompagnent d'une immersion vivante dans l'histoire, l'art, les traditions et le mode de vie du monde russophone.
          </p>
        </div>

        {/* Culture Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {initialCultureThemes.map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-800/90 rounded-2xl p-6 border border-slate-700/80 hover:border-amber-400/50 transition-all space-y-4"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center">
                {getCultureIcon(item.icon)}
              </div>

              <div>
                <h3 className="font-heading font-bold text-white text-lg">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed mt-2">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Culture Quote Banner */}
        <div className="mt-12 bg-slate-800/60 border border-slate-700 p-6 rounded-2xl text-center max-w-2xl mx-auto">
          <p className="text-xs text-slate-300 italic">
            « La langue est le miroir d'un peuple. En apprenant le russe, vous vous ouvrez à la compréhension profonde de millions d'hommes et de femmes à travers le continent eurasiatique. »
          </p>
        </div>

      </div>
    </section>
  );
};
