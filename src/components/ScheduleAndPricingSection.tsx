import React from 'react';
import { useSite } from '../context/SiteContext';
import { Calendar, Clock, DollarSign, Info, PhoneCall } from 'lucide-react';

export const ScheduleAndPricingSection: React.FC = () => {
  const { schedules, courses, openRegistrationModal, siteConfig } = useSite();

  return (
    <section className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Timetables Section */}
        <div className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold text-blue-700 bg-blue-100/80 px-3 py-1 rounded-full uppercase tracking-wider">
              Planning & Disponibilités
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Horaires des Cours à Lomé
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Des créneaux flexibles pour s'adapter à votre emploi du temps : Matin, Après-midi, Soir et Week-end.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-700">
                <thead className="bg-slate-900 text-white font-heading text-xs uppercase tracking-wider">
                  <tr>
                    <th className="py-3.5 px-4 font-bold">Jour</th>
                    <th className="py-3.5 px-4 font-bold">Tranche Horaire</th>
                    <th className="py-3.5 px-4 font-bold">Session</th>
                    <th className="py-3.5 px-4 font-bold">Niveau / Programme</th>
                    <th className="py-3.5 px-4 font-bold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {schedules.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-slate-900 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-blue-600" />
                        <span>{item.day}</span>
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-slate-800">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-400" />
                          {item.timeSlot}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="bg-blue-50 text-blue-700 font-bold px-2.5 py-1 rounded-md">
                          {item.sessionType}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-medium text-slate-700">
                        {item.level}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => openRegistrationModal(item.level)}
                          className="bg-blue-700 hover:bg-blue-800 text-white font-bold px-3 py-1.5 rounded-lg transition-colors"
                        >
                          Choisir
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Transparent Pricing Section */}
        <div className="space-y-8 pt-8 border-t border-slate-200">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold text-emerald-700 bg-emerald-100/80 px-3 py-1 rounded-full uppercase tracking-wider">
              Transparence & Devis
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Grille Tarifaire des Formations
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Consultez les tarifs indicatifs par niveau. Pour les devis personnalisés ou les packs Études, contactez directement l'administration.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {courses.map((c) => (
              <div
                key={c.id}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between space-y-4"
              >
                <div>
                  <span className="text-xs font-bold text-blue-700 bg-blue-100 px-2.5 py-1 rounded-md">
                    {c.code}
                  </span>
                  <h3 className="font-heading font-bold text-slate-900 text-lg mt-2">
                    {c.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">{c.duration}</p>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <div className="flex items-center gap-1.5 text-emerald-700 font-bold text-sm">
                    <DollarSign className="w-4 h-4 shrink-0" />
                    <span>{c.price}</span>
                  </div>
                </div>

                <button
                  onClick={() => openRegistrationModal(c.title)}
                  className="w-full text-center bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-2.5 rounded-xl transition-colors"
                >
                  Demander le tarif exact
                </button>
              </div>
            ))}
          </div>

          {/* Pricing Note */}
          <div className="bg-amber-50 border border-amber-200/80 p-5 rounded-2xl flex items-start gap-3 max-w-3xl mx-auto text-xs text-amber-900">
            <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <strong className="font-bold">Note importante concernant les tarifs :</strong>
              <p>
                Les tarifs peuvent varier selon le programme, la durée et le type de formation. Contactez-nous au <a href={`tel:${siteConfig.phone}`} className="font-bold underline">{siteConfig.phone}</a> pour obtenir les informations actualisées et profiter des facilités de paiement.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
