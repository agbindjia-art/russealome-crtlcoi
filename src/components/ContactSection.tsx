import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';
import { MapPin, Phone, Mail, MessageCircle, Send, CheckCircle2, Clock } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const { siteConfig } = useSite();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    telephone: '',
    sujet: 'Renseignements généraux',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({
        nom: '',
        email: '',
        telephone: '',
        sujet: 'Renseignements généraux',
        message: '',
      });
    }, 4000);
  };

  const whatsappCleanUrl = `https://wa.me/${siteConfig.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(siteConfig.whatsappPrefilledMessage)}`;

  return (
    <section id="contact-section" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Title Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-blue-700 bg-blue-100/80 px-3 py-1 rounded-full uppercase tracking-wider">
            Contact & Accueil
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Contactez RusseÀLomé — CRTLCOI
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Notre équipe vous accueille à Lomé (Togo) pour répondre à toutes vos questions sur les cours, l'orientation et les inscriptions.
          </p>
        </div>

        {/* 3 Main Action Callouts */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
          <a
            href={`tel:${siteConfig.phone}`}
            className="flex items-center justify-center gap-3 bg-blue-900 hover:bg-blue-950 text-white p-4 rounded-2xl shadow-md transition-all active:scale-95 text-sm font-bold"
            id="contact-call-button"
          >
            <Phone className="w-5 h-5 text-emerald-400" />
            <span>Appeler le {siteConfig.phone}</span>
          </a>

          <a
            href={whatsappCleanUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-500 text-white p-4 rounded-2xl shadow-md transition-all active:scale-95 text-sm font-bold"
            id="contact-whatsapp-button"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Envoyer un WhatsApp</span>
          </a>

          <a
            href={`mailto:${siteConfig.email}`}
            className="flex items-center justify-center gap-3 bg-slate-800 hover:bg-slate-700 text-white p-4 rounded-2xl shadow-md transition-all active:scale-95 text-sm font-bold"
            id="contact-email-button"
          >
            <Mail className="w-5 h-5 text-red-400" />
            <span>Envoyer un E-mail</span>
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-4">
          
          {/* Left Column: Official Info & Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900 text-white p-8 rounded-3xl space-y-6 shadow-xl border border-slate-800">
              <div className="space-y-1">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                  CRTLCOI Lomé
                </span>
                <h3 className="font-heading font-extrabold text-2xl text-white">
                  {siteConfig.name}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {siteConfig.institutionalName}
                </p>
              </div>

              <div className="space-y-4 text-xs pt-2 border-t border-slate-800">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white font-bold">Siège social :</strong>
                    <span className="text-slate-300">{siteConfig.location}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white font-bold">Téléphone & WhatsApp :</strong>
                    <span className="text-slate-300">{siteConfig.phone}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white font-bold">Adresse E-mail :</strong>
                    <span className="text-slate-300">{siteConfig.email}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white font-bold">Heures d'ouverture :</strong>
                    <span className="text-slate-300">Lundi – Samedi : 08h00 – 19h00</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps View */}
            <div className="bg-slate-100 rounded-3xl overflow-hidden border border-slate-200 shadow-xs h-64 relative">
              <iframe
                title="Google Maps Location RusseÀLomé CRTLCOI"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126938.83063544525!2d1.13968255!3d6.13748285!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1021576323a7e3bf%3A0xb3e64848d7c493a!2sLom%C3%A9%2C%20Togo!5e0!3m2!1sfr!2sfr!4v1700000000000!5m2!1sfr!2sfr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-slate-50 p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="font-heading font-extrabold text-2xl text-slate-900 mb-2">
              Formulaire de Message
            </h3>
            <p className="text-xs text-slate-600 mb-6">
              Posez-nous vos questions directement, nous vous répondrons sous 24 heures.
            </p>

            {formSubmitted ? (
              <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-2xl text-emerald-900 space-y-2 text-center animate-in fade-in">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h4 className="font-heading font-bold text-lg">Message envoyé avec succès !</h4>
                <p className="text-xs text-emerald-800">
                  Merci, l'équipe de RusseÀLomé traitera votre demande dans les plus brefs délais.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Nom complet *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Koffi Adama"
                      value={formData.nom}
                      onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                      className="w-full p-3 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Téléphone / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+228 90 00 00 00"
                      value={formData.telephone}
                      onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                      className="w-full p-3 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">E-mail *</label>
                    <input
                      type="email"
                      required
                      placeholder="votre.email@domaine.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full p-3 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Sujet de la demande</label>
                    <select
                      value={formData.sujet}
                      onChange={(e) => setFormData({ ...formData, sujet: e.target.value })}
                      className="w-full p-3 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    >
                      <option value="Renseignements généraux">Renseignements généraux</option>
                      <option value="Inscriptions aux cours">Inscriptions aux cours</option>
                      <option value="Orientation Études Russie/Biélorussie">Orientation Études Russie/Biélorussie</option>
                      <option value="Traduction & Interprétation">Traduction & Interprétation</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Votre message *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Expliquez-nous votre projet ou votre demande d'information..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full p-3 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-blue-700 hover:bg-blue-800 text-white font-bold text-sm rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
                  id="contact-form-submit-button"
                >
                  <Send className="w-4 h-4" />
                  <span>Envoyer mon Message</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
