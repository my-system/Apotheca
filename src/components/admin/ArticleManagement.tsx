import React, { useState } from 'react';
import { usePharmacy } from '../../context/PharmacyContext';
import { Article } from '../../types/pharmacy';
import { GenericDeleteModal, GenericBulkDeleteModal } from './SafetyModals';
import {
  BookOpen,
  Plus,
  Edit2,
  Trash2,
  Calendar,
  X,
  Search,
  Check,
  Eye,
  EyeOff,
  Sparkles,
  User,
  Clock,
  Tag,
  ExternalLink,
  Flame,
  FileText,
  CheckCircle2,
  Layers,
  ArrowUpDown
} from 'lucide-react';

export const ArticleManagement: React.FC = () => {
  const {
    articles,
    addArticle,
    updateArticle,
    deleteArticle,
    toggleArticlePublish,
    bulkToggleArticleStatus,
    bulkDeleteArticles,
    navigateToArticleDetail,
    showToast
  } = usePharmacy();

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');

  // Multi-Selection
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Modals
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingArticleId, setEditingArticleId] = useState<string | null>(null);

  // Safety Modals
  const [articleToDelete, setArticleToDelete] = useState<Article | null>(null);
  const [isBulkDeleteModalOpen, setIsBulkDeleteModalOpen] = useState(false);

  // Form Data
  const [formData, setFormData] = useState<{
    title: string;
    category: string;
    excerpt: string;
    content: string;
    image: string;
    author: string;
    readTime: string;
    tags: string;
    isPublished: boolean;
  }>({
    title: '',
    category: 'Edukasi Obat',
    excerpt: '',
    content: '',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
    author: 'apt. Rina Wulandari, S.Farm',
    readTime: '3 menit baca',
    tags: 'Obat, Kesehatan, Tips Apoteker',
    isPublished: true
  });

  // Preset categories
  const articleCategories = [
    'Edukasi Obat',
    'Tips Sehat',
    'Penyakit & Gejala',
    'Gaya Hidup & Nutrisi',
    'Ibu & Anak',
    'Lansia & Kronis'
  ];

  // Preset image covers
  const coverPresets = [
    { label: 'Obat & Farmasi', url: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80' },
    { label: 'Gaya Hidup Sehat', url: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80' },
    { label: 'Konsultasi Medis', url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80' },
    { label: 'Nutrisi & Suplemen', url: 'https://images.unsplash.com/photo-1576671081837-49000212a370?auto=format&fit=crop&w=800&q=80' }
  ];

  // Metrics
  const totalArticles = articles.length;
  const publishedArticles = articles.filter((a) => a.isPublished !== false).length;
  const draftArticles = totalArticles - publishedArticles;
  const uniqueCategories = Array.from(new Set(articles.map((a) => a.category))).length;

  // Filtered Articles
  const filteredArticles = articles.filter((art) => {
    const isPub = art.isPublished !== false;
    if (statusFilter === 'published' && !isPub) return false;
    if (statusFilter === 'draft' && isPub) return false;

    if (categoryFilter !== 'all' && art.category !== categoryFilter) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTags = Array.isArray(art.tags) && art.tags.some((t) => t.toLowerCase().includes(q));
      return (
        art.title.toLowerCase().includes(q) ||
        art.excerpt.toLowerCase().includes(q) ||
        art.author.toLowerCase().includes(q) ||
        matchTags
      );
    }
    return true;
  });

  // Select all / toggle
  const handleSelectAll = () => {
    if (selectedIds.length === filteredArticles.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredArticles.map((a) => a.id));
    }
  };

  const handleToggleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds((prev) => prev.filter((i) => i !== id));
    } else {
      setSelectedIds((prev) => [...prev, id]);
    }
  };

  // Open modals
  const openAddModal = () => {
    setEditingArticleId(null);
    setFormData({
      title: '',
      category: 'Edukasi Obat',
      excerpt: '',
      content: '',
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
      author: 'apt. Rina Wulandari, S.Farm',
      readTime: '3 menit baca',
      tags: 'Obat, Tips Apoteker, Kesehatan',
      isPublished: true
    });
    setIsModalOpen(true);
  };

  const openEditModal = (article: Article) => {
    setEditingArticleId(article.id);
    setFormData({
      title: article.title,
      category: article.category,
      excerpt: article.excerpt,
      content: article.content,
      image: article.coverImage || article.image || 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
      author: article.author,
      readTime: article.readTime || `${article.readTimeMinutes || 3} menit baca`,
      tags: Array.isArray(article.tags) ? article.tags.join(', ') : '',
      isPublished: article.isPublished !== false
    });
    setIsModalOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      showToast('Judul artikel wajib diisi');
      return;
    }

    const tagArray = formData.tags
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const minutes = parseInt(formData.readTime, 10) || 3;
    const slug = formData.title.trim().toLowerCase().replace(/[^a-z0-9]/g, '-');

    const payload: Partial<Article> = {
      title: formData.title.trim(),
      slug,
      category: formData.category,
      excerpt: formData.excerpt.trim(),
      content: formData.content.trim() || formData.excerpt.trim(),
      coverImage: formData.image,
      image: formData.image,
      author: formData.author.trim() || 'Apoteker Penanggung Jawab',
      authorRole: 'Apoteker Penanggung Jawab',
      readTimeMinutes: minutes,
      readTime: formData.readTime.trim() || `${minutes} menit baca`,
      tags: tagArray.length > 0 ? tagArray : ['Kesehatan', 'Farmasi'],
      publishedAt: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
      isPublished: formData.isPublished
    };

    if (editingArticleId) {
      updateArticle(editingArticleId, payload);
    } else {
      addArticle(payload as any);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Metric Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Total Artikel
            </span>
            <span className="text-xl sm:text-2xl font-black text-slate-900 mt-1 block">
              {totalArticles}
            </span>
            <span className="text-[11px] text-slate-500 font-medium mt-0.5 block">
              Edukasi Kesehatan
            </span>
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Artikel Terbit
            </span>
            <span className="text-xl sm:text-2xl font-black text-emerald-700 mt-1 block">
              {publishedArticles}
            </span>
            <span className="text-[11px] text-emerald-600 font-semibold mt-0.5 inline-flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Bisa Dibaca Pasien
            </span>
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
            <Eye className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Draf / Rahasia
            </span>
            <span className="text-xl sm:text-2xl font-black text-slate-700 mt-1 block">
              {draftArticles}
            </span>
            <span className="text-[11px] text-slate-400 font-medium mt-0.5 block">
              Belum Terbit Publik
            </span>
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
            <EyeOff className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Topik Edukasi
            </span>
            <span className="text-xl sm:text-2xl font-black text-indigo-700 mt-1 block">
              {uniqueCategories}
            </span>
            <span className="text-[11px] text-slate-500 font-medium mt-0.5 block">
              Kategori Terjangkau
            </span>
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0">
            <Layers className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Header & Main Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xs">
        <div>
          <h2 className="font-black text-slate-900 text-lg sm:text-xl leading-tight">
            Edukasi & Artikel Kesehatan Apotek
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Publikasikan panduan penggunaan obat, tips gaya hidup sehat, dan artikel informatif dari apoteker
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white px-4 py-2.5 rounded-xl font-bold text-xs shadow-xs transition-colors cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>+ Tulis Artikel Baru</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari artikel, penulis, atau tag..."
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

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-between md:justify-end">
          {/* Category Dropdown */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
          >
            <option value="all">Semua Kategori</option>
            {articleCategories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          {/* Status Filter Tabs */}
          <div className="flex items-center gap-1">
            {[
              { id: 'all', label: 'Semua' },
              { id: 'published', label: 'Terbit' },
              { id: 'draft', label: 'Draf' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setStatusFilter(tab.id as any)}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  statusFilter === tab.id
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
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
              Artikel Terpilih
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                bulkToggleArticleStatus(selectedIds, true);
                setSelectedIds([]);
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Terbitkan</span>
            </button>

            <button
              onClick={() => {
                bulkToggleArticleStatus(selectedIds, false);
                setSelectedIds([]);
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold text-xs transition-colors cursor-pointer"
            >
              <EyeOff className="w-3.5 h-3.5" />
              <span>Jadikan Draf</span>
            </button>

            <button
              onClick={() => setIsBulkDeleteModalOpen(true)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Hapus</span>
            </button>

            <button
              onClick={() => setSelectedIds([])}
              className="px-3 py-1.5 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 font-bold text-xs transition-colors cursor-pointer"
            >
              Batal
            </button>
          </div>
        </div>
      )}

      {/* Articles Grid */}
      {filteredArticles.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-2xs">
          <BookOpen className="w-12 h-12 mx-auto text-slate-300 mb-3" />
          <h3 className="font-extrabold text-slate-900 text-base">Tidak ada artikel ditemukan</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
            {searchQuery || categoryFilter !== 'all'
              ? 'Coba sesuaikan filter atau kata kunci pencarian Anda'
              : 'Tulis artikel edukasi kesehatan untuk memberikan wawasan bermanfaat bagi pasien.'}
          </p>
          {!searchQuery && (
            <button
              onClick={openAddModal}
              className="mt-4 inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Tulis Artikel Pertama</span>
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredArticles.map((art) => {
            const isSelected = selectedIds.includes(art.id);
            const isPub = art.isPublished !== false;

            return (
              <div
                key={art.id}
                className={`bg-white rounded-3xl border overflow-hidden shadow-2xs flex flex-col justify-between transition-all hover:shadow-md ${
                  isSelected
                    ? 'ring-2 ring-emerald-500 border-emerald-300'
                    : isPub
                    ? 'border-slate-200'
                    : 'border-slate-200 opacity-75 bg-slate-50/40'
                }`}
              >
                <div>
                  {/* Cover Image */}
                  <div className="relative h-44 bg-slate-100 overflow-hidden group">
                    <img
                      src={art.image}
                      alt={art.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />

                    {/* Selection Checkbox */}
                    <div className="absolute top-3 left-3 z-10">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleToggleSelect(art.id)}
                        className="w-5 h-5 rounded-md bg-white/90 text-emerald-600 focus:ring-emerald-500 cursor-pointer shadow-sm"
                      />
                    </div>

                    {/* Category Badge */}
                    <div className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur-xs text-white font-black text-[11px] px-3 py-1 rounded-full shadow-md">
                      {art.category}
                    </div>

                    {/* Status Pill */}
                    <div className="absolute top-3 right-3">
                      <button
                        onClick={() => toggleArticlePublish(art.id)}
                        className={`px-3 py-1 rounded-full text-[10px] font-black border shadow-sm transition-colors cursor-pointer flex items-center gap-1.5 ${
                          isPub
                            ? 'bg-emerald-500 text-white border-emerald-600 hover:bg-emerald-600'
                            : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
                        }`}
                        title="Klik untuk ubah status tayang"
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${isPub ? 'bg-white' : 'bg-slate-400'}`} />
                        <span>{isPub ? 'Terbit' : 'Draf'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 space-y-3">
                    <h3 className="font-extrabold text-slate-900 text-base leading-snug line-clamp-2">
                      {art.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {art.excerpt}
                    </p>

                    {/* Tags */}
                    {Array.isArray(art.tags) && art.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-1">
                        {art.tags.slice(0, 3).map((tag, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-medium"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100">
                      <div className="flex items-center gap-1.5 truncate">
                        <User className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate">{art.author}</span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-400 shrink-0">
                        <Clock className="w-3 h-3" />
                        <span>{art.readTime || '3 min'}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Controls */}
                <div className="p-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-slate-400 font-medium">
                    {art.date || 'Terbaru'}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => navigateToArticleDetail(art)}
                      className="p-2 rounded-xl text-slate-600 hover:text-emerald-700 hover:bg-white border border-transparent hover:border-slate-200 transition-colors"
                      title="Lihat Pratinjau Publik"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => openEditModal(art)}
                      className="p-2 rounded-xl text-slate-600 hover:text-emerald-700 hover:bg-white border border-transparent hover:border-slate-200 transition-colors"
                      title="Edit Artikel"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setArticleToDelete(art)}
                      className="p-2 rounded-xl text-slate-600 hover:text-rose-700 hover:bg-white border border-transparent hover:border-slate-200 transition-colors"
                      title="Hapus Artikel"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Safety Single Delete Modal */}
      <GenericDeleteModal
        isOpen={!!articleToDelete}
        onClose={() => setArticleToDelete(null)}
        onConfirm={() => {
          if (articleToDelete) {
            deleteArticle(articleToDelete.id);
            setArticleToDelete(null);
          }
        }}
        title="Hapus Artikel Edukasi?"
        itemName={articleToDelete?.title || ''}
        itemSubtitle={`Penulis: ${articleToDelete?.author} • Kategori: ${articleToDelete?.category}`}
        description="Artikel kesehatan ini akan dihapus dari blog apotek dan tidak dapat diakses lagi oleh pasien."
        confirmButtonText="Ya, Hapus Artikel"
      />

      {/* Safety Bulk Delete Modal */}
      <GenericBulkDeleteModal
        isOpen={isBulkDeleteModalOpen}
        onClose={() => setIsBulkDeleteModalOpen(false)}
        onConfirm={() => {
          bulkDeleteArticles(selectedIds);
          setSelectedIds([]);
          setIsBulkDeleteModalOpen(false);
        }}
        count={selectedIds.length}
        entityName="Artikel"
        sampleNames={articles.filter((a) => selectedIds.includes(a.id)).map((a) => a.title)}
      />

      {/* Full Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-2xl w-full shadow-2xl border border-slate-200 space-y-5 animate-in zoom-in-95 duration-150 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <FileText className="w-5 h-5" />
                </div>
                <h3 className="font-black text-slate-900 text-base">
                  {editingArticleId ? 'Edit Artikel Kesehatan' : 'Tulis Artikel Edukasi Baru'}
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
                  Judul Artikel *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Mengenal Perbedaan Paracetamol dan Ibuprofen untuk Demam"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-semibold text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Kategori Artikel
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-semibold"
                  >
                    {articleCategories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Estimasi Baca
                  </label>
                  <input
                    type="text"
                    placeholder="3 menit baca"
                    value={formData.readTime}
                    onChange={(e) => setFormData({ ...formData, readTime: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Status Publikasi
                  </label>
                  <select
                    value={formData.isPublished ? 'true' : 'false'}
                    onChange={(e) => setFormData({ ...formData, isPublished: e.target.value === 'true' })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-semibold"
                  >
                    <option value="true">Terbitkan Sekarang (Publik)</option>
                    <option value="false">Simpan sebagai Draf</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Nama Penulis / Apoteker
                  </label>
                  <input
                    type="text"
                    placeholder="apt. Rina Wulandari, S.Farm"
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Tagar / Label (Pisahkan dengan koma)
                  </label>
                  <input
                    type="text"
                    placeholder="Demam, Paracetamol, Ibuprofen, Tips Sehat"
                    value={formData.tags}
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* Image Cover Selection */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Gambar Sampul (Cover URL)
                </label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {coverPresets.map((preset) => (
                    <button
                      type="button"
                      key={preset.label}
                      onClick={() => setFormData({ ...formData, image: preset.url })}
                      className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
                <input
                  type="url"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-[11px] font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Ringkasan / Excerpt (Muncul pada kartu blog) *
                </label>
                <textarea
                  rows={2}
                  required
                  placeholder="Ringkasan singkat 1-2 kalimat untuk menarik perhatian pembaca..."
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Isi Konten Lengkap Artikel
                </label>
                <textarea
                  rows={6}
                  placeholder="Tuliskan isi artikel edukasi kesehatan secara komprehensif, poin-poin anjuran minum obat, efek samping, dan kapan harus berkonsultasi ke dokter..."
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-sans leading-relaxed"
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
                  {editingArticleId ? 'Simpan Perubahan' : 'Terbitkan Artikel'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
