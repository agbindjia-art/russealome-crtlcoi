import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';
import { CourseLevel } from '../types';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Tag,
  ArrowRight,
  Info,
  X,
  Sparkles,
} from 'lucide-react';

export const FormationsSection: React.FC = () => {
  const { courses, openRegistrationModal } = useSite();
  const [selectedCourse, setSelectedCourse] = useState<CourseLevel | null>(null);

  return (
    <section id="formations-section" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-emerald-700 bg-emerald-100/80 px-3 py-1 rounded-full uppercase tracking-wider">
            Offre de Formation CRTLCOI
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Programmes & Cours de Langue Russe
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Des parcours progressifs, certifiants et pratiques adaptés à tous les profils : étudiants, professionnels, diplomates et particuliers à Lomé.
          </p>
        </div>

        {/* Course Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-between hover:border-blue-500 hover:shadow-lg transition-all duration-200 relative group"
            >
              <div className="space-y-4">
                {/* Badge & Code */}
                <div className="flex items-center justify-between">
                  <span className="font-heading font-extrabold text-2xl text-blue-900 bg-blue-100/80 px-2.5 py-1 rounded-lg">
                    {course.code}
                  </span>
                  <span className="text-[11px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-full">
                    {course.badge}
                  </span>
                </div>

                <div>
                  <h3 className="font-heading font-bold text-slate-900 text-lg">
                    {course.title}
                  </h3>
                  <p className="text-xs text-blue-700 font-medium mt-0.5">
                    {course.subtitle}
                  </p>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {course.description}
                </p>

                {/* Duration & Price */}
                <div className="pt-2 border-t border-slate-200/80 space-y-2 text-xs">
                  <div className="flex items-center gap-2 text-slate-600">
                    <Clock className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 font-semibold text-slate-900">
                    <Tag className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="text-[11px]">{course.price}</span>
                  </div>
                </div>

                {/* Syllabus Highlights */}
                <div className="pt-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Aperçu du programme :
                  </p>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {course.syllabus.slice(0, 3).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 mt-4 border-t border-slate-200 grid grid-cols-2 gap-2">
                <button
                  onClick={() => setSelectedCourse(course)}
                  className="flex items-center justify-center gap-1 text-xs font-semibold text-blue-900 bg-white hover:bg-blue-50 border border-blue-200 py-2 rounded-xl transition-colors"
                >
                  <Info className="w-3.5 h-3.5" />
                  <span>Détails</span>
                </button>

                <button
                  onClick={() => openRegistrationModal(course.title)}
                  className="flex items-center justify-center gap-1 text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 py-2 rounded-xl transition-colors shadow-xs"
                >
                  <span>S'inscrire</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Course Detail Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl relative border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
            
            <button
              onClick={() => setSelectedCourse(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-2 rounded-full hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2">
              <span className="text-xs font-bold text-blue-700 bg-blue-100 px-2.5 py-1 rounded-md">
                Programme Officiel — {selectedCourse.code}
              </span>
              <h3 className="font-heading font-extrabold text-2xl text-slate-900">
                {selectedCourse.title}
              </h3>
              <p className="text-sm font-semibold text-blue-700">
                {selectedCourse.subtitle}
              </p>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {selectedCourse.description}
            </p>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Durée totale :</span>
                <span className="font-bold text-slate-900">{selectedCourse.duration}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Tarif approximatif :</span>
                <span className="font-bold text-emerald-700">{selectedCourse.price}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Public cible :</span>
                <span className="font-semibold text-slate-800">{selectedCourse.recommendedFor}</span>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-heading font-bold text-sm text-slate-900 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-blue-600" />
                <span>Programme d'apprentissage complet :</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-700">
                {selectedCourse.syllabus.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 bg-slate-50 p-2 rounded-lg">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 flex items-center gap-3">
              <button
                onClick={() => setSelectedCourse(null)}
                className="w-1/2 py-3 rounded-xl border border-slate-300 font-semibold text-slate-700 text-xs hover:bg-slate-50 transition-colors"
              >
                Fermer
              </button>
              <button
                onClick={() => {
                  const title = selectedCourse.title;
                  setSelectedCourse(null);
                  openRegistrationModal(title);
                }}
                className="w-1/2 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs shadow-md transition-colors flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>S'INSCRIRE</span>
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
