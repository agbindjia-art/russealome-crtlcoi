import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';
import { QRCodeSVG } from 'qrcode.react';
import { X, Download, Share2, MessageCircle, FileText, Globe } from 'lucide-react';

export const QRCodeModal: React.FC = () => {
  const { isQrModalOpen, closeQrModal, siteConfig } = useSite();
  const [activeQrTab, setActiveQrTab] = useState<'forms' | 'whatsapp' | 'website'>('forms');

  if (!isQrModalOpen) return null;

  const currentUrl =
    activeQrTab === 'forms'
      ? siteConfig.googleFormsUrl
      : activeQrTab === 'whatsapp'
      ? `https://wa.me/${siteConfig.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(siteConfig.whatsappPrefilledMessage)}`
      : window.location.href;

  const activeTitle =
    activeQrTab === 'forms'
      ? 'QR Code — Inscription Google Forms'
      : activeQrTab === 'whatsapp'
      ? 'QR Code — Direct WhatsApp CRTLCOI'
      : 'QR Code — Site Web Officiel RusseÀLomé';

  const downloadSVG = () => {
    const svgElement = document.getElementById('active-qr-svg');
    if (!svgElement) return;

    const svgData = new XMLSerializer().serializeToString(svgElement);
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const svgUrl = URL.createObjectURL(svgBlob);

    const downloadLink = document.createElement('a');
    downloadLink.href = svgUrl;
    downloadLink.download = `QRCode_RusseALome_${activeQrTab}.svg`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6 shadow-2xl relative border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
        
        {/* Close Button */}
        <button
          onClick={closeQrModal}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-2 rounded-full hover:bg-slate-100"
          id="qr-modal-close-button"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-1">
          <span className="text-xs font-bold text-blue-700 bg-blue-100 px-3 py-1 rounded-full uppercase tracking-wider">
            Affiches, Flyers & Mobile
          </span>
          <h3 className="font-heading font-extrabold text-2xl text-slate-900">
            QR Codes Officiels
          </h3>
          <p className="text-xs text-slate-500">
            RusseÀLomé — CRTLCOI Lomé, Togo
          </p>
        </div>

        {/* Tab Selection */}
        <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl text-xs font-bold">
          <button
            onClick={() => setActiveQrTab('forms')}
            className={`py-2 rounded-lg flex items-center justify-center gap-1.5 transition-colors ${
              activeQrTab === 'forms'
                ? 'bg-blue-700 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Inscription</span>
          </button>

          <button
            onClick={() => setActiveQrTab('whatsapp')}
            className={`py-2 rounded-lg flex items-center justify-center gap-1.5 transition-colors ${
              activeQrTab === 'whatsapp'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </button>

          <button
            onClick={() => setActiveQrTab('website')}
            className={`py-2 rounded-lg flex items-center justify-center gap-1.5 transition-colors ${
              activeQrTab === 'website'
                ? 'bg-purple-700 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Site Web</span>
          </button>
        </div>

        {/* QR Code Canvas Frame */}
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 flex flex-col items-center space-y-3">
          <div className="bg-white p-4 rounded-xl shadow-md border border-slate-200 flex items-center justify-center">
            <QRCodeSVG
              id="active-qr-svg"
              value={currentUrl}
              size={200}
              level="H"
              includeMargin={true}
            />
          </div>
          <p className="text-xs text-center font-medium text-slate-700 max-w-xs">
            {activeTitle}
          </p>
          <p className="text-[11px] text-center text-slate-500">
            Scannez le QR Code avec votre téléphone pour accéder directement.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            onClick={downloadSVG}
            className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-3 rounded-xl transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Télécharger (HD)</span>
          </button>

          <a
            href={currentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs py-3 rounded-xl transition-colors"
          >
            <Share2 className="w-4 h-4" />
            <span>Ouvrir le Lien</span>
          </a>
        </div>

      </div>
    </div>
  );
};
