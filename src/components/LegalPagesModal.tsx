import React from 'react';
import { useSite } from '../context/SiteContext';
import { PageId } from '../types';
import { X, ShieldCheck, FileText, Globe } from 'lucide-react';

export const LegalPagesModal: React.FC = () => {
  const { activePage, setActivePage, siteConfig } = useSite();

  if (activePage !== 'privacy' && activePage !== 'terms' && activePage !== 'legal') {
    return null;
  }

  const handleClose = () => setActivePage('home');

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[85vh] overflow-y-auto border border-slate-200">
        
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-2 rounded-full hover:bg-slate-100"
        >
          <X className="w-5 h-5" />
        </button>

        {activePage === 'privacy' && (
          <div className="space-y-4 text-xs text-slate-700 leading-relaxed">
            <div className="flex items-center gap-2 text-blue-900">
              <ShieldCheck className="w-6 h-6 text-blue-600" />
              <h3 className="font-heading font-extrabold text-2xl">
                Politique de Confidentialité
              </h3>
            </div>
            <p className="font-bold text-slate-900">
              {siteConfig.institutionalName} (CRTLCOI — RusseÀLomé)
            </p>
            <p>
              Le respect de votre vie privée et la protection de vos données personnelles sont au cœur de nos engagements. Les informations recueillies via nos formulaires en ligne (nom, prénom, numéro de téléphone, adresse e-mail, diplômes, etc.) sont destinées exclusivement au traitement de vos demandes d'inscription et de votre accompagnement d'orientation.
            </p>
            <h4 className="font-bold text-slate-900 text-sm pt-2">1. Utilisation des données</h4>
            <p>
              Vos coordonnées ne sont en aucun cas cédées, louées ou vendues à des tiers. Elles sont uniquement partagées avec notre secrétariat pédagogique à Lomé et nos conseillers d'orientation pour la gestion de votre cursus et le suivi de vos démarches d'admission universitaires.
            </p>
            <h4 className="font-bold text-slate-900 text-sm pt-2">2. Google Forms & Documents</h4>
            <p>
              Les documents transmis via Google Forms ou notre plateforme sont stockés dans des environnements sécurisés conformes aux normes de confidentialité en vigueur.
            </p>
            <h4 className="font-bold text-slate-900 text-sm pt-2">3. Exercice de vos droits</h4>
            <p>
              Vous disposez d'un droit d'accès, de rectification et de suppression de vos données personnelles sur simple demande par e-mail à <a href={`mailto:${siteConfig.email}`} className="text-blue-700 font-bold underline">{siteConfig.email}</a> ou par WhatsApp au <a href={`tel:${siteConfig.phone}`} className="text-blue-700 font-bold underline">{siteConfig.phone}</a>.
            </p>
          </div>
        )}

        {activePage === 'terms' && (
          <div className="space-y-4 text-xs text-slate-700 leading-relaxed">
            <div className="flex items-center gap-2 text-blue-900">
              <FileText className="w-6 h-6 text-blue-600" />
              <h3 className="font-heading font-extrabold text-2xl">
                Conditions d'Utilisation
              </h3>
            </div>
            <p className="font-bold text-slate-900">
              RusseÀLomé — Centre Russo-Togolais de Langue, Culture et Orientation Internationale
            </p>
            <p>
              L'utilisation du site web RusseÀLomé implique l'acceptation pleine et entière des conditions générales décrites ci-après.
            </p>
            <h4 className="font-bold text-slate-900 text-sm pt-2">1. Inscriptions et Formations</h4>
            <p>
              Toute préinscription enregistrée sur le site fera l'objet d'une confirmation écrite ou téléphonique par l'équipe administrative du centre avant l'intégration effective dans une classe.
            </p>
            <h4 className="font-bold text-slate-900 text-sm pt-2">2. Propriété Intellectuelle</h4>
            <p>
              L'ensemble des visuels, textes, logos, slogans et programmes pédagogiques présents sur ce site sont la propriété exclusive du CRTLCOI. Toute reproduction non autorisée est strictement interdite.
            </p>
          </div>
        )}

        {activePage === 'legal' && (
          <div className="space-y-4 text-xs text-slate-700 leading-relaxed">
            <div className="flex items-center gap-2 text-blue-900">
              <Globe className="w-6 h-6 text-blue-600" />
              <h3 className="font-heading font-extrabold text-2xl">
                Mentions Légales
              </h3>
            </div>
            <p className="font-bold text-slate-900">
              Éditeur du site web
            </p>
            <p>
              <strong>Nom commercial :</strong> RusseÀLomé<br />
              <strong>Nom institutionnel :</strong> {siteConfig.institutionalName}<br />
              <strong>Sigle :</strong> {siteConfig.sigle}<br />
              <strong>Siège social :</strong> {siteConfig.location}<br />
              <strong>Téléphone / WhatsApp :</strong> {siteConfig.phone}<br />
              <strong>E-mail :</strong> {siteConfig.email}<br />
              <strong>Responsable de la publication :</strong> Direction RusseÀLomé - CRTLCOI Lomé, Togo.
            </p>
          </div>
        )}

        <div className="pt-4 border-t border-slate-200 text-right">
          <button
            onClick={handleClose}
            className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-6 py-2.5 rounded-xl transition-colors"
          >
            Fermer
          </button>
        </div>

      </div>
    </div>
  );
};
