import React, { useState } from 'react';
import {
  FileText,
  Plus,
  Edit2,
  Save,
  CheckCircle2,
  Eye,
  Trash2,
  Calendar,
  Sparkles,
  ExternalLink,
  X
} from 'lucide-react';
import { StaticPage } from '../../types';

interface AdminCmsManagerProps {
  staticPages: StaticPage[];
  onUpdateStaticPage: (id: string, partial: Partial<StaticPage>) => Promise<void>;
  onSaveStaticPage: (page: StaticPage) => Promise<void>;
  onPreviewPage: (page: StaticPage) => void;
}

export const AdminCmsManager: React.FC<AdminCmsManagerProps> = ({
  staticPages,
  onUpdateStaticPage,
  onSaveStaticPage,
  onPreviewPage,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  // Form state
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [metaDescription, setMetaDescription] = useState('');
  const [content, setContent] = useState('');
  const [published, setPublished] = useState(true);

  const startEdit = (page: StaticPage) => {
    setEditingId(page.id);
    setTitle(page.title);
    setSlug(page.slug);
    setMetaDescription(page.metaDescription || '');
    setContent(page.content);
    setPublished(page.published);
    setIsCreating(false);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setIsCreating(false);
    setTitle('');
    setSlug('');
    setMetaDescription('');
    setContent('');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanSlug = slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    if (editingId) {
      await onUpdateStaticPage(editingId, {
        title,
        slug: cleanSlug,
        metaDescription,
        content,
        published,
        lastUpdated: new Date().toISOString().split('T')[0],
      });
      setEditingId(null);
    } else {
      const newPage: StaticPage = {
        id: `page_${Date.now()}`,
        title,
        slug: cleanSlug,
        metaDescription,
        content,
        published,
        lastUpdated: new Date().toISOString().split('T')[0],
        icon: 'file-text',
      };
      await onSaveStaticPage(newPage);
      setIsCreating(false);
    }
    cancelEdit();
  };

  return (
    <div className="space-y-6">
      {/* Top action bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-black text-gray-900 flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#002f34]" />
            <span>CMS & Static Pages Content Manager ({staticPages.length})</span>
          </h3>
          <p className="text-xs text-gray-500">
            Edit legal guidelines, safety tips, about us, customer support FAQs, and platform policies.
          </p>
        </div>

        {!isCreating && !editingId && (
          <button
            onClick={() => {
              setIsCreating(true);
              setTitle('');
              setSlug('');
              setMetaDescription('');
              setContent('## New Page Title\n\nAdd your content here using markdown.');
              setPublished(true);
            }}
            className="px-3.5 py-1.5 bg-[#002f34] text-[#23e5db] hover:bg-black font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Create Static Page</span>
          </button>
        )}
      </div>

      {/* Edit or Create Form */}
      {(isCreating || editingId) && (
        <form onSubmit={handleSave} className="bg-white p-5 rounded-2xl border-2 border-[#23e5db] shadow-md space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <h4 className="text-sm font-black text-[#002f34] flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#002f34]" />
              <span>{editingId ? 'Edit Static Page Content' : 'Create New Static Page'}</span>
            </h4>
            <button
              type="button"
              onClick={cancelEdit}
              className="p-1 text-gray-400 hover:text-gray-700 rounded-full"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Page Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                placeholder="e.g. Terms & Conditions"
                className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-xs text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">URL Path / Slug</label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="e.g. terms-and-conditions"
                className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-xs text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Meta Description (SEO)</label>
            <input
              type="text"
              value={metaDescription}
              onChange={(e) => setMetaDescription(e.target.value)}
              placeholder="Brief summary displayed on Google Search and page headers..."
              className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-xs text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Page Content (Supports Markdown: ## Headings, - Bullets, **Bold**)
            </label>
            <textarea
              rows={10}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              className="w-full bg-gray-50 border border-gray-300 rounded-xl p-3 text-xs font-mono text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
            />
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-gray-100">
            <label className="flex items-center gap-2 text-xs font-bold text-gray-800 cursor-pointer">
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
                className="w-4 h-4 rounded text-[#002f34] focus:ring-[#002f34]"
              />
              <span>Published & Accessible by Public</span>
            </label>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={cancelEdit}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded-xl cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-[#002f34] hover:bg-black text-[#23e5db] text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Save to Database</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Pages List */}
      <div className="grid grid-cols-1 gap-3">
        {staticPages.map((page) => (
          <div
            key={page.id}
            className="bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs hover:border-gray-300 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="text-sm font-bold text-gray-900">{page.title}</h4>
                <span
                  className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                    page.published ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {page.published ? 'Live / Published' : 'Draft'}
                </span>
                <span className="text-xs text-gray-400 font-mono">/{page.slug}</span>
              </div>
              {page.metaDescription && (
                <p className="text-xs text-gray-500 line-clamp-1">{page.metaDescription}</p>
              )}
              <div className="text-[11px] text-gray-400 flex items-center gap-1">
                <Calendar className="w-3 h-3" /> Last modified: {page.lastUpdated}
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
              <button
                onClick={() => onPreviewPage(page)}
                className="p-2 text-teal-700 hover:text-teal-900 hover:bg-teal-50 rounded-xl transition-colors cursor-pointer"
                title="Preview Static Page"
              >
                <Eye className="w-4 h-4" />
              </button>
              <button
                onClick={() => startEdit(page)}
                className="p-2 text-gray-600 hover:text-[#002f34] hover:bg-gray-100 rounded-xl transition-colors cursor-pointer"
                title="Edit Content"
              >
                <Edit2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
