import React, { useState, useRef, useEffect } from 'react';
import { usePharmacy } from '../../context/PharmacyContext';
import { StockStatus, Medicine } from '../../types/pharmacy';
import {
  X,
  Search,
  CheckCircle2,
  AlertTriangle,
  Pill,
  Sparkles,
  Clock,
  RotateCcw,
  Zap
} from 'lucide-react';

interface RecentUpdate {
  medicineId: string;
  medicineName: string;
  previousStatus: StockStatus;
  newStatus: StockStatus;
  timestamp: string;
}

export const QuickStockUpdateModal: React.FC = () => {
  const {
    medicines,
    isQuickStockUpdateOpen,
    setIsQuickStockUpdateOpen,
    updateMedicineStockStatus
  } = usePharmacy();

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [recentUpdates, setRecentUpdates] = useState<RecentUpdate[]>([]);
  const [flashId, setFlashId] = useState<string | null>(null);

  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isQuickStockUpdateOpen) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
    } else {
      setQuery('');
      setSelectedCategory('Semua');
    }
  }, [isQuickStockUpdateOpen]);

  if (!isQuickStockUpdateOpen) return null;

  // Extract unique categories
  const categories = ['Semua', ...Array.from(new Set(medicines.map((m) => m.category)))];

  // Filter medicines
  const filtered = medicines.filter((m) => {
    if (!m.isActive) return false;
    if (selectedCategory !== 'Semua' && m.category !== selectedCategory) return false;
    if (query.trim()) {
      const q = query.toLowerCase();
      return (
        m.name.toLowerCase().includes(q) ||
        m.genericName.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleStatusClick = (medicine: Medicine, targetStatus: StockStatus) => {
    if (medicine.stockStatus === targetStatus) return; // No change needed

    const prev = medicine.stockStatus;
    updateMedicineStockStatus(medicine.id, targetStatus);

    // Flash animation on row
    setFlashId(medicine.id);
    setTimeout(() => {
      setFlashId((cur) => (cur === medicine.id ? null : cur));
    }, 1200);

    // Add to recent updates
    const now = new Date();
    const timeStr = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setRecentUpdates((prevList) => [
      {
        medicineId: medicine.id,
        medicineName: medicine.name,
        previousStatus: prev,
        newStatus: targetStatus,
        timestamp: timeStr
      },
      ...prevList.slice(0, 7)
    ]);
  };

  const getStatusLabel = (status: StockStatus) => {
    switch (status) {
      case 'tersedia': return 'Tersedia';
      case 'stok_terbatas': return 'Terbatas';
      case 'habis': return 'Habis';
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex flex-col justify-end sm:justify-center p-0 sm:p-4 animate-in fade-in-50 duration-200">
      <div className="bg-white w-full max-w-3xl mx-auto rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col max-h-[92vh] sm:max-h-[85vh] overflow-hidden border border-slate-200">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 bg-emerald-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-emerald-300">
              <Zap className="w-5 h-5 fill-emerald-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-extrabold text-base sm:text-lg">Update Stok Cepat</h2>
                <span className="text-[10px] uppercase font-black tracking-wider px-2 py-0.5 rounded-md bg-emerald-700 text-emerald-100">
                  Floor Mode
                </span>
              </div>
              <p className="text-xs text-emerald-200">
                1-Klik ubah ketersediaan obat saat layani pelanggan
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsQuickStockUpdateOpen(false)}
            className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Tutup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Category Filter Bar (Sticky) */}
        <div className="p-4 bg-slate-50 border-b border-slate-200/80 space-y-3">
          {/* Large search input */}
          <div className="relative">
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Ketik nama obat (mis: Paracetamol, Amox, Betadine)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 text-sm sm:text-base font-semibold rounded-2xl border-2 border-emerald-500/40 bg-white focus:border-emerald-600 focus:outline-none focus:ring-4 focus:ring-emerald-500/20 shadow-xs"
            />
            <Search className="w-5 h-5 text-emerald-600 absolute left-3.5 top-3.5" />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-3.5 top-3.5 p-1 rounded-full text-slate-400 hover:text-slate-600 bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Horizontal scrollable category pill filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-slate-900 text-white shadow-2xs'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Medicine List with 3 Large Action Pills */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5 divide-y-0">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-slate-400 space-y-2">
              <Pill className="w-10 h-10 mx-auto text-slate-300" />
              <p className="font-bold text-slate-700 text-sm">Obat tidak ditemukan</p>
              <p className="text-xs">Coba kata kunci lain atau pilih Semua Kategori</p>
            </div>
          ) : (
            filtered.map((med) => {
              const isFlashed = flashId === med.id;

              return (
                <div
                  key={med.id}
                  className={`p-3 sm:p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    isFlashed
                      ? 'bg-emerald-100/90 border-emerald-500 ring-2 ring-emerald-500 scale-[1.01]'
                      : 'bg-white border-slate-200/90 hover:border-slate-300'
                  }`}
                >
                  {/* Medicine summary */}
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={med.image}
                      alt={med.name}
                      className="w-11 h-11 rounded-xl object-contain bg-slate-50 border border-slate-200 p-1 shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="font-extrabold text-slate-900 text-sm sm:text-base leading-snug truncate">
                          {med.name}
                        </h4>
                        {isFlashed && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-600 text-white animate-bounce">
                            Tersimpan!
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500">
                        {med.category} • {med.dosage} • <span className="font-semibold text-slate-700">Sisa: {med.stockCount} {med.unit.split('@')[0]}</span>
                      </p>
                    </div>
                  </div>

                  {/* 3 Instant 1-Tap Pills */}
                  <div className="grid grid-cols-3 gap-1.5 sm:gap-2 shrink-0 w-full sm:w-auto">
                    {/* Tersedia */}
                    <button
                      onClick={() => handleStatusClick(med, 'tersedia')}
                      className={`px-3 py-2 sm:py-2.5 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer min-h-[42px] ${
                        med.stockStatus === 'tersedia'
                          ? 'bg-emerald-600 text-white shadow-xs ring-2 ring-emerald-600/30 scale-100'
                          : 'bg-slate-100 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700'
                      }`}
                    >
                      <span className={`w-2 h-2 rounded-full ${med.stockStatus === 'tersedia' ? 'bg-white' : 'bg-emerald-500'}`} />
                      <span>Tersedia</span>
                    </button>

                    {/* Stok Terbatas */}
                    <button
                      onClick={() => handleStatusClick(med, 'stok_terbatas')}
                      className={`px-3 py-2 sm:py-2.5 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer min-h-[42px] ${
                        med.stockStatus === 'stok_terbatas'
                          ? 'bg-amber-500 text-white shadow-xs ring-2 ring-amber-500/30 scale-100'
                          : 'bg-slate-100 hover:bg-amber-50 text-slate-600 hover:text-amber-800'
                      }`}
                    >
                      <span className={`w-2 h-2 rounded-full ${med.stockStatus === 'stok_terbatas' ? 'bg-white' : 'bg-amber-500'}`} />
                      <span>Terbatas</span>
                    </button>

                    {/* Habis */}
                    <button
                      onClick={() => handleStatusClick(med, 'habis')}
                      className={`px-3 py-2 sm:py-2.5 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer min-h-[42px] ${
                        med.stockStatus === 'habis'
                          ? 'bg-rose-600 text-white shadow-xs ring-2 ring-rose-600/30 scale-100'
                          : 'bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-700'
                      }`}
                    >
                      <span className={`w-2 h-2 rounded-full ${med.stockStatus === 'habis' ? 'bg-white' : 'bg-rose-500'}`} />
                      <span>Habis</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Recently Updated Audit Bottom Bar */}
        {recentUpdates.length > 0 && (
          <div className="p-3 sm:p-4 bg-slate-900 text-white border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs">
              <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-slate-400">Baru saja diupdate:</span>
              <strong className="text-white truncate max-w-xs">
                {recentUpdates[0].medicineName} ➔ {getStatusLabel(recentUpdates[0].newStatus)}
              </strong>
              <span className="text-[10px] text-slate-400">({recentUpdates[0].timestamp})</span>
            </div>

            <button
              onClick={() => setIsQuickStockUpdateOpen(false)}
              className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer self-end sm:self-auto"
            >
              Selesai & Tutup
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
