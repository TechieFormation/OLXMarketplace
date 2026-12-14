import React, { useState } from 'react';
import {
  Cog,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  Sparkles,
  Search,
  Save,
  X,
  Layers,
  Wrench,
  Tractor
} from 'lucide-react';
import { CategoryItem } from '../../types';

interface AdminCategoriesManagerProps {
  categories: CategoryItem[];
  onUpdateCategory: (id: string, partial: Partial<CategoryItem>) => Promise<void>;
  onSaveCategory: (cat: CategoryItem) => Promise<void>;
  onDeleteCategory: (id: string) => Promise<void>;
}

export const AdminCategoriesManager: React.FC<AdminCategoriesManagerProps> = ({
  categories,
  onUpdateCategory,
  onSaveCategory,
  onDeleteCategory,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // New/Edit Form state
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [icon, setIcon] = useState('cogs');
  const [description, setDescription] = useState('');
  const [subcategoriesText, setSubcategoriesText] = useState('');
  const [isMachineCategory, setIsMachineCategory] = useState(false);
  const [featured, setFeatured] = useState(true);

  const filtered = categories.filter(
    (c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.subcategories.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const startEdit = (cat: CategoryItem) => {
    setEditingId(cat.id);
    setName(cat.name);
    setSlug(cat.slug);
    setIcon(cat.icon);
    setDescription(cat.description || '');
    setSubcategoriesText(cat.subcategories.join(', '));
    setIsMachineCategory(!!cat.isMachineCategory);
    setFeatured(!!cat.featured);
    setIsAddingNew(false);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setIsAddingNew(false);
    setName('');
    setSlug('');
    setDescription('');
    setSubcategoriesText('');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const subs = subcategoriesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (editingId) {
      await onUpdateCategory(editingId, {
        name,
        slug: slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        icon,
        description,
        subcategories: subs,
        isMachineCategory,
        featured,
      });
      setEditingId(null);
    } else {
      const newCat: CategoryItem = {
        id: `cat_${Date.now()}`,
        name,
        slug: slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        icon,
        description,
        subcategories: subs.length > 0 ? subs : ['General Equipment', 'Commercial Spares'],
        isMachineCategory,
        featured,
        active: true,
      };
      await onSaveCategory(newCat);
      setIsAddingNew(false);
    }
    cancelEdit();
  };

  return (
    <div className="space-y-6">
      {/* Top action bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-black text-gray-900 flex items-center gap-2">
            <Cog className="w-5 h-5 text-[#002f34]" />
            <span>Marketplace & Heavy Machine Categories ({categories.length})</span>
          </h3>
          <p className="text-xs text-gray-500">
            Configure all listing categories, industrial machine types, and agricultural machinery subcategories.
          </p>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search machine types..."
              className="w-full bg-white border border-gray-300 rounded-xl pl-9 pr-3 py-1.5 text-xs text-gray-900 focus:outline-hidden focus:border-[#002f34]"
            />
          </div>
          {!isAddingNew && !editingId && (
            <button
              onClick={() => {
                setIsAddingNew(true);
                setName('');
                setSlug('');
                setIcon('cogs');
                setDescription('Heavy duty commercial machinery and industrial equipment.');
                setSubcategoriesText('Earthmovers, Tractors, CNC Mills, Generators, Mixers');
                setIsMachineCategory(true);
                setFeatured(true);
              }}
              className="px-3 py-1.5 bg-[#002f34] text-[#23e5db] hover:bg-black font-bold text-xs rounded-xl flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Category</span>
            </button>
          )}
        </div>
      </div>

      {/* Add / Edit Form */}
      {(isAddingNew || editingId) && (
        <form onSubmit={handleSave} className="bg-white p-5 rounded-2xl border-2 border-[#23e5db] shadow-md space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <h4 className="text-sm font-black text-[#002f34] flex items-center gap-2">
              <Wrench className="w-4 h-4 text-[#002f34]" />
              <span>{editingId ? 'Edit Category' : 'Create New Category / Machine Type'}</span>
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
              <label className="block text-xs font-semibold text-gray-700 mb-1">Category Title</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="e.g. Industrial Machines & Heavy Equipment"
                className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-xs text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">URL Slug</label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="e.g. heavy-machines"
                className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-xs text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Description / Subtitle</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Earthmovers, tractors, CNC tools, generators and commercial machinery."
              className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-xs text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Subcategories (Comma separated)
            </label>
            <textarea
              rows={2}
              value={subcategoriesText}
              onChange={(e) => setSubcategoriesText(e.target.value)}
              placeholder="e.g. Backhoe Loaders (JCB), Farm Tractors, CNC Lathes, Diesel Generators, Printing Machines"
              className="w-full bg-gray-50 border border-gray-300 rounded-xl p-2.5 text-xs text-gray-900 focus:bg-white focus:outline-hidden focus:border-[#002f34]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-1">
            <label className="flex items-center gap-2 text-xs font-bold text-gray-800 cursor-pointer">
              <input
                type="checkbox"
                checked={isMachineCategory}
                onChange={(e) => setIsMachineCategory(e.target.checked)}
                className="w-4 h-4 rounded text-[#002f34] focus:ring-[#002f34]"
              />
              <span className="flex items-center gap-1 text-amber-900 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                <Tractor className="w-3.5 h-3.5 text-amber-700" /> Flag as Heavy Machine / Industrial Equipment
              </span>
            </label>

            <label className="flex items-center gap-2 text-xs font-bold text-gray-800 cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="w-4 h-4 rounded text-[#002f34] focus:ring-[#002f34]"
              />
              <span>Featured on Homepage</span>
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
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
              <span>{editingId ? 'Save Changes' : 'Create Category'}</span>
            </button>
          </div>
        </form>
      )}

      {/* Categories Cards */}
      <div className="grid grid-cols-1 gap-3">
        {filtered.map((cat) => (
          <div
            key={cat.id}
            className="bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs hover:border-gray-300 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="space-y-1.5 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="text-sm font-black text-gray-900">{cat.name}</h4>
                {cat.isMachineCategory && (
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 flex items-center gap-1 border border-amber-200">
                    <Tractor className="w-3 h-3 text-amber-700" /> Heavy Machinery
                  </span>
                )}
                {cat.featured && (
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200 flex items-center gap-1">
                    <Sparkles className="w-2.5 h-2.5 text-teal-600" /> Featured
                  </span>
                )}
                <span className="text-xs text-gray-400 font-mono">/{cat.slug}</span>
              </div>

              {cat.description && (
                <p className="text-xs text-gray-500">{cat.description}</p>
              )}

              <div className="flex flex-wrap gap-1.5 pt-1">
                {cat.subcategories.map((sub, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] bg-gray-100 text-gray-700 font-medium px-2.5 py-0.5 rounded-md border border-gray-200"
                  >
                    {sub}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
              <button
                onClick={() => startEdit(cat)}
                className="p-2 text-gray-600 hover:text-[#002f34] hover:bg-gray-100 rounded-xl transition-colors cursor-pointer"
                title="Edit Category & Subcategories"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  if (confirm(`Are you sure you want to remove the category "${cat.name}"?`)) {
                    onDeleteCategory(cat.id);
                  }
                }}
                className="p-2 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                title="Delete Category"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
