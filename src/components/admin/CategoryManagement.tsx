import React, { useState } from 'react';
import { usePharmacy } from '../../context/PharmacyContext';
import { Category } from '../../types/pharmacy';
import { GenericDeleteModal, GenericBulkDeleteModal } from './SafetyModals';
import {
  Tags,
  Plus,
  Edit2,
  Trash2,
  X,
  Pill,
  Search,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Check,
  RotateCcw,
  Sparkles,
  Layers,
  Heart,
  Activity,
  ShieldCheck,
  Stethoscope,
  Flame,
  Baby,
  Smile,
  Shield,
  HelpCircle,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

type SortField = 'name' | 'count';
type SortOrder = 'asc' | 'desc';

export const CategoryManagement: React.FC = () => {
  const {
    categories,
    medicines,
    addCategory,
    updateCategory,
    deleteCategory,
    bulkDeleteCategories,
    setAdminTab,
    setCatalogCategoryFilter,
    showToast
  } = usePharmacy();

  // Search & Sorting
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<SortField>('count');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  // Multi-Selection for Bulk Actions
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Inline Quick Add
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [quickName, setQuickName] = useState('');
  const [quickDesc, setQuickDesc] = useState('');
  const [quickIcon, setQuickIcon] = useState('Pill');

  // Add / Edit Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    slug: '',
    icon: 'Pill'
  });

  // Safety Modals
  const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(null);
  const [isBulkDeleteModalOpen, setIsBulkDeleteModalOpen] = useState(false);

  // Available Icon Choices
  const iconList = [
    { id: 'Pill', label: 'Obat & Kapsul', icon: Pill },
    { id: 'Heart', label: 'Kesehatan & Vital', icon: Heart },
    { id: 'Sparkles', label: 'Vitamin & Imun', icon: Sparkles },
    { id: 'Activity', label: 'Jantung & Kronis', icon: Activity },
    { id: 'ShieldCheck', label: 'Antibiotik & Resep', icon: ShieldCheck },
    { id: 'Stethoscope', label: 'Alat Medis & P3K', icon: Stethoscope },
    { id: 'Flame', label: 'Salep & Kulit', icon: Flame },
    { id: 'Baby', label: 'Ibu & Anak', icon: Baby },
    { id: 'Smile', label: 'Herbal & Jamu', icon: Smile },
    { id: 'Tags', label: 'Umum & Lainnya', icon: Tags },
  ];

  // Helper to render icon by name
  const renderCategoryIcon = (iconName?: string, className = 'w-4 h-4') => {
    switch (iconName) {
      case 'Heart': return <Heart className={className} />;
      case 'Sparkles': return <Sparkles className={className} />;
      case 'Activity': return <Activity className={className} />;
      case 'ShieldCheck': return <ShieldCheck className={className} />;
      case 'Stethoscope': return <Stethoscope className={className} />;
      case 'Flame': return <Flame className={className} />;
      case 'Baby': return <Baby className={className} />;
      case 'Smile': return <Smile className={className} />;
      case 'Tags': return <Tags className={className} />;
      default: return <Pill className={className} />;
    }
  };

  // Compute metrics
  const totalCategories = categories.length;
  const totalMedicines = medicines.length;
  const avgMedicines = totalCategories > 0 ? (totalMedicines / totalCategories).toFixed(1) : '0';
  
  // Find category with most items
  const categoryCounts = categories.map((c) => ({
    category: c,
    count: medicines.filter((m) => m.category === c.name).length
  }));
  const topCategory = categoryCounts.sort((a, b) => b.count - a.count)[0];

  // Filtered & Sorted
  const filteredCategories = categories.filter((cat) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      cat.name.toLowerCase().includes(q) ||
      (cat.description && cat.description.toLowerCase().includes(q))
    );
  });

  const sortedCategories = [...filteredCategories].sort((a, b) => {
    if (sortField === 'name') {
      const res = a.name.localeCompare(b.name);
      return sortOrder === 'asc' ? res : -res;
    } else {
      const countA = medicines.filter((m) => m.category === a.name).length;
      const countB = medicines.filter((m) => m.category === b.name).length;
      const res = countA - countB;
      return sortOrder === 'asc' ? res : -res;
    }
  });

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  // Selection handlers
  const handleSelectAll = () => {
    if (selectedIds.length === sortedCategories.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(sortedCategories.map((c) => c.id));
    }
  };

  const handleToggleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds((prev) => prev.filter((item) => item !== id));
    } else {
      setSelectedIds((prev) => [...prev, id]);
    }
  };

  // Form Handlers
  const openAddModal = () => {
    setEditingCategoryId(null);
    setFormData({
      name: '',
      description: '',
      slug: '',
      icon: 'Pill'
    });
    setIsModalOpen(true);
  };

  const openEditModal = (cat: Category) => {
    setEditingCategoryId(cat.id);
    setFormData({
      name: cat.name,
      description: cat.description || '',
      slug: cat.slug || cat.name.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      icon: cat.icon || 'Pill'
    });
    setIsModalOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      showToast('Nama kategori tidak boleh kosong');
      return;
    }

    const slug = formData.slug.trim() || formData.name.toLowerCase().replace(/[^a-z0-9]/g, '-');

    if (editingCategoryId) {
      updateCategory(editingCategoryId, {
        name: formData.name.trim(),
        description: formData.description.trim(),
        slug,
        icon: formData.icon
      });
    } else {
      addCategory({
        name: formData.name.trim(),
        description: formData.description.trim(),
        slug,
        icon: formData.icon
      });
    }
    setIsModalOpen(false);
  };

  const handleQuickAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickName.trim()) {
      showToast('Nama kategori tidak boleh kosong');
      return;
    }

    addCategory({
      name: quickName.trim(),
      description: quickDesc.trim() || 'Kategori produk obat apotek',
      slug: quickName.trim().toLowerCase().replace(/[^a-z0-9]/g, '-'),
      icon: quickIcon
    });

    setQuickName('');
    setQuickDesc('');
    setIsQuickAddOpen(false);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Metric Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Total Kategori
            </span>
            <span className="text-xl sm:text-2xl font-black text-slate-900 mt-1 block">
              {totalCategories}
            </span>
            <span className="text-[11px] text-emerald-600 font-semibold mt-0.5 inline-flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Aktif Digunakan
            </span>
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <Tags className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Total Obat Terkait
            </span>
            <span className="text-xl sm:text-2xl font-black text-slate-900 mt-1 block">
              {totalMedicines}
            </span>
            <span className="text-[11px] text-slate-500 font-medium mt-0.5 block">
              Di Seluruh Kategori
            </span>
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
            <Pill className="w-5 h-5 -rotate-45" />
          </div>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Kategori Terbanyak
            </span>
            <span className="text-sm sm:text-base font-black text-slate-900 mt-1 block truncate max-w-[130px] sm:max-w-[150px]">
              {topCategory?.category.name || '-'}
            </span>
            <span className="text-[11px] text-emerald-700 font-bold mt-0.5 block">
              {topCategory?.count || 0} Produk
            </span>
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Rata-rata / Kategori
            </span>
            <span className="text-xl sm:text-2xl font-black text-slate-900 mt-1 block">
              {avgMedicines}
            </span>
            <span className="text-[11px] text-slate-500 font-medium mt-0.5 block">
              Produk per Kategori
            </span>
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0">
            <Layers className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Header & Main Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xs">
        <div>
          <h2 className="font-black text-slate-900 text-lg sm:text-xl leading-tight">
            Klasifikasi Kategori Obat
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Atur pengelompokan produk farmasi agar pengunjung mudah menemukan obat sesuai kebutuhan
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsQuickAddOpen(!isQuickAddOpen)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl font-bold text-xs border transition-colors cursor-pointer ${
              isQuickAddOpen
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>+ Cepat</span>
          </button>

          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white px-4 py-2.5 rounded-xl font-bold text-xs shadow-xs transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Kategori</span>
          </button>
        </div>
      </div>

      {/* Quick Add Inline Drawer */}
      {isQuickAddOpen && (
        <div className="bg-emerald-900 text-white p-5 rounded-2xl sm:rounded-3xl shadow-lg border border-emerald-700 animate-in slide-in-from-top-3 duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-emerald-800/80 mb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <h3 className="font-extrabold text-sm text-white">Input Cepat Kategori Baru</h3>
            </div>
            <button
              onClick={() => setIsQuickAddOpen(false)}
              className="text-emerald-300 hover:text-white p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleQuickAddSubmit} className="grid grid-cols-1 sm:grid-cols-12 gap-3 text-xs">
            <div className="sm:col-span-4">
              <label className="block text-[11px] font-bold text-emerald-200 mb-1">
                Nama Kategori *
              </label>
              <input
                type="text"
                required
                placeholder="Contoh: Suplemen Mata"
                value={quickName}
                onChange={(e) => setQuickName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-emerald-950/80 border border-emerald-700 text-white placeholder-emerald-400 focus:outline-none focus:ring-2 focus:ring-amber-400 font-semibold"
              />
            </div>

            <div className="sm:col-span-5">
              <label className="block text-[11px] font-bold text-emerald-200 mb-1">
                Deskripsi Singkat
              </label>
              <input
                type="text"
                placeholder="Vitamin & tetes mata untuk menjaga kesehatan penglihatan"
                value={quickDesc}
                onChange={(e) => setQuickDesc(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-emerald-950/80 border border-emerald-700 text-white placeholder-emerald-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>

            <div className="sm:col-span-3 flex items-end">
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 active:bg-amber-500 text-emerald-950 font-black text-xs shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Simpan Kategori</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search and Sort Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari kategori atau deskripsi..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end text-xs">
          <span className="text-slate-400 text-[11px] font-medium hidden sm:inline">Urutkan:</span>
          
          <button
            onClick={() => toggleSort('name')}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border font-bold text-xs transition-colors cursor-pointer ${
              sortField === 'name'
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <span>Nama</span>
            {sortField === 'name' && (sortOrder === 'asc' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />)}
          </button>

          <button
            onClick={() => toggleSort('count')}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border font-bold text-xs transition-colors cursor-pointer ${
              sortField === 'count'
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <span>Jumlah Obat</span>
            {sortField === 'count' && (sortOrder === 'asc' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />)}
          </button>
        </div>
      </div>

      {/* Floating Bulk Action Bar */}
      {selectedIds.length > 0 && (
        <div className="sticky top-20 z-30 bg-slate-900 text-white p-3.5 sm:p-4 rounded-2xl shadow-xl border border-slate-700 flex flex-wrap items-center justify-between gap-3 animate-in fade-in-50 duration-200">
          <div className="flex items-center gap-3">
            <span className="w-6 h-6 rounded-full bg-emerald-500 text-slate-950 font-black text-xs flex items-center justify-center">
              {selectedIds.length}
            </span>
            <span className="text-xs font-bold text-slate-200">
              Kategori Terpilih
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsBulkDeleteModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Hapus {selectedIds.length} Kategori</span>
            </button>

            <button
              onClick={() => setSelectedIds([])}
              className="px-3 py-2 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 font-bold text-xs transition-colors cursor-pointer"
            >
              Batal
            </button>
          </div>
        </div>
      )}

      {/* Categories Content - Desktop Table & Mobile Cards */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xs overflow-hidden">
        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-5 w-12 text-center">
                  <input
                    type="checkbox"
                    checked={sortedCategories.length > 0 && selectedIds.length === sortedCategories.length}
                    onChange={handleSelectAll}
                    className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                </th>
                <th className="py-3.5 px-5">Nama Kategori</th>
                <th className="py-3.5 px-5">Deskripsi</th>
                <th className="py-3.5 px-5 text-center">Jumlah Produk</th>
                <th className="py-3.5 px-5 text-center">Distribusi</th>
                <th className="py-3.5 px-5 text-right">Aksi</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {sortedCategories.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400">
                    <Tags className="w-10 h-10 mx-auto text-slate-300 mb-2" />
                    <p className="font-bold text-sm text-slate-700">Tidak ada kategori ditemukan</p>
                    <p className="text-xs text-slate-400 mt-0.5">Coba ubah kata kunci pencarian Anda</p>
                  </td>
                </tr>
              ) : (
                sortedCategories.map((cat) => {
                  const isSelected = selectedIds.includes(cat.id);
                  const medCount = medicines.filter((m) => m.category === cat.name).length;
                  const percent = totalMedicines > 0 ? Math.round((medCount / totalMedicines) * 100) : 0;

                  return (
                    <tr
                      key={cat.id}
                      className={`hover:bg-slate-50/80 transition-colors ${
                        isSelected ? 'bg-emerald-50/40' : ''
                      }`}
                    >
                      <td className="py-4 px-5 text-center">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleToggleSelect(cat.id)}
                          className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                        />
                      </td>

                      <td className="py-4 px-5 font-bold text-slate-900">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200/60 flex items-center justify-center shrink-0">
                            {renderCategoryIcon(cat.icon)}
                          </div>
                          <div>
                            <span className="font-extrabold text-slate-900 text-xs block">
                              {cat.name}
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono">
                              slug: {cat.slug || cat.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-5 text-slate-600 max-w-xs">
                        <p className="line-clamp-2 leading-relaxed">
                          {cat.description || <span className="text-slate-400 italic">Tidak ada deskripsi</span>}
                        </p>
                      </td>

                      <td className="py-4 px-5 text-center">
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 font-extrabold text-[11px] border border-emerald-200/60">
                          {medCount} Obat
                        </span>
                      </td>

                      <td className="py-4 px-5 w-40 text-center">
                        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                          <div
                            className="bg-emerald-500 h-2 rounded-full transition-all"
                            style={{ width: `${Math.max(percent, 4)}%` }}
                          />
                        </div>
                        <span className="text-[10px] text-slate-400 font-semibold mt-1 block">
                          {percent}% dari katalog
                        </span>
                      </td>

                      <td className="py-4 px-5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => openEditModal(cat)}
                            className="p-2 rounded-xl text-slate-500 hover:text-emerald-700 hover:bg-emerald-50 border border-transparent hover:border-emerald-200 transition-colors"
                            title="Edit Kategori"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setCategoryToDelete(cat)}
                            className="p-2 rounded-xl text-slate-500 hover:text-rose-700 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition-colors"
                            title="Hapus Kategori"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards View */}
        <div className="md:hidden divide-y divide-slate-100">
          {sortedCategories.length === 0 ? (
            <div className="py-12 text-center text-slate-400 p-6">
              <Tags className="w-10 h-10 mx-auto text-slate-300 mb-2" />
              <p className="font-bold text-sm text-slate-700">Tidak ada kategori ditemukan</p>
            </div>
          ) : (
            sortedCategories.map((cat) => {
              const isSelected = selectedIds.includes(cat.id);
              const medCount = medicines.filter((m) => m.category === cat.name).length;
              const percent = totalMedicines > 0 ? Math.round((medCount / totalMedicines) * 100) : 0;

              return (
                <div
                  key={cat.id}
                  className={`p-4 space-y-3 transition-colors ${
                    isSelected ? 'bg-emerald-50/50' : 'bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleToggleSelect(cat.id)}
                        className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                      />
                      <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200/60 flex items-center justify-center shrink-0">
                        {renderCategoryIcon(cat.icon)}
                      </div>
                      <div>
                        <h4 className="font-extrabold text-slate-900 text-sm">{cat.name}</h4>
                        <span className="text-[10px] text-slate-400 font-mono">
                          slug: {cat.slug || cat.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}
                        </span>
                      </div>
                    </div>

                    <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 font-extrabold text-[11px] border border-emerald-200 shrink-0">
                      {medCount} Obat
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {cat.description || <span className="text-slate-400 italic">Tidak ada deskripsi</span>}
                  </p>

                  <div className="space-y-1 pt-1">
                    <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-emerald-500 h-1.5 rounded-full"
                        style={{ width: `${Math.max(percent, 4)}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-400">
                      <span>Distribusi Produk</span>
                      <span className="font-semibold text-slate-600">{percent}%</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100 text-xs">
                    <button
                      onClick={() => openEditModal(cat)}
                      className="px-3 py-1.5 rounded-xl text-slate-700 hover:bg-slate-100 border border-slate-200 font-bold inline-flex items-center gap-1.5"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => setCategoryToDelete(cat)}
                      className="px-3 py-1.5 rounded-xl text-rose-700 hover:bg-rose-50 border border-rose-200 font-bold inline-flex items-center gap-1.5"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Hapus</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Safety Single Delete Modal */}
      <GenericDeleteModal
        isOpen={!!categoryToDelete}
        onClose={() => setCategoryToDelete(null)}
        onConfirm={() => {
          if (categoryToDelete) {
            deleteCategory(categoryToDelete.id);
            setCategoryToDelete(null);
          }
        }}
        title="Hapus Kategori Obat?"
        itemName={categoryToDelete?.name || ''}
        itemSubtitle={`Terdapat ${medicines.filter((m) => m.category === categoryToDelete?.name).length} obat terdaftar dalam kategori ini.`}
        description="Obat yang terdaftar pada kategori ini tidak akan terhapus, tetapi akan membutuhkan penyesuaian kategori di kemudian hari."
        confirmButtonText="Ya, Hapus Kategori"
      />

      {/* Safety Bulk Delete Modal */}
      <GenericBulkDeleteModal
        isOpen={isBulkDeleteModalOpen}
        onClose={() => setIsBulkDeleteModalOpen(false)}
        onConfirm={() => {
          bulkDeleteCategories(selectedIds);
          setSelectedIds([]);
          setIsBulkDeleteModalOpen(false);
        }}
        count={selectedIds.length}
        entityName="Kategori"
        sampleNames={categories.filter((c) => selectedIds.includes(c.id)).map((c) => c.name)}
      />

      {/* Add / Edit Full Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-lg w-full shadow-2xl border border-slate-200 space-y-5 animate-in zoom-in-95 duration-150 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <Tags className="w-5 h-5" />
                </div>
                <h3 className="font-black text-slate-900 text-base">
                  {editingCategoryId ? 'Edit Kategori Obat' : 'Tambah Kategori Baru'}
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Nama Kategori *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Obat Batuk, Flu & Demam"
                  value={formData.name}
                  onChange={(e) => {
                    const val = e.target.value;
                    setFormData({
                      ...formData,
                      name: val,
                      slug: !editingCategoryId ? val.toLowerCase().replace(/[^a-z0-9]/g, '-') : formData.slug
                    });
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-semibold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Slug URL (Identifikasi Sistem)
                </label>
                <input
                  type="text"
                  placeholder="obat-batuk-flu"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white font-mono text-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {/* Icon Selection */}
              <div>
                <label className="block font-bold text-slate-700 mb-1.5">
                  Pilih Ikon Kategori
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {iconList.map((item) => {
                    const IconComp = item.icon;
                    const isSelected = formData.icon === item.id;
                    return (
                      <button
                        type="button"
                        key={item.id}
                        onClick={() => setFormData({ ...formData, icon: item.id })}
                        className={`flex items-center gap-2 p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-500 font-bold ring-2 ring-emerald-500/20'
                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <IconComp className={`w-4 h-4 ${isSelected ? 'text-emerald-700' : 'text-slate-400'}`} />
                        <span className="text-[11px] truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Deskripsi Kategori
                </label>
                <textarea
                  rows={3}
                  placeholder="Jelaskan kelompok obat ini dan peruntukannya bagi pasien..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold hover:bg-slate-50 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold shadow-xs transition-colors"
                >
                  {editingCategoryId ? 'Simpan Perubahan' : 'Tambah Kategori'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
