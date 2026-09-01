import React, { useState } from 'react';
import { usePharmacy } from '../../context/PharmacyContext';
import { Medicine, StockStatus } from '../../types/pharmacy';
import { DeleteMedicineModal, BulkDeleteModal } from './SafetyModals';
import {
  Search,
  Plus,
  Edit2,
  Trash2,
  FileText,
  CheckCircle,
  X,
  AlertTriangle,
  ChevronDown,
  Filter,
  Image as ImageIcon,
  Check,
  RotateCcw,
  Zap,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Sparkles,
  Layers,
  ChevronRight
} from 'lucide-react';

type SortField = 'name' | 'category' | 'price' | 'stockStatus' | 'stockCount';
type SortOrder = 'asc' | 'desc';

export const MedicineManagement: React.FC = () => {
  const {
    medicines,
    categories,
    addMedicine,
    updateMedicine,
    deleteMedicine,
    updateMedicineStockStatus,
    bulkUpdateMedicineStock,
    bulkUpdateMedicineCategory,
    bulkDeleteMedicines,
    setIsQuickStockUpdateOpen,
    showToast
  } = usePharmacy();

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedStock, setSelectedStock] = useState('Semua');

  // Sorting
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');

  // Selection for Bulk Actions
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [bulkCategoryDropdown, setBulkCategoryDropdown] = useState(false);
  const [bulkStockDropdown, setBulkStockDropdown] = useState(false);

  // Quick Add Inline State
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [quickAddName, setQuickAddName] = useState('');
  const [quickAddCategory, setQuickAddCategory] = useState(categories[0]?.name || 'Obat Bebas');
  const [quickAddPrice, setQuickAddPrice] = useState('');
  const [quickAddDosage, setQuickAddDosage] = useState('500 mg');
  const [quickAddStock, setQuickAddStock] = useState<StockStatus>('tersedia');

  // Modals & Popovers
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMedicineId, setEditingMedicineId] = useState<string | null>(null);
  const [activeInlineDropdownId, setActiveInlineDropdownId] = useState<string | null>(null);

  // Safety Delete Modals State
  const [medicineToDelete, setMedicineToDelete] = useState<Medicine | null>(null);
  const [isBulkDeleteModalOpen, setIsBulkDeleteModalOpen] = useState(false);

  // Full Form fields
  const [formData, setFormData] = useState<{
    name: string;
    genericName: string;
    category: string;
    dosage: string;
    unit: string;
    price: string;
    stockStatus: StockStatus;
    stockCount: number;
    requiresPrescription: boolean;
    bpomNumber: string;
    description: string;
    composition: string;
    indication: string;
    dosageInstruction: string;
    sideEffects: string;
    image: string;
    isActive: boolean;
  }>({
    name: '',
    genericName: '',
    category: categories[0]?.name || 'Obat Bebas',
    dosage: '500 mg',
    unit: 'Strip @ 10 Tablet',
    price: '10000',
    stockStatus: 'tersedia',
    stockCount: 50,
    requiresPrescription: false,
    bpomNumber: 'DBL9504309804A1',
    description: '',
    composition: '',
    indication: '',
    dosageInstruction: '',
    sideEffects: '',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80',
    isActive: true
  });

  // Filter medicines
  const filteredMedicines = medicines.filter((med) => {
    if (selectedCategory !== 'Semua' && med.category !== selectedCategory) {
      return false;
    }
    if (selectedStock !== 'Semua' && med.stockStatus !== selectedStock) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        med.name.toLowerCase().includes(q) ||
        med.genericName.toLowerCase().includes(q) ||
        med.bpomNumber.toLowerCase().includes(q)
      );
    }
    return true;
  });

  // Sort medicines
  const sortedMedicines = [...filteredMedicines].sort((a, b) => {
    let result = 0;
    if (sortField === 'name') {
      result = a.name.localeCompare(b.name);
    } else if (sortField === 'category') {
      result = a.category.localeCompare(b.category);
    } else if (sortField === 'price') {
      const pA = a.price || 0;
      const pB = b.price || 0;
      result = pA - pB;
    } else if (sortField === 'stockStatus') {
      result = a.stockStatus.localeCompare(b.stockStatus);
    } else if (sortField === 'stockCount') {
      result = a.stockCount - b.stockCount;
    }
    return sortOrder === 'asc' ? result : -result;
  });

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  // Selection handlers
  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedIds(sortedMedicines.map((m) => m.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectOne = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Quick Add submit
  const handleQuickAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickAddName.trim()) {
      showToast('Masukkan nama obat');
      return;
    }

    const priceNum = quickAddPrice ? parseInt(quickAddPrice.replace(/\D/g, ''), 10) : 10000;

    addMedicine({
      name: quickAddName.trim(),
      genericName: quickAddName.trim(),
      category: quickAddCategory,
      dosage: quickAddDosage || '500 mg',
      unit: 'Satuan',
      price: priceNum,
      stockStatus: quickAddStock,
      stockCount: quickAddStock === 'habis' ? 0 : 50,
      requiresPrescription: quickAddCategory.toLowerCase().includes('keras') || quickAddCategory.toLowerCase().includes('resep'),
      bpomNumber: 'DBL' + Math.floor(1000000000 + Math.random() * 9000000000) + 'A1',
      description: 'Obat terdaftar di Apotek Sehat Bersama.',
      composition: 'Sesuai standar farmakope.',
      indication: 'Sesuai indikasi medis tertera pada kemasan.',
      dosageInstruction: 'Minum sesuai petunjuk dokter atau apoteker.',
      sideEffects: 'Konsultasikan bila timbul efek samping.',
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80',
      isActive: true
    });

    setQuickAddName('');
    setQuickAddPrice('');
    setIsQuickAddOpen(false);
  };

  // Full Modal handlers
  const openAddModal = () => {
    setEditingMedicineId(null);
    setFormData({
      name: '',
      genericName: '',
      category: categories[0]?.name || 'Obat Bebas',
      dosage: '500 mg',
      unit: 'Strip @ 10 Tablet',
      price: '15000',
      stockStatus: 'tersedia',
      stockCount: 50,
      requiresPrescription: false,
      bpomNumber: 'DBL' + Math.floor(1000000000 + Math.random() * 9000000000) + 'A1',
      description: '',
      composition: '',
      indication: '',
      dosageInstruction: '',
      sideEffects: '',
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80',
      isActive: true
    });
    setIsModalOpen(true);
  };

  const openEditModal = (med: Medicine) => {
    setEditingMedicineId(med.id);
    setFormData({
      name: med.name,
      genericName: med.genericName,
      category: med.category,
      dosage: med.dosage,
      unit: med.unit,
      price: med.price !== null ? med.price.toString() : '',
      stockStatus: med.stockStatus,
      stockCount: med.stockCount,
      requiresPrescription: med.requiresPrescription,
      bpomNumber: med.bpomNumber,
      description: med.description,
      composition: med.composition,
      indication: med.indication,
      dosageInstruction: med.dosageInstruction,
      sideEffects: med.sideEffects,
      image: med.image,
      isActive: med.isActive
    });
    setIsModalOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      showToast('Nama obat tidak boleh kosong');
      return;
    }

    const payload = {
      name: formData.name.trim(),
      genericName: formData.genericName.trim() || formData.name.trim(),
      category: formData.category,
      dosage: formData.dosage || '-',
      unit: formData.unit || 'Satuan',
      price: formData.price ? parseInt(formData.price.replace(/\D/g, ''), 10) : null,
      stockStatus: formData.stockStatus,
      stockCount: Number(formData.stockCount) || 0,
      requiresPrescription: formData.requiresPrescription,
      bpomNumber: formData.bpomNumber || 'BPOM-REG',
      description: formData.description || 'Deskripsi obat lengkap di Apotek Sehat Bersama.',
      composition: formData.composition || 'Sesuai dengan komposisi resmi pabrik.',
      indication: formData.indication || 'Sesuai indikasi medis tertera pada kemasan.',
      dosageInstruction: formData.dosageInstruction || 'Minum sesuai anjuran dokter atau apoteker.',
      sideEffects: formData.sideEffects || 'Konsultasikan bila terjadi reaksi alergi.',
      image: formData.image || 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80',
      isActive: formData.isActive
    };

    if (editingMedicineId) {
      updateMedicine(editingMedicineId, payload);
    } else {
      addMedicine(payload);
    }

    setIsModalOpen(false);
  };

  const isAllSelected = sortedMedicines.length > 0 && selectedIds.length === sortedMedicines.length;

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-20">
      {/* 1. Header with Search, Category Filter, and Add Actions */}
      <div className="sticky top-16 z-20 bg-white/95 backdrop-blur-md p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xs space-y-3">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
          {/* Search Bar */}
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Cari obat (nama, zat aktif, BPOM)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          </div>

          {/* Filters & Actions */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="Semua">Semua Kategori ({medicines.length})</option>
              {categories.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>

            {/* Stock Filter */}
            <select
              value={selectedStock}
              onChange={(e) => setSelectedStock(e.target.value)}
              className="px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="Semua">Semua Status Stok</option>
              <option value="tersedia">Tersedia</option>
              <option value="stok_terbatas">Stok Terbatas</option>
              <option value="habis">Habis</option>
            </select>

            {/* Quick Add Toggle Button */}
            <button
              onClick={() => setIsQuickAddOpen(!isQuickAddOpen)}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                isQuickAddOpen
                  ? 'bg-slate-900 text-white shadow-2xs'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
              title="Tambah obat cepat tanpa modal penuh"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Input Cepat</span>
            </button>

            {/* Full Add Modal Button */}
            <button
              onClick={openAddModal}
              className="inline-flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white px-3.5 py-2 rounded-xl font-bold text-xs shadow-xs transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>+ Tambah Obat</span>
            </button>
          </div>
        </div>

        {/* Quick Add Inline Form Banner */}
        {isQuickAddOpen && (
          <form
            onSubmit={handleQuickAddSubmit}
            className="p-4 bg-emerald-50/80 rounded-2xl border border-emerald-200/80 animate-in fade-in-50 duration-150 space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-900">
                <Zap className="w-4 h-4 text-emerald-600 fill-emerald-600" />
                <span>Tambah Obat Cepat (Form Sederhana)</span>
              </div>
              <button
                type="button"
                onClick={openAddModal}
                className="text-[11px] font-bold text-emerald-700 hover:underline"
              >
                Atau Buka Form Detail Lengkap ➔
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
              <div className="sm:col-span-4">
                <input
                  type="text"
                  placeholder="Nama Obat (mis: Paracetamol 500mg)"
                  value={quickAddName}
                  onChange={(e) => setQuickAddName(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-white border border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-semibold"
                  autoFocus
                />
              </div>

              <div className="sm:col-span-3">
                <select
                  value={quickAddCategory}
                  onChange={(e) => setQuickAddCategory(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-white border border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-semibold"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <input
                  type="text"
                  placeholder="Harga (Rp)"
                  value={quickAddPrice}
                  onChange={(e) => setQuickAddPrice(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-white border border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-semibold"
                />
              </div>

              <div className="sm:col-span-3 flex items-center gap-2">
                <select
                  value={quickAddStock}
                  onChange={(e) => setQuickAddStock(e.target.value as StockStatus)}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-white border border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-semibold"
                >
                  <option value="tersedia">Tersedia</option>
                  <option value="stok_terbatas">Terbatas</option>
                  <option value="habis">Habis</option>
                </select>

                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black transition-colors cursor-pointer shrink-0"
                >
                  Simpan
                </button>
              </div>
            </div>
          </form>
        )}
      </div>

      {/* 2. Medicines Data Table with Multi-Select and Inline Edits */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50/90 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider select-none">
              <tr>
                {/* Select All Checkbox */}
                <th className="py-3.5 px-4 w-10 text-center">
                  <input
                    type="checkbox"
                    checked={isAllSelected}
                    onChange={handleSelectAll}
                    className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                    aria-label="Pilih Semua"
                  />
                </th>

                {/* Sortable Column: Produk */}
                <th
                  onClick={() => toggleSort('name')}
                  className="py-3.5 px-4 cursor-pointer hover:text-slate-900 group"
                >
                  <div className="flex items-center gap-1.5">
                    <span>Produk</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400 group-hover:text-slate-700" />
                  </div>
                </th>

                {/* Sortable Column: Kategori */}
                <th
                  onClick={() => toggleSort('category')}
                  className="py-3.5 px-4 cursor-pointer hover:text-slate-900 group"
                >
                  <div className="flex items-center gap-1.5">
                    <span>Kategori</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400 group-hover:text-slate-700" />
                  </div>
                </th>

                {/* Sortable Column: Harga */}
                <th
                  onClick={() => toggleSort('price')}
                  className="py-3.5 px-4 cursor-pointer hover:text-slate-900 group"
                >
                  <div className="flex items-center gap-1.5">
                    <span>Harga (Rp)</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400 group-hover:text-slate-700" />
                  </div>
                </th>

                {/* Sortable Column: Status Stok (Inline Dropdown) */}
                <th
                  onClick={() => toggleSort('stockStatus')}
                  className="py-3.5 px-4 cursor-pointer hover:text-slate-900 group"
                >
                  <div className="flex items-center gap-1.5">
                    <span>Status Stok (Klik Badge)</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400 group-hover:text-slate-700" />
                  </div>
                </th>

                <th className="py-3.5 px-4">Syarat Resep</th>
                <th className="py-3.5 px-4 text-right">Aksi</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {sortedMedicines.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-16 text-center text-slate-400 space-y-2">
                    <p className="font-bold text-slate-700 text-sm">Tidak ada obat ditemukan</p>
                    <p className="text-xs">Coba ubah kata kunci pencarian atau reset filter.</p>
                  </td>
                </tr>
              ) : (
                sortedMedicines.map((med) => {
                  const isSelected = selectedIds.includes(med.id);
                  const isInlineOpen = activeInlineDropdownId === med.id;

                  return (
                    <tr
                      key={med.id}
                      className={`transition-colors ${
                        isSelected ? 'bg-emerald-50/60' : 'hover:bg-slate-50/70'
                      }`}
                    >
                      {/* Checkbox */}
                      <td className="py-3.5 px-4 text-center">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleSelectOne(med.id)}
                          className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                        />
                      </td>

                      {/* Product Thumbnail & Name */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={med.image}
                            alt={med.name}
                            className="w-11 h-11 rounded-xl object-contain bg-slate-50 border border-slate-200 p-1 shrink-0"
                          />
                          <div className="min-w-0">
                            <h4 className="font-extrabold text-slate-900 text-xs sm:text-sm truncate max-w-xs">
                              {med.name}
                            </h4>
                            <p className="text-[11px] text-slate-400 truncate max-w-xs">
                              {med.genericName} • {med.dosage}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="py-3.5 px-4">
                        <span className="inline-block px-2.5 py-0.5 rounded-lg bg-slate-100 text-slate-700 font-semibold text-[11px]">
                          {med.category}
                        </span>
                      </td>

                      {/* Price */}
                      <td className="py-3.5 px-4 font-bold text-slate-900">
                        {med.price !== null ? `Rp ${med.price.toLocaleString('id-ID')}` : 'Hubungi Kami'}
                        <span className="block text-[10px] text-slate-400 font-normal">
                          /{med.unit.split('@')[0]}
                        </span>
                      </td>

                      {/* Stock Status with Inline Dropdown */}
                      <td className="py-3.5 px-4 relative">
                        <div className="inline-block relative">
                          <button
                            type="button"
                            onClick={() => setActiveInlineDropdownId(isInlineOpen ? null : med.id)}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                              med.stockStatus === 'tersedia'
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                                : med.stockStatus === 'stok_terbatas'
                                ? 'bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100'
                                : 'bg-rose-50 border-rose-200 text-rose-700 hover:bg-rose-100'
                            }`}
                            title="Klik untuk ubah status stok secara instan"
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                med.stockStatus === 'tersedia'
                                  ? 'bg-emerald-500'
                                  : med.stockStatus === 'stok_terbatas'
                                  ? 'bg-amber-500'
                                  : 'bg-rose-500'
                              }`}
                            />
                            <span>
                              {med.stockStatus === 'tersedia'
                                ? 'Tersedia'
                                : med.stockStatus === 'stok_terbatas'
                                ? 'Terbatas'
                                : 'Habis'}
                            </span>
                            <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                          </button>

                          {/* Popover Inline Dropdown */}
                          {isInlineOpen && (
                            <>
                              <div
                                className="fixed inset-0 z-20"
                                onClick={() => setActiveInlineDropdownId(null)}
                              />
                              <div className="absolute left-0 top-full mt-1.5 w-36 bg-white rounded-xl shadow-xl border border-slate-200 py-1 z-30 animate-in fade-in-50 duration-150">
                                <button
                                  type="button"
                                  onClick={() => {
                                    updateMedicineStockStatus(med.id, 'tersedia');
                                    setActiveInlineDropdownId(null);
                                  }}
                                  className="w-full text-left px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-50 flex items-center gap-2"
                                >
                                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                                  <span>Tersedia</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    updateMedicineStockStatus(med.id, 'stok_terbatas');
                                    setActiveInlineDropdownId(null);
                                  }}
                                  className="w-full text-left px-3 py-1.5 text-xs font-semibold text-amber-700 hover:bg-amber-50 flex items-center gap-2"
                                >
                                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                                  <span>Stok Terbatas</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    updateMedicineStockStatus(med.id, 'habis');
                                    setActiveInlineDropdownId(null);
                                  }}
                                  className="w-full text-left px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 flex items-center gap-2"
                                >
                                  <span className="w-2 h-2 rounded-full bg-rose-500" />
                                  <span>Habis</span>
                                </button>
                              </div>
                            </>
                          )}
                        </div>
                      </td>

                      {/* Prescription */}
                      <td className="py-3.5 px-4">
                        {med.requiresPrescription ? (
                          <span className="inline-block px-2 py-0.5 rounded text-[10px] font-extrabold bg-rose-50 text-rose-700 border border-rose-200">
                            Resep Dokter
                          </span>
                        ) : (
                          <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600">
                            Tanpa Resep
                          </span>
                        )}
                      </td>

                      {/* Actions (Edit / Delete) */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditModal(med)}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-emerald-700 hover:bg-emerald-50 transition-colors"
                            title="Edit Data Lengkap"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setMedicineToDelete(med)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                            title="Hapus Obat"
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
      </div>

      {/* 3. Floating Bottom Bulk Action Bar */}
      {selectedIds.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-slate-950 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-slate-700 flex flex-wrap items-center gap-3 animate-in slide-in-from-bottom-5 duration-200">
          <div className="flex items-center gap-2 border-r border-slate-700 pr-3">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            <span className="font-extrabold text-xs">
              {selectedIds.length} obat dipilih
            </span>
          </div>

          {/* Bulk Change Stock Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setBulkStockDropdown(!bulkStockDropdown);
                setBulkCategoryDropdown(false);
              }}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>Ubah Status Stok</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {bulkStockDropdown && (
              <div className="absolute bottom-full mb-2 left-0 w-36 bg-white text-slate-900 rounded-xl shadow-2xl border border-slate-200 py-1 z-50">
                <button
                  type="button"
                  onClick={() => {
                    bulkUpdateMedicineStock(selectedIds, 'tersedia');
                    setBulkStockDropdown(false);
                  }}
                  className="w-full text-left px-3 py-1.5 text-xs font-semibold hover:bg-emerald-50 text-emerald-700"
                >
                  Semua Tersedia
                </button>
                <button
                  type="button"
                  onClick={() => {
                    bulkUpdateMedicineStock(selectedIds, 'stok_terbatas');
                    setBulkStockDropdown(false);
                  }}
                  className="w-full text-left px-3 py-1.5 text-xs font-semibold hover:bg-amber-50 text-amber-700"
                >
                  Semua Terbatas
                </button>
                <button
                  type="button"
                  onClick={() => {
                    bulkUpdateMedicineStock(selectedIds, 'habis');
                    setBulkStockDropdown(false);
                  }}
                  className="w-full text-left px-3 py-1.5 text-xs font-semibold hover:bg-rose-50 text-rose-700"
                >
                  Semua Habis
                </button>
              </div>
            )}
          </div>

          {/* Bulk Change Category Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setBulkCategoryDropdown(!bulkCategoryDropdown);
                setBulkStockDropdown(false);
              }}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>Ubah Kategori</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {bulkCategoryDropdown && (
              <div className="absolute bottom-full mb-2 left-0 w-44 bg-white text-slate-900 rounded-xl shadow-2xl border border-slate-200 py-1 z-50 max-h-48 overflow-y-auto">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      bulkUpdateMedicineCategory(selectedIds, cat.name);
                      setBulkCategoryDropdown(false);
                    }}
                    className="w-full text-left px-3 py-1.5 text-xs font-semibold hover:bg-slate-100 text-slate-800 truncate"
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Bulk Delete */}
          <button
            type="button"
            onClick={() => setIsBulkDeleteModalOpen(true)}
            className="px-3 py-1.5 rounded-xl bg-rose-600/90 hover:bg-rose-600 text-white text-xs font-bold transition-colors inline-flex items-center gap-1 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Hapus Terpilih</span>
          </button>

          {/* Deselect All */}
          <button
            type="button"
            onClick={() => setSelectedIds([])}
            className="text-xs text-slate-400 hover:text-white px-2 py-1 transition-colors cursor-pointer"
          >
            Batal
          </button>
        </div>
      )}

      {/* 4. Full Edit / Add Medicine Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-2xs flex items-center justify-center p-4 animate-in fade-in-50 duration-150">
          <div
            className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="text-lg font-black text-slate-900">
                {editingMedicineId ? 'Edit Data Obat Lengkap' : 'Tambah Obat Baru'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Nama Dagang / Merek *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    placeholder="mis: Panadol Extra"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Nama Generik / Zat Aktif
                  </label>
                  <input
                    type="text"
                    value={formData.genericName}
                    onChange={(e) => setFormData({ ...formData, genericName: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    placeholder="mis: Paracetamol 500mg, Caffeine 65mg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Kategori Obat
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-semibold"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Dosis / Kekuatan
                  </label>
                  <input
                    type="text"
                    value={formData.dosage}
                    onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    placeholder="mis: 500 mg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Satuan Kemasan
                  </label>
                  <input
                    type="text"
                    value={formData.unit}
                    onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    placeholder="mis: Strip @ 10 Tablet"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Harga Jual (Rp)
                  </label>
                  <input
                    type="text"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    placeholder="mis: 14500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Status Ketersediaan Stok
                  </label>
                  <select
                    value={formData.stockStatus}
                    onChange={(e) => setFormData({ ...formData, stockStatus: e.target.value as StockStatus })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-semibold"
                  >
                    <option value="tersedia">Tersedia</option>
                    <option value="stok_terbatas">Stok Terbatas</option>
                    <option value="habis">Habis</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Jumlah Stok Fisik (Unit)
                  </label>
                  <input
                    type="number"
                    value={formData.stockCount}
                    onChange={(e) => setFormData({ ...formData, stockCount: parseInt(e.target.value, 10) || 0 })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nomor Izin Edar BPOM
                </label>
                <input
                  type="text"
                  value={formData.bpomNumber}
                  onChange={(e) => setFormData({ ...formData, bpomNumber: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
                  placeholder="mis: DBL9504309804A1"
                />
              </div>

              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
                <input
                  type="checkbox"
                  id="requiresPrescription"
                  checked={formData.requiresPrescription}
                  onChange={(e) => setFormData({ ...formData, requiresPrescription: e.target.checked })}
                  className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
                />
                <label htmlFor="requiresPrescription" className="text-xs font-bold text-slate-800 cursor-pointer">
                  Wajib Resep Dokter (Obat Keras / Golongan G)
                </label>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Indikasi / Khasiat
                </label>
                <textarea
                  rows={2}
                  value={formData.indication}
                  onChange={(e) => setFormData({ ...formData, indication: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="Meringankan sakit kepala, sakit gigi, demam..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  URL Foto Produk
                </label>
                <input
                  type="url"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 text-xs font-bold rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-bold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs"
                >
                  {editingMedicineId ? 'Simpan Perubahan' : 'Tambahkan ke Katalog'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 5. Safety Delete Modals */}
      <DeleteMedicineModal
        medicine={medicineToDelete}
        isOpen={Boolean(medicineToDelete)}
        onClose={() => setMedicineToDelete(null)}
        onConfirm={() => {
          if (medicineToDelete) {
            deleteMedicine(medicineToDelete.id);
            setMedicineToDelete(null);
          }
        }}
      />

      <BulkDeleteModal
        count={selectedIds.length}
        sampleNames={sortedMedicines.filter((m) => selectedIds.includes(m.id)).map((m) => m.name)}
        isOpen={isBulkDeleteModalOpen}
        onClose={() => setIsBulkDeleteModalOpen(false)}
        onConfirm={() => {
          bulkDeleteMedicines(selectedIds);
          setSelectedIds([]);
          setIsBulkDeleteModalOpen(false);
        }}
      />
    </div>
  );
};
