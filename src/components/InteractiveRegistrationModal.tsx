import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';
import { RegistrationFormData } from '../types';
import { X, Sparkles, CheckCircle2, FileText, Upload, ShieldCheck, ExternalLink } from 'lucide-react';

export const InteractiveRegistrationModal: React.FC = () => {
  const {
    isRegistrationModalOpen,
    closeRegistrationModal,
    selectedCourseForRegistration,
    siteConfig,
  } = useSite();

  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<RegistrationFormData>({
    nom: '',
    prenom: '',
    sexe: 'M',
    dateNaissance: '',
    nationalite: 'Togolaise',
    profession: '',
    niveauEtudes: 'Baccalauréat',
    telephone: '',
    whatsapp: '',
    email: '',
    quartier: '',
    ville: 'Lomé',
    formationSouhaitee: selectedCourseForRegistration || 'A1 — Débutant',
    disponibilites: ['Matin'],
    motivation: '',
    dejaEtudieRusse: false,
    commentConnu: 'Réseaux Sociaux (Facebook/TikTok)',
    accepteReglement: true,
  });

  if (!isRegistrationModalOpen) return null;

  const handleDisponibiliteToggle = (disp: string) => {
    setFormData((prev) => {
      const exists = prev.disponibilites.includes(disp);
      if (exists) {
        return { ...prev, disponibilites: prev.disponibilites.filter((d) => d !== disp) };
      } else {
        return { ...prev, disponibilites: [...prev.disponibilites, disp] };
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
        
        {/* Close Button */}
        <button
          onClick={closeRegistrationModal}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-2 rounded-full hover:bg-slate-100"
          id="registration-modal-close-button"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-1">
          <span className="text-xs font-bold text-blue-700 bg-blue-100 px-3 py-1 rounded-full uppercase tracking-wider">
            RusseÀLomé — CRTLCOI
          </span>
          <h3 className="font-heading font-extrabold text-2xl text-slate-900">
            Formulaire d'Inscription Officiel 2026
          </h3>
          <p className="text-xs text-slate-500">
            Rejoignez RusseÀLomé et commencez votre parcours linguistique et culturel.
          </p>
        </div>

        {submitted ? (
          <div className="bg-emerald-50 border border-emerald-200 p-8 rounded-2xl text-emerald-900 space-y-4 text-center">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto animate-bounce" />
            <h4 className="font-heading font-extrabold text-2xl">
              Inscription Enregistrée !
            </h4>
            <p className="text-xs text-emerald-800 leading-relaxed max-w-md mx-auto">
              Félicitations <strong className="text-emerald-950">{formData.prenom} {formData.nom}</strong> ! Votre dossier de candidature a été soumis au secrétariat du CRTLCOI. Notre conseiller vous contactera sous 24h au <strong className="text-emerald-950">{formData.whatsapp || formData.telephone}</strong>.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Bonjour RusseÀLomé, je viens de m'inscrire au nom de ${formData.prenom} ${formData.nom} pour la formation ${formData.formationSouhaitee}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-emerald-600 text-white font-bold text-xs py-3 px-6 rounded-xl shadow-md hover:bg-emerald-500 transition-colors"
              >
                Confirmer immédiatement par WhatsApp
              </a>

              <button
                onClick={() => {
                  setSubmitted(false);
                  closeRegistrationModal();
                }}
                className="w-full sm:w-auto bg-slate-900 text-white font-semibold text-xs py-3 px-6 rounded-xl hover:bg-slate-800 transition-colors"
              >
                Fermer
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 text-xs">
            
            {/* Step Roadmap Banner */}
            <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 grid grid-cols-4 text-center text-[11px] font-bold text-slate-700">
              <div className="text-blue-700">1. Formation</div>
              <div>2. Informations</div>
              <div>3. Disponibilité</div>
              <div>4. Validation</div>
            </div>

            {/* Section 1: Informations Personnelles */}
            <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <h4 className="font-heading font-bold text-slate-900 text-sm flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-600" />
                <span>1. Informations Personnelles</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Nom *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Koffi"
                    value={formData.nom}
                    onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                    className="w-full p-2.5 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Prénom(s) *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Yao Jean-Paul"
                    value={formData.prenom}
                    onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                    className="w-full p-2.5 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Sexe *</label>
                  <select
                    value={formData.sexe}
                    onChange={(e) => setFormData({ ...formData, sexe: e.target.value as any })}
                    className="w-full p-2.5 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  >
                    <option value="M">Masculin</option>
                    <option value="F">Féminin</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Date de naissance *</label>
                  <input
                    type="date"
                    required
                    value={formData.dateNaissance}
                    onChange={(e) => setFormData({ ...formData, dateNaissance: e.target.value })}
                    className="w-full p-2.5 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Nationalité *</label>
                  <input
                    type="text"
                    required
                    value={formData.nationalite}
                    onChange={(e) => setFormData({ ...formData, nationalite: e.target.value })}
                    className="w-full p-2.5 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Profession actuelle</label>
                  <input
                    type="text"
                    placeholder="Ex: Étudiant, Enseignant, Indépendant..."
                    value={formData.profession}
                    onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                    className="w-full p-2.5 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Niveau d'études *</label>
                  <select
                    value={formData.niveauEtudes}
                    onChange={(e) => setFormData({ ...formData, niveauEtudes: e.target.value })}
                    className="w-full p-2.5 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  >
                    <option value="BEPC / Brevet">BEPC / Brevet</option>
                    <option value="Baccalauréat">Baccalauréat</option>
                    <option value="Licence">Licence</option>
                    <option value="Master">Master</option>
                    <option value="Doctorat / Autre">Doctorat / Autre</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Section 2: Coordonnées & Localisation */}
            <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <h4 className="font-heading font-bold text-slate-900 text-sm">
                2. Coordonnées & Contact
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Téléphone Appel *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+228 90 00 00 00"
                    value={formData.telephone}
                    onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                    className="w-full p-2.5 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Numéro WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+228 90 00 00 00"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    className="w-full p-2.5 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Adresse E-mail *</label>
                  <input
                    type="email"
                    required
                    placeholder="votre.email@domaine.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full p-2.5 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Quartier *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Adidogomé, Tokoin, Agoè..."
                    value={formData.quartier}
                    onChange={(e) => setFormData({ ...formData, quartier: e.target.value })}
                    className="w-full p-2.5 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Ville *</label>
                  <input
                    type="text"
                    required
                    value={formData.ville}
                    onChange={(e) => setFormData({ ...formData, ville: e.target.value })}
                    className="w-full p-2.5 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Formation Souhaitée & Disponibilités */}
            <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <h4 className="font-heading font-bold text-slate-900 text-sm">
                3. Formation & Créneaux Préférés
              </h4>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Formation souhaitée *</label>
                <select
                  value={formData.formationSouhaitee}
                  onChange={(e) => setFormData({ ...formData, formationSouhaitee: e.target.value })}
                  className="w-full p-2.5 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none font-bold text-blue-900"
                >
                  <option value="A1 — Débutant">A1 — Débutant</option>
                  <option value="A2 — Élémentaire">A2 — Élémentaire</option>
                  <option value="B1 — Intermédiaire">B1 — Intermédiaire</option>
                  <option value="B2 — Avancé">B2 — Avancé</option>
                  <option value="Conversation Pratique">Conversation Pratique</option>
                  <option value="Cours Particuliers sur Mesure">Cours Particuliers sur Mesure</option>
                  <option value="Préparation aux Études en Russie/Biélorussie">Préparation aux Études (Russie & Biélorussie)</option>
                  <option value="Russe Professionnel & Business">Russe Professionnel & Business</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Disponibilités de cours *</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {['Matin', 'Après-midi', 'Soir', 'Week-end'].map((disp) => {
                    const isSelected = formData.disponibilites.includes(disp);
                    return (
                      <button
                        type="button"
                        key={disp}
                        onClick={() => handleDisponibiliteToggle(disp)}
                        className={`py-2 px-3 rounded-xl border text-xs font-bold transition-colors ${
                          isSelected
                            ? 'bg-blue-700 text-white border-blue-700'
                            : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                        }`}
                      >
                        {disp}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Section 4: Questions complémentaires & Pièces jointes */}
            <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <h4 className="font-heading font-bold text-slate-900 text-sm">
                4. Questions Complémentaires & Documents
              </h4>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Pourquoi souhaitez-vous apprendre le russe ? *</label>
                <textarea
                  required
                  rows={2}
                  placeholder="Ex: Pour poursuivre mes études en Russie, par passion culturelle, pour mon travail..."
                  value={formData.motivation}
                  onChange={(e) => setFormData({ ...formData, motivation: e.target.value })}
                  className="w-full p-2.5 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Avez-vous déjà étudié le russe ?</label>
                  <div className="flex gap-4 pt-1">
                    <label className="flex items-center gap-2 cursor-pointer font-medium">
                      <input
                        type="radio"
                        name="dejaEtudie"
                        checked={!formData.dejaEtudieRusse}
                        onChange={() => setFormData({ ...formData, dejaEtudieRusse: false })}
                      />
                      <span>Non (Débutant absolu)</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer font-medium">
                      <input
                        type="radio"
                        name="dejaEtudie"
                        checked={formData.dejaEtudieRusse}
                        onChange={() => setFormData({ ...formData, dejaEtudieRusse: true })}
                      />
                      <span>Oui</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Comment avez-vous connu RusseÀLomé ?</label>
                  <select
                    value={formData.commentConnu}
                    onChange={(e) => setFormData({ ...formData, commentConnu: e.target.value })}
                    className="w-full p-2.5 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  >
                    <option value="Réseaux Sociaux (Facebook/TikTok)">Réseaux Sociaux (Facebook/TikTok/Instagram)</option>
                    <option value="WhatsApp / Statut">WhatsApp / Statut</option>
                    <option value="Affiche / Flyer à Lomé">Affiche / Flyer à Lomé</option>
                    <option value="Recommandation d'un ami/étudiant">Recommandation d'un ami/étudiant</option>
                    <option value="Moteur de recherche Google">Moteur de recherche Google</option>
                  </select>
                </div>
              </div>

              {/* Document upload placeholders */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-3 text-center bg-white">
                  <Upload className="w-5 h-5 text-slate-400 mx-auto mb-1" />
                  <span className="block font-bold text-slate-700">Photo d'identité (Optionnel)</span>
                  <span className="text-[10px] text-slate-400">JPG, PNG (max 5 Mo)</span>
                </div>

                <div className="border-2 border-dashed border-slate-300 rounded-xl p-3 text-center bg-white">
                  <Upload className="w-5 h-5 text-slate-400 mx-auto mb-1" />
                  <span className="block font-bold text-slate-700">Pièce d'identité (Optionnel)</span>
                  <span className="text-[10px] text-slate-400">PDF, JPG (max 5 Mo)</span>
                </div>
              </div>

              <div className="pt-2">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={formData.accepteReglement}
                    onChange={(e) => setFormData({ ...formData, accepteReglement: e.target.checked })}
                    className="mt-1 rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-[11px] text-slate-600 leading-snug">
                    J'accepte le règlement intérieur du CRTLCOI et j'autorise le centre à me contacter par WhatsApp/E-mail pour le suivi de mon inscription.
                  </span>
                </label>
              </div>
            </div>

            {/* Validation & Google Forms link */}
            <div className="space-y-3 pt-2">
              <button
                type="submit"
                className="w-full py-4 bg-blue-700 hover:bg-blue-800 text-white font-bold text-sm rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2"
                id="modal-submit-registration-button"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>VALIDER ET ENVOYER MON INSCRIPTION</span>
              </button>

              <div className="text-center">
                <a
                  href={siteConfig.googleFormsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-blue-700 hover:underline font-semibold"
                >
                  <span>Vous préférez la version Google Forms ? Cliquez ici</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
