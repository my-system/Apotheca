import React, { useState } from 'react';
import { usePharmacy } from '../../context/PharmacyContext';
import { Promo } from '../../types/pharmacy';
import { GenericDeleteModal, GenericBulkDeleteModal } from './SafetyModals';
import {
  Tag,
  Plus,
  Edit2,
  Trash2,
  Calendar,
  X,
  Search,
  Check,
  Copy,
  CheckCircle2,
  Percent,
  Sparkles,
  ExternalLink,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Flame,
  ArrowRight
} from 'lucide-react';

export const PromoManagement: React.FC = () => {
  const {
    promos,
    addPromo,
    updatePromo,
    deletePromo,
    togglePromoStatus,
    bulkTogglePromoStatus,
    bulkDeletePromos,
    showToast
  } = usePharmacy();

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');

  // Multi-Selection
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Modals
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPromoId, setEditingPromoId] = useState<string | null>(null);

  // Safety Modals
  const [promoToDelete, setPromoToDelete] = useState<Promo | null>(null);
  const [isBulkDeleteModalOpen, setIsBulkDeleteModalOpen] = useState(false);

  // Form Data
  const [formData, setFormData] = useState<{
    title: string;
    description: string;
    discountText: string;
    image: string;
    startDate: string;
    endDate: string;
    code: string;
    isActive: boolean;
  }>({
    title: '',
    description: '',
    discountText: 'Diskon 20%',
    image: 'https://images.unsplash.com/photo-1576671081837-49000212a370?auto=format&fit=crop&w=800&q=80',
    startDate: '1 Maret 2026',
    endDate: '31 Maret 2026',
    code: 'SEHAT20',
    isActive: true
  });

  // Preset discount badges
  const discountPresets = [
    'Diskon 10%',
    'Diskon 15%',
    'Diskon 20%',
    'Diskon 30%',
    'Diskon 50%',
    'Beli 1 Gratis 1',
    'Gratis Ongkir',
    'Tebus Murah'
  ];

  // Preset banner images
  const bannerPresets = [
    { label: 'Suplemen & Vitamin', url: 'https://images.unsplash.com/photo-1576671081837-49000212a370?auto=format&fit=crop&w=800&q=80' },
    { label: 'Ibu & Bayi Sehat', url: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80' },
    { label: 'Cek Kesehatan', url: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80' },
    { label: 'Ramadhan Berkah', url: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=800&q=80' }
  ];

  // Stats calculation
  const totalPromos = promos.length;
  const activePromos = promos.filter((p) => p.isActive).length;
  const inactivePromos = totalPromos - activePromos;
  const voucherCount = promos.filter((p) => Boolean(p.code)).length;

  // Filtered List
  const filteredPromos = promos.filter((promo) => {
    if (statusFilter === 'active' && !promo.isActive) return false;
    if (statusFilter === 'inactive' && promo.isActive) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        promo.title.toLowerCase().includes(q) ||
        (promo.description && promo.description.toLowerCase().includes(q)) ||
        (promo.code && promo.code.toLowerCase().includes(q)) ||
        (promo.discountText && promo.discountText.toLowerCase().includes(q))
      );
    }
    return true;
  });

  // Select all / toggle
  const handleSelectAll = () => {
    if (selectedIds.length === filteredPromos.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredPromos.map((p) => p.id));
    }
  };

  const handleToggleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds((prev) => prev.filter((i) => i !== id));
    } else {
      setSelectedIds((prev) => [...prev, id]);
    }
  };

  // Copy voucher code
  const handleCopyCode = (code: string) => {
    navigator.clipboard?.writeText(code);
    showToast(`Kode voucher "${code}" disalin ke clipboard`);
  };

  // Open Modals
  const openAddModal = () => {
    setEditingPromoId(null);
    setFormData({
      title: '',
      description: '',
      discountText: 'Diskon 20%',
      image: 'https://images.unsplash.com/photo-1576671081837-49000212a370?auto=format&fit=crop&w=800&q=80',
      startDate: '1 Maret 2026',
      endDate: '31 Maret 2026',
      code: 'SEHAT20',
      isActive: true
    });
    setIsModalOpen(true);
  };

  const openEditModal = (promo: Promo) => {
    setEditingPromoId(promo.id);
    setFormData({
      title: promo.title,
      description: promo.description || '',
      discountText: promo.discountText || 'Diskon 15%',
      image: promo.image || 'https://images.unsplash.com/photo-1576671081837-49000212a370?auto=format&fit=crop&w=800&q=80',
      startDate: promo.startDate,
      endDate: promo.endDate,
      code: promo.code || '',
      isActive: promo.isActive
    });
    setIsModalOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      showToast('Judul promo wajib diisi');
      return;
    }

    if (editingPromoId) {
      updatePromo(editingPromoId, formData);
    } else {
      addPromo(formData);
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
              Total Promo
            </span>
            <span className="text-xl sm:text-2xl font-black text-slate-900 mt-1 block">
              {totalPromos}
            </span>
            <span className="text-[11px] text-slate-500 font-medium mt-0.5 block">
              Tercatat di Sistem
            </span>
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <Percent className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Aktif Tayang
            </span>
            <span className="text-xl sm:text-2xl font-black text-emerald-700 mt-1 block">
              {activePromos}
            </span>
            <span className="text-[11px] text-emerald-600 font-semibold mt-0.5 inline-flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Tampil di Beranda
            </span>
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
            <Eye className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Disembunyikan
            </span>
            <span className="text-xl sm:text-2xl font-black text-slate-700 mt-1 block">
              {inactivePromos}
            </span>
            <span className="text-[11px] text-slate-400 font-medium mt-0.5 block">
              Draf / Kedaluwarsa
            </span>
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
            <EyeOff className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Kode Voucher
            </span>
            <span className="text-xl sm:text-2xl font-black text-amber-600 mt-1 block">
              {voucherCount}
            </span>
            <span className="text-[11px] text-slate-500 font-medium mt-0.5 block">
              Kupon Siap Pakai
            </span>
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
            <Tag className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Header & Add Button */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xs">
        <div>
          <h2 className="font-black text-slate-900 text-lg sm:text-xl leading-tight">
            Promosi, Diskon & Banner Apotek
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Kelola promo khusus, diskon tebus obat, serta voucher kesehatan yang tampil pada beranda publik
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white px-4 py-2.5 rounded-xl font-bold text-xs shadow-xs transition-colors cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>+ Tambah Promo Baru</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari judul promo atau kode voucher..."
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

        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          {[
            { id: 'all', label: `Semua (${totalPromos})` },
            { id: 'active', label: `Aktif (${activePromos})` },
            { id: 'inactive', label: `Nonaktif (${inactivePromos})` }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id as any)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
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

      {/* Floating Bulk Action Bar */}
      {selectedIds.length > 0 && (
        <div className="sticky top-20 z-30 bg-slate-900 text-white p-3.5 sm:p-4 rounded-2xl shadow-xl border border-slate-700 flex flex-wrap items-center justify-between gap-3 animate-in fade-in-50 duration-200">
          <div className="flex items-center gap-3">
            <span className="w-6 h-6 rounded-full bg-emerald-500 text-slate-950 font-black text-xs flex items-center justify-center">
              {selectedIds.length}
            </span>
            <span className="text-xs font-bold text-slate-200">
              Promo Terpilih
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                bulkTogglePromoStatus(selectedIds, true);
                setSelectedIds([]);
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Aktifkan</span>
            </button>

            <button
              onClick={() => {
                bulkTogglePromoStatus(selectedIds, false);
                setSelectedIds([]);
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold text-xs transition-colors cursor-pointer"
            >
              <EyeOff className="w-3.5 h-3.5" />
              <span>Nonaktifkan</span>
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

      {/* Promos Grid */}
      {filteredPromos.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-2xs">
          <Tag className="w-12 h-12 mx-auto text-slate-300 mb-3" />
          <h3 className="font-extrabold text-slate-900 text-base">Tidak ada promo ditemukan</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
            {searchQuery ? 'Coba sesuaikan filter atau kata kunci pencarian Anda' : 'Buat promo baru untuk menarik minat pengunjung apotek.'}
          </p>
          {!searchQuery && (
            <button
              onClick={openAddModal}
              className="mt-4 inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Promo Pertama</span>
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPromos.map((promo) => {
            const isSelected = selectedIds.includes(promo.id);

            return (
              <div
                key={promo.id}
                className={`bg-white rounded-3xl border overflow-hidden shadow-2xs flex flex-col justify-between transition-all hover:shadow-md ${
                  isSelected
                    ? 'ring-2 ring-emerald-500 border-emerald-300'
                    : promo.isActive
                    ? 'border-slate-200'
                    : 'border-slate-200 opacity-70 bg-slate-50/40'
                }`}
              >
                <div>
                  {/* Banner Image Preview */}
                  <div className="relative h-44 bg-slate-100 overflow-hidden group">
                    <img
                      src={promo.image}
                      alt={promo.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />

                    {/* Selection Checkbox */}
                    <div className="absolute top-3 left-3 z-10">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleToggleSelect(promo.id)}
                        className="w-5 h-5 rounded-md bg-white/90 text-emerald-600 focus:ring-emerald-500 cursor-pointer shadow-sm"
                      />
                    </div>

                    {/* Discount Badge */}
                    <div className="absolute bottom-3 left-3 bg-rose-600 text-white font-black text-xs px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5" />
                      <span>{promo.discountText}</span>
                    </div>

                    {/* Status Pill */}
                    <div className="absolute top-3 right-3">
                      <button
                        onClick={() => togglePromoStatus(promo.id)}
                        className={`px-3 py-1 rounded-full text-[10px] font-black border shadow-sm transition-colors cursor-pointer flex items-center gap-1.5 ${
                          promo.isActive
                            ? 'bg-emerald-500 text-white border-emerald-600 hover:bg-emerald-600'
                            : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
                        }`}
                        title="Klik untuk ubah status tayang"
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${promo.isActive ? 'bg-white' : 'bg-slate-400'}`} />
                        <span>{promo.isActive ? 'Aktif Tayang' : 'Nonaktif'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 space-y-3">
                    <h3 className="font-extrabold text-slate-900 text-base leading-snug">
                      {promo.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {promo.description || <span className="text-slate-400 italic">Tidak ada rincian deskripsi</span>}
                    </p>

                    <div className="flex items-center gap-2 text-xs text-slate-500 pt-2 border-t border-slate-100 font-medium">
                      <Calendar className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span className="truncate">
                        {promo.startDate} - {promo.endDate}
                      </span>
                    </div>

                    {promo.code && (
                      <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-900 text-xs font-mono font-bold flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <Tag className="w-3.5 h-3.5 text-emerald-700" />
                          <span>{promo.code}</span>
                        </div>
                        <button
                          onClick={() => handleCopyCode(promo.code!)}
                          className="text-emerald-700 hover:text-emerald-900 p-1 rounded-md hover:bg-emerald-100 transition-colors"
                          title="Salin Kode Voucher"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer Controls */}
                <div className="p-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-slate-400 font-medium">
                    {promo.isActive ? 'Tampil Publik' : 'Disembunyikan'}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => openEditModal(promo)}
                      className="p-2 rounded-xl text-slate-600 hover:text-emerald-700 hover:bg-white border border-transparent hover:border-slate-200 transition-colors"
                      title="Edit Promo"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setPromoToDelete(promo)}
                      className="p-2 rounded-xl text-slate-600 hover:text-rose-700 hover:bg-white border border-transparent hover:border-slate-200 transition-colors"
                      title="Hapus Promo"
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
        isOpen={!!promoToDelete}
        onClose={() => setPromoToDelete(null)}
        onConfirm={() => {
          if (promoToDelete) {
            deletePromo(promoToDelete.id);
            setPromoToDelete(null);
          }
        }}
        title="Hapus Promo Apotek?"
        itemName={promoToDelete?.title || ''}
        itemSubtitle={`Periode: ${promoToDelete?.startDate} - ${promoToDelete?.endDate} • ${promoToDelete?.discountText}`}
        description="Banner promosi ini akan dihapus permanen dari sistem dan tidak akan tampil lagi di website."
        confirmButtonText="Ya, Hapus Promo"
      />

      {/* Safety Bulk Delete Modal */}
      <GenericBulkDeleteModal
        isOpen={isBulkDeleteModalOpen}
        onClose={() => setIsBulkDeleteModalOpen(false)}
        onConfirm={() => {
          bulkDeletePromos(selectedIds);
          setSelectedIds([]);
          setIsBulkDeleteModalOpen(false);
        }}
        count={selectedIds.length}
        entityName="Promo"
        sampleNames={promos.filter((p) => selectedIds.includes(p.id)).map((p) => p.title)}
      />

      {/* Full Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-xl w-full shadow-2xl border border-slate-200 space-y-5 animate-in zoom-in-95 duration-150 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <Percent className="w-5 h-5" />
                </div>
                <h3 className="font-black text-slate-900 text-base">
                  {editingPromoId ? 'Edit Promosi & Diskon' : 'Tambah Promosi Baru'}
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
                  Judul Promo *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Promo Ramadhan Sehat & Bugar"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-semibold"
                />
              </div>

              {/* Discount Preset Chips */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Label / Badge Diskon
                </label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {discountPresets.map((preset) => (
                    <button
                      type="button"
                      key={preset}
                      onClick={() => setFormData({ ...formData, discountText: preset })}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                        formData.discountText === preset
                          ? 'bg-rose-600 text-white shadow-xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  placeholder="Contoh: Diskon 25%"
                  value={formData.discountText}
                  onChange={(e) => setFormData({ ...formData, discountText: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Kode Kupon / Voucher (Opsional)
                  </label>
                  <input
                    type="text"
                    placeholder="SEHAT25"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white font-mono uppercase focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Status Penayangan
                  </label>
                  <select
                    value={formData.isActive ? 'true' : 'false'}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.value === 'true' })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-semibold"
                  >
                    <option value="true">Tayangkan di Beranda (Aktif)</option>
                    <option value="false">Simpan sebagai Draf (Nonaktif)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Tanggal Mulai
                  </label>
                  <input
                    type="text"
                    placeholder="1 Maret 2026"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Tanggal Berakhir
                  </label>
                  <input
                    type="text"
                    placeholder="31 Maret 2026"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* Banner Image Selection */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Gambar Banner URL
                </label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {bannerPresets.map((preset) => (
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
                  Deskripsi & Syarat Ketentuan Promo
                </label>
                <textarea
                  rows={2}
                  placeholder="Jelaskan produk apa saja yang mendapat diskon dan syarat penggunaannya..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {/* Live Preview Box */}
              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Preview Tampilan Banner
                </span>
                <div className="flex items-center gap-3 bg-white p-2.5 rounded-xl border border-slate-200">
                  <img
                    src={formData.image}
                    alt="Preview"
                    className="w-16 h-12 object-cover rounded-lg bg-slate-100 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="inline-block px-2 py-0.5 rounded-md bg-rose-600 text-white font-extrabold text-[10px]">
                      {formData.discountText || 'Promo'}
                    </span>
                    <h4 className="font-extrabold text-slate-900 text-xs truncate mt-0.5">
                      {formData.title || 'Judul Promosi'}
                    </h4>
                    <p className="text-[10px] text-slate-400">
                      {formData.startDate} - {formData.endDate}
                    </p>
                  </div>
                </div>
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
                  {editingPromoId ? 'Simpan Perubahan' : 'Terbitkan Promo'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
