import React, { useState, useMemo } from 'react';
import { usePharmacy } from '../../context/PharmacyContext';
import {
  Search,
  Filter,
  Pill,
  FileText,
  MessageCircle,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  SlidersHorizontal,
  Check
} from 'lucide-react';

export const CatalogPage: React.FC = () => {
  const {
    medicines,
    categories,
    catalogSearchQuery,
    setCatalogSearchQuery,
    catalogCategoryFilter,
    setCatalogCategoryFilter,
    catalogStockFilter,
    setCatalogStockFilter,
    catalogPrescriptionFilter,
    setCatalogPrescriptionFilter,
    navigateToMedicineDetail,
    getWhatsAppUrl
  } = usePharmacy();

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Filter medicines
  const filteredMedicines = useMemo(() => {
    return medicines.filter((med) => {
      if (!med.isActive) return false;

      // Search query (matches name, genericName, indication, description)
      if (catalogSearchQuery.trim()) {
        const q = catalogSearchQuery.toLowerCase();
        const matchesQuery =
          med.name.toLowerCase().includes(q) ||
          med.genericName.toLowerCase().includes(q) ||
          med.indication.toLowerCase().includes(q) ||
          med.category.toLowerCase().includes(q);
        if (!matchesQuery) return false;
      }

      // Category filter
      if (catalogCategoryFilter !== 'Semua' && med.category !== catalogCategoryFilter) {
        return false;
      }

      // Stock status filter
      if (catalogStockFilter !== 'Semua' && med.stockStatus !== catalogStockFilter) {
        return false;
      }

      // Prescription filter
      if (catalogPrescriptionFilter !== null) {
        if (catalogPrescriptionFilter === true && !med.requiresPrescription) return false;
        if (catalogPrescriptionFilter === false && med.requiresPrescription) return false;
      }

      return true;
    });
  }, [medicines, catalogSearchQuery, catalogCategoryFilter, catalogStockFilter, catalogPrescriptionFilter]);

  // Reset page when filters change
  const totalPages = Math.ceil(filteredMedicines.length / itemsPerPage) || 1;
  const paginatedMedicines = filteredMedicines.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const resetAllFilters = () => {
    setCatalogSearchQuery('');
    setCatalogCategoryFilter('Semua');
    setCatalogStockFilter('Semua');
    setCatalogPrescriptionFilter(null);
    setCurrentPage(1);
  };

  const hasActiveFilters =
    catalogSearchQuery.trim() !== '' ||
    catalogCategoryFilter !== 'Semua' ||
    catalogStockFilter !== 'Semua' ||
    catalogPrescriptionFilter !== null;

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6 sm:space-y-8">
      {/* Header & Search Bar Banner */}
      <div className="bg-gradient-to-r from-emerald-700 to-teal-800 rounded-2xl sm:rounded-3xl p-5 sm:p-10 text-white shadow-lg space-y-4 sm:space-y-6">
        <div className="max-w-3xl space-y-1.5 sm:space-y-2">
          <span className="text-emerald-200 text-[10px] sm:text-xs font-bold uppercase tracking-wider block">
            Katalog Produk & Obat Lengkap
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Katalog Obat & Farmasi
          </h1>
          <p className="text-emerald-100 text-xs sm:text-base leading-relaxed">
            Cek ketersediaan stok obat, suplemen, dan alkes secara langsung di Apotek Sehat Bersama.
          </p>
        </div>

        {/* Catalog Search Input */}
        <div className="relative max-w-2xl">
          <div className="relative flex items-center bg-white rounded-2xl p-1 sm:p-1.5 shadow-md">
            <div className="pl-3 pr-2 text-emerald-600">
              <Search className="w-5 h-5" />
            </div>
            <input
              type="text"
              value={catalogSearchQuery}
              onChange={(e) => {
                setCatalogSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Cari nama obat, zat aktif (contoh: Paracetamol)..."
              className="w-full py-2 sm:py-2.5 px-1 sm:px-2 text-slate-800 placeholder-slate-400 text-sm sm:text-base focus:outline-none"
            />
            {catalogSearchQuery && (
              <button
                onClick={() => setCatalogSearchQuery('')}
                className="p-2 text-slate-400 hover:text-slate-600 cursor-pointer min-w-[36px] min-h-[36px] flex items-center justify-center"
                title="Hapus pencarian"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Mobile Horizontal Quick-Filter Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar lg:hidden pt-1">
          <button
            onClick={() => {
              setCatalogCategoryFilter('Semua');
              setCurrentPage(1);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors shrink-0 ${
              catalogCategoryFilter === 'Semua'
                ? 'bg-white text-emerald-800 shadow-xs'
                : 'bg-emerald-800/70 text-emerald-100 hover:bg-emerald-800'
            }`}
          >
            Semua
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                setCatalogCategoryFilter(c.name);
                setCurrentPage(1);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors shrink-0 ${
                catalogCategoryFilter === c.name
                  ? 'bg-white text-emerald-800 shadow-xs'
                  : 'bg-emerald-800/70 text-emerald-100 hover:bg-emerald-800'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Catalog Layout (Sidebar Filter + Medicine Grid) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 sm:gap-8 items-start">
        {/* Mobile Filter Trigger Button & Count */}
        <div className="lg:hidden flex items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-slate-200 shadow-2xs">
          <button
            onClick={() => setMobileFilterOpen(true)}
            className="inline-flex items-center gap-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 px-3.5 py-2 rounded-xl font-bold text-xs shadow-2xs cursor-pointer min-h-[40px]"
          >
            <SlidersHorizontal className="w-4 h-4 text-emerald-600" />
            <span>Filter Tambahan</span>
            {hasActiveFilters && (
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
            )}
          </button>

          <span className="text-xs text-slate-500 font-bold">
            {filteredMedicines.length} produk
          </span>
        </div>

        {/* Desktop Filter Sidebar */}
        <aside className="hidden lg:block space-y-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs sticky top-28">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2 font-extrabold text-slate-900 text-base">
              <Filter className="w-4 h-4 text-emerald-600" />
              <span>Filter Obat</span>
            </div>
            {hasActiveFilters && (
              <button
                onClick={resetAllFilters}
                className="text-xs text-emerald-600 hover:text-emerald-800 font-semibold cursor-pointer"
              >
                Reset Semua
              </button>
            )}
          </div>

          {/* Filter 1: Kategori */}
          <div className="space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500">
              Kategori Produk
            </h4>
            <div className="space-y-1">
              <button
                onClick={() => {
                  setCatalogCategoryFilter('Semua');
                  setCurrentPage(1);
                }}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                  catalogCategoryFilter === 'Semua'
                    ? 'bg-emerald-50 text-emerald-800 font-bold border border-emerald-200'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>Semua Kategori</span>
                <span className="text-[11px] text-slate-400">
                  {medicines.filter((m) => m.isActive).length}
                </span>
              </button>

              {categories.map((cat) => {
                const count = medicines.filter(
                  (m) => m.isActive && m.category === cat.name
                ).length;
                const isSelected = catalogCategoryFilter === cat.name;
                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setCatalogCategoryFilter(cat.name);
                      setCurrentPage(1);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-50 text-emerald-800 font-bold border border-emerald-200'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span className="truncate pr-2">{cat.name}</span>
                    <span className="text-[11px] text-slate-400 shrink-0">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filter 2: Status Stok */}
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500">
              Ketersediaan Stok
            </h4>
            <div className="space-y-1">
              {[
                { id: 'Semua', label: 'Semua Status' },
                { id: 'tersedia', label: 'Tersedia di Apotek', color: 'text-emerald-600' },
                { id: 'stok_terbatas', label: 'Stok Terbatas (<10)', color: 'text-amber-600' },
                { id: 'habis', label: 'Stok Habis', color: 'text-rose-600' },
              ].map((st) => (
                <button
                  key={st.id}
                  onClick={() => {
                    setCatalogStockFilter(st.id);
                    setCurrentPage(1);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                    catalogStockFilter === st.id
                      ? 'bg-emerald-50 text-emerald-800 font-bold border border-emerald-200'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span className={st.color || ''}>{st.label}</span>
                  {catalogStockFilter === st.id && (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Filter 3: Syarat Resep */}
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500">
              Syarat Resep
            </h4>
            <div className="space-y-1">
              <button
                onClick={() => {
                  setCatalogPrescriptionFilter(null);
                  setCurrentPage(1);
                }}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                  catalogPrescriptionFilter === null
                    ? 'bg-emerald-50 text-emerald-800 font-bold border border-emerald-200'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>Semua Jenis</span>
                {catalogPrescriptionFilter === null && <Check className="w-3.5 h-3.5 text-emerald-600" />}
              </button>
              <button
                onClick={() => {
                  setCatalogPrescriptionFilter(false);
                  setCurrentPage(1);
                }}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                  catalogPrescriptionFilter === false
                    ? 'bg-emerald-50 text-emerald-800 font-bold border border-emerald-200'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>Tanpa Resep (Bebas)</span>
                {catalogPrescriptionFilter === false && <Check className="w-3.5 h-3.5 text-emerald-600" />}
              </button>
              <button
                onClick={() => {
                  setCatalogPrescriptionFilter(true);
                  setCurrentPage(1);
                }}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                  catalogPrescriptionFilter === true
                    ? 'bg-emerald-50 text-emerald-800 font-bold border border-emerald-200'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>Wajib Resep Dokter</span>
                {catalogPrescriptionFilter === true && <Check className="w-3.5 h-3.5 text-emerald-600" />}
              </button>
            </div>
          </div>

          {/* Quick Help Card */}
          <div className="p-4 rounded-xl bg-emerald-50/80 border border-emerald-200 text-xs space-y-2">
            <p className="font-bold text-emerald-900">
              Tidak menemukan obat yang Anda cari?
            </p>
            <p className="text-emerald-700 leading-relaxed">
              Hubungi apoteker kami untuk cek ketersediaan di gudang atau pemesanan khusus.
            </p>
            <a
              href={getWhatsAppUrl('Halo Apotek Sehat Bersama, saya mencari obat yang tidak tercantum di katalog.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-emerald-800 hover:underline"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Tanya Apoteker</span>
            </a>
          </div>
        </aside>

        {/* Mobile Filter Bottom Sheet Modal */}
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end justify-center p-0">
            <div className="bg-white w-full max-w-lg rounded-t-3xl p-5 max-h-[85vh] overflow-y-auto space-y-5 animate-in slide-in-from-bottom duration-200 shadow-2xl">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-5 h-5 text-emerald-600" />
                  <h3 className="font-extrabold text-slate-900 text-base">Filter Katalog</h3>
                </div>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="p-2 rounded-xl text-slate-400 hover:text-slate-700 min-w-[40px] min-h-[40px] flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Category */}
              <div className="space-y-2">
                <h4 className="font-bold text-xs text-slate-500 uppercase tracking-wider">Kategori</h4>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setCatalogCategoryFilter('Semua')}
                    className={`p-2.5 rounded-xl text-xs font-bold text-left border ${
                      catalogCategoryFilter === 'Semua'
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                        : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    Semua Kategori
                  </button>
                  {categories.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setCatalogCategoryFilter(c.name)}
                      className={`p-2.5 rounded-xl text-xs font-bold text-left border truncate ${
                        catalogCategoryFilter === c.name
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                          : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Stock status */}
              <div className="space-y-2 pt-3 border-t border-slate-100">
                <h4 className="font-bold text-xs text-slate-500 uppercase tracking-wider">Status Stok</h4>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'Semua', label: 'Semua' },
                    { id: 'tersedia', label: 'Tersedia' },
                    { id: 'stok_terbatas', label: 'Stok Terbatas' },
                    { id: 'habis', label: 'Stok Habis' },
                  ].map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setCatalogStockFilter(s.id)}
                      className={`p-2.5 rounded-xl text-xs font-bold text-left border ${
                        catalogStockFilter === s.id
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                          : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Prescription */}
              <div className="space-y-2 pt-3 border-t border-slate-100">
                <h4 className="font-bold text-xs text-slate-500 uppercase tracking-wider">Resep Dokter</h4>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setCatalogPrescriptionFilter(null)}
                    className={`p-2 rounded-xl text-xs font-bold text-center border ${
                      catalogPrescriptionFilter === null
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                        : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    Semua
                  </button>
                  <button
                    onClick={() => setCatalogPrescriptionFilter(false)}
                    className={`p-2 rounded-xl text-xs font-bold text-center border ${
                      catalogPrescriptionFilter === false
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                        : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    Bebas
                  </button>
                  <button
                    onClick={() => setCatalogPrescriptionFilter(true)}
                    className={`p-2 rounded-xl text-xs font-bold text-center border ${
                      catalogPrescriptionFilter === true
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                        : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    Wajib Resep
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-slate-100 flex gap-2.5 sticky bottom-0 bg-white pb-2">
                <button
                  onClick={() => {
                    resetAllFilters();
                    setMobileFilterOpen(false);
                  }}
                  className="w-1/2 py-3 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold min-h-[44px]"
                >
                  Reset
                </button>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="w-1/2 py-3 rounded-xl bg-emerald-600 active:bg-emerald-700 text-white text-xs font-bold min-h-[44px] shadow-sm"
                >
                  Terapkan ({filteredMedicines.length})
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Medicine Listing (Right 3 cols) */}
        <div className="lg:col-span-3 space-y-4 sm:space-y-6">
          {/* Active filters pill list */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 bg-white p-3 sm:p-4 rounded-2xl border border-slate-200 text-xs">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-bold text-slate-500 text-[11px]">Filter:</span>
              <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-semibold text-[11px]">
                {catalogCategoryFilter}
              </span>
              {catalogStockFilter !== 'Semua' && (
                <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 font-semibold border border-emerald-200 text-[11px]">
                  Stok: {catalogStockFilter}
                </span>
              )}
              {catalogPrescriptionFilter !== null && (
                <span className="px-2 py-0.5 rounded-md bg-purple-50 text-purple-800 font-semibold border border-purple-200 text-[11px]">
                  {catalogPrescriptionFilter ? 'Wajib Resep' : 'Bebas'}
                </span>
              )}
              {catalogSearchQuery && (
                <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-900 font-semibold flex items-center gap-1 text-[11px]">
                  <span>"{catalogSearchQuery}"</span>
                  <X
                    className="w-3 h-3 cursor-pointer"
                    onClick={() => setCatalogSearchQuery('')}
                  />
                </span>
              )}
            </div>

            <span className="text-slate-500 font-medium text-[11px] ml-auto">
              {filteredMedicines.length} produk
            </span>
          </div>

          {/* Medicines Grid (2 cols on mobile, 3 cols on desktop) */}
          {paginatedMedicines.length === 0 ? (
            <div className="bg-white rounded-3xl p-8 sm:p-12 text-center border border-slate-200 space-y-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                <Pill className="w-7 h-7 sm:w-8 sm:h-8" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                Tidak ada produk yang cocok
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Coba periksa kembali ejaan nama obat Anda atau reset filter pencarian.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row justify-center gap-2 sm:gap-3">
                <button
                  onClick={resetAllFilters}
                  className="px-4 py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 transition-colors cursor-pointer"
                >
                  Reset Filter
                </button>
                <a
                  href={getWhatsAppUrl(`Halo Apotek Sehat Bersama, apakah tersedia obat: ${catalogSearchQuery}?`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 bg-slate-100 text-slate-800 rounded-xl text-xs font-bold hover:bg-slate-200 transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Tanya Apoteker di WA</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
              {paginatedMedicines.map((med) => {
                const stockBadge =
                  med.stockStatus === 'tersedia'
                    ? { bg: 'bg-emerald-100 text-emerald-800 border-emerald-200', text: 'Tersedia' }
                    : med.stockStatus === 'stok_terbatas'
                    ? { bg: 'bg-amber-100 text-amber-800 border-amber-200', text: 'Terbatas' }
                    : { bg: 'bg-rose-100 text-rose-800 border-rose-200', text: 'Habis' };

                return (
                  <div
                    key={med.id}
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-md hover:border-emerald-300 transition-all flex flex-col justify-between group"
                  >
                    <div>
                      {/* Product Thumbnail Box */}
                      <div
                        onClick={() => navigateToMedicineDetail(med.id)}
                        className="relative h-32 sm:h-44 bg-slate-50 p-2 sm:p-4 flex items-center justify-center overflow-hidden cursor-pointer"
                      >
                        <img
                          src={med.image}
                          alt={med.name}
                          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                        />
                        {/* Badges */}
                        <div className="absolute top-2 left-2 flex flex-col gap-1">
                          <span className={`text-[9px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded-md border ${stockBadge.bg}`}>
                            {stockBadge.text}
                          </span>
                        </div>

                        {med.requiresPrescription && (
                          <div className="absolute top-2 right-2 text-[9px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded bg-purple-100 text-purple-800 border border-purple-200 flex items-center gap-0.5 shadow-2xs">
                            <FileText className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                            <span>Resep</span>
                          </div>
                        )}
                      </div>

                      {/* Product Info */}
                      <div className="p-3 sm:p-4 space-y-1">
                        <span className="text-[10px] sm:text-[11px] font-bold text-emerald-700 block truncate">
                          {med.category}
                        </span>
                        <h3
                          onClick={() => navigateToMedicineDetail(med.id)}
                          className="font-bold text-slate-900 text-xs sm:text-sm leading-snug line-clamp-2 hover:text-emerald-700 transition-colors cursor-pointer"
                        >
                          {med.name}
                        </h3>
                        <p className="text-[11px] text-slate-500 line-clamp-1">
                          {med.dosage}
                        </p>
                      </div>
                    </div>

                    {/* Bottom Price & Action Buttons */}
                    <div className="p-3 sm:p-4 pt-0 border-t border-slate-100 mt-1">
                      <div className="my-2">
                        {med.requiresPrescription ? (
                          <span className="text-[10px] sm:text-xs font-semibold text-purple-800 bg-purple-50 px-1.5 py-0.5 rounded block text-center">
                            Resep Dokter
                          </span>
                        ) : med.price ? (
                          <div>
                            <span className="text-[9px] sm:text-[10px] text-slate-400 block font-medium">Harga</span>
                            <span className="text-xs sm:text-base font-extrabold text-emerald-700 block">
                              Rp {med.price.toLocaleString('id-ID')}
                            </span>
                          </div>
                        ) : (
                          <span className="text-xs font-semibold text-slate-500">
                            Tanya Apoteker
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mt-2">
                        <button
                          onClick={() => navigateToMedicineDetail(med.id)}
                          className="w-full py-2 px-1 text-center rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] sm:text-xs font-bold transition-colors cursor-pointer min-h-[38px] flex items-center justify-center"
                        >
                          Detail
                        </button>
                        <a
                          href={getWhatsAppUrl(
                            med.requiresPrescription
                              ? `Halo Apoteker Sehat Bersama, saya ingin konsultasi resep dokter untuk obat: ${med.name}`
                              : `Halo Apotek Sehat Bersama, saya ingin menanyakan ketersediaan obat: ${med.name}`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-2 px-1 text-center rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] sm:text-xs font-bold transition-colors flex items-center justify-center gap-1 cursor-pointer min-h-[38px]"
                        >
                          <MessageCircle className="w-3 h-3" />
                          <span>WA</span>
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-1.5 sm:gap-2 pt-6">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-2 sm:p-2.5 rounded-xl border border-slate-200 text-slate-700 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-50 transition-colors cursor-pointer min-w-[38px] min-h-[38px] flex items-center justify-center"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => {
                    setCurrentPage(page);
                    window.scrollTo({ top: 200, behavior: 'smooth' });
                  }}
                  className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    currentPage === page
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'border border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-2 sm:p-2.5 rounded-xl border border-slate-200 text-slate-700 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-50 transition-colors cursor-pointer min-w-[38px] min-h-[38px] flex items-center justify-center"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
