import React from 'react';
import { useSite } from '../context/SiteContext';
import { Star, Quote } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const { testimonials } = useSite();

  const publishedTestimonials = testimonials.filter((t) => t.isPublished);

  return (
    <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-emerald-700 bg-emerald-100/80 px-3 py-1 rounded-full uppercase tracking-wider">
            Témoignages & Avis
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            « Ils nous font confiance »
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Découvrez le parcours de nos apprenants et étudiants accompagnés par le CRTLCOI à Lomé.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {publishedTestimonials.map((item) => (
            <div
              key={item.id}
              className="bg-slate-50 border border-slate-200 rounded-2xl p-6 relative flex flex-col justify-between hover:shadow-md transition-all"
            >
              <Quote className="w-8 h-8 text-blue-200 absolute top-4 right-4" />

              <div className="space-y-4">
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                <p className="text-xs text-slate-700 italic leading-relaxed">
                  "{item.comment}"
                </p>
              </div>

              <div className="pt-6 mt-4 border-t border-slate-200 flex items-center gap-3">
                <img
                  src={item.photoUrl}
                  alt={item.name}
                  className="w-10 h-10 rounded-full object-cover border border-slate-300"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-heading font-bold text-slate-900 text-sm">
                    {item.name}
                  </h4>
                  <p className="text-[11px] text-blue-700 font-medium">
                    {item.roleOrCourse}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
