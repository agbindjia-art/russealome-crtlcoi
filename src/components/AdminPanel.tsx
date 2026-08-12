import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';
import { X, Settings, Save, RefreshCw, Plus, Trash2, CheckCircle2 } from 'lucide-react';

export const AdminPanel: React.FC = () => {
  const {
    isAdminOpen,
    setIsAdminOpen,
    siteConfig,
    updateSiteConfig,
    stats,
    updateStats,
    courses,
    updateCourse,
    posts,
    addPost,
    deletePost,
    resetToDefault,
  } = useSite();

  const [activeTab, setActiveTab] = useState<'general' | 'tarifs' | 'stats' | 'news'>('general');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // New post form state
  const [newPost, setNewPost] = useState({
    title: '',
    category: 'Actualités' as any,
    date: 'Aujourd\'hui',
    author: 'Direction CRTLCOI',
    excerpt: '',
    content: '',
    imageUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
    readTime: '3 min',
  });

  if (!isAdminOpen) return null;

  const handleSave = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const handleAddPostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.title || !newPost.content) return;
    addPost({
      ...newPost,
      slug: newPost.title.toLowerCase().replace(/[^a-z0-9]/g, '-'),
    });
    setNewPost({
      title: '',
      category: 'Actualités',
      date: 'Aujourd\'hui',
      author: 'Direction CRTLCOI',
      excerpt: '',
      content: '',
      imageUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
      readTime: '3 min',
    });
    handleSave();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto border border-slate-200">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2">
            <Settings className="w-6 h-6 text-amber-500" />
            <div>
              <h3 className="font-heading font-extrabold text-xl text-slate-900">
                Panneau d'Administration RusseÀLomé
              </h3>
              <p className="text-xs text-slate-500">
                Modifiez facilement les textes, numéros, tarifs et articles sans coder.
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsAdminOpen(false)}
            className="text-slate-400 hover:text-slate-700 p-2 rounded-full hover:bg-slate-100"
            id="admin-panel-close-button"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {saveSuccess && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold p-3 rounded-xl flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Modifications enregistrées avec succès et sauvegardées !</span>
          </div>
        )}

        {/* Admin Nav Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2 text-xs font-bold overflow-x-auto">
          <button
            onClick={() => setActiveTab('general')}
            className={`px-4 py-2 rounded-xl transition-colors ${
              activeTab === 'general' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            Général & Contact
          </button>
          <button
            onClick={() => setActiveTab('tarifs')}
            className={`px-4 py-2 rounded-xl transition-colors ${
              activeTab === 'tarifs' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            Tarifs & Formations
          </button>
          <button
            onClick={() => setActiveTab('stats')}
            className={`px-4 py-2 rounded-xl transition-colors ${
              activeTab === 'stats' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            Statistiques
          </button>
          <button
            onClick={() => setActiveTab('news')}
            className={`px-4 py-2 rounded-xl transition-colors ${
              activeTab === 'news' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            Ajouter un Article
          </button>
        </div>

        {/* Tab 1: General Settings */}
        {activeTab === 'general' && (
          <div className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Slogan Principal</label>
              <input
                type="text"
                value={siteConfig.slogan}
                onChange={(e) => updateSiteConfig({ slogan: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Numéro Téléphone</label>
                <input
                  type="text"
                  value={siteConfig.phone}
                  onChange={(e) => updateSiteConfig({ phone: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Numéro WhatsApp</label>
                <input
                  type="text"
                  value={siteConfig.whatsappNumber}
                  onChange={(e) => updateSiteConfig({ whatsappNumber: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Adresse E-mail Officielle</label>
                <input
                  type="email"
                  value={siteConfig.email}
                  onChange={(e) => updateSiteConfig({ email: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Localisation / Siège</label>
                <input
                  type="text"
                  value={siteConfig.location}
                  onChange={(e) => updateSiteConfig({ location: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Lien Google Forms Officiel [LIEN_GOOGLE_FORMS]</label>
              <input
                type="url"
                value={siteConfig.googleFormsUrl}
                onChange={(e) => updateSiteConfig({ googleFormsUrl: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-blue-700 font-medium"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Message Pré-rempli WhatsApp</label>
              <textarea
                rows={2}
                value={siteConfig.whatsappPrefilledMessage}
                onChange={(e) => updateSiteConfig({ whatsappPrefilledMessage: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
              />
            </div>
          </div>
        )}

        {/* Tab 2: Prices & Courses */}
        {activeTab === 'tarifs' && (
          <div className="space-y-4 text-xs">
            <p className="text-slate-500">
              Personnalisez les textes de tarifs pour chaque niveau de cours :
            </p>

            <div className="space-y-3">
              {courses.map((course) => (
                <div key={course.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between font-bold text-slate-900">
                    <span>{course.title}</span>
                    <span className="text-blue-700">{course.code}</span>
                  </div>
                  <div>
                    <label className="block text-slate-600 mb-0.5">Texte / Tarif :</label>
                    <input
                      type="text"
                      value={course.price}
                      onChange={(e) => updateCourse(course.id, { price: e.target.value })}
                      className="w-full p-2 bg-white border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Statistics */}
        {activeTab === 'stats' && (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Nombre d'Apprenants (+150)</label>
                <input
                  type="text"
                  value={stats.studentsCount}
                  onChange={(e) => updateStats({ studentsCount: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Cours Dispensés (+45)</label>
                <input
                  type="text"
                  value={stats.coursesCount}
                  onChange={(e) => updateStats({ coursesCount: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Nombre de Programmes (8)</label>
                <input
                  type="text"
                  value={stats.programsCount}
                  onChange={(e) => updateStats({ programsCount: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Pays Concernés (2)</label>
                <input
                  type="text"
                  value={stats.countriesCount}
                  onChange={(e) => updateStats({ countriesCount: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Add News */}
        {activeTab === 'news' && (
          <div className="space-y-4 text-xs">
            <form onSubmit={handleAddPostSubmit} className="space-y-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Titre de l'article *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Lancement des cours de vacances..."
                  value={newPost.title}
                  onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Catégorie</label>
                  <select
                    value={newPost.category}
                    onChange={(e) => setNewPost({ ...newPost, category: e.target.value as any })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                  >
                    <option value="Actualités">Actualités</option>
                    <option value="Inscriptions">Inscriptions</option>
                    <option value="Culture">Culture</option>
                    <option value="Études en Russie">Études en Russie</option>
                    <option value="Biélorussie">Biélorussie</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">URL Image (Optionnel)</label>
                  <input
                    type="text"
                    value={newPost.imageUrl}
                    onChange={(e) => setNewPost({ ...newPost, imageUrl: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Résumé court *</label>
                <input
                  type="text"
                  required
                  placeholder="Bref résumé de l'article..."
                  value={newPost.excerpt}
                  onChange={(e) => setNewPost({ ...newPost, excerpt: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Contenu complet *</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Texte complet de l'article..."
                  value={newPost.content}
                  onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded-xl flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>Publier l'Article</span>
              </button>
            </form>

            <div className="pt-4 border-t border-slate-200 space-y-2">
              <h4 className="font-bold text-slate-800">Articles existants :</h4>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {posts.map((p) => (
                  <div key={p.id} className="flex items-center justify-between p-2 bg-slate-50 rounded-lg">
                    <span className="font-medium text-slate-800 truncate max-w-xs">{p.title}</span>
                    <button
                      onClick={() => deletePost(p.id)}
                      className="text-red-600 hover:text-red-800 p-1"
                      title="Supprimer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={resetToDefault}
            className="flex items-center gap-1.5 text-xs text-red-600 hover:text-red-800 font-semibold"
            title="Réinitialiser toutes les données"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Réinitialiser les valeurs par défaut</span>
          </button>

          <button
            onClick={() => {
              handleSave();
              setIsAdminOpen(false);
            }}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-800 hover:bg-blue-900 text-white font-bold text-xs py-3 px-6 rounded-xl shadow-md"
          >
            <Save className="w-4 h-4" />
            <span>Enregistrer & Fermer</span>
          </button>
        </div>

      </div>
    </div>
  );
};
