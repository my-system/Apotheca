import React, { useState } from 'react';
import { usePharmacy } from '../../context/PharmacyContext';
import { StockStatus } from '../../types/pharmacy';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  Package,
  Sparkles,
  RefreshCw,
  Plus
} from 'lucide-react';

interface StockAlertWidgetProps {
  onViewAll?: () => void;
  maxItems?: number;
}

export const StockAlertWidget: React.FC<StockAlertWidgetProps> = ({
  onViewAll,
  maxItems = 6
}) => {
  const {
    medicines,
    setAdminTab,
    updateMedicineStockStatus,
    setIsQuickStockUpdateOpen,
    showToast
  } = usePharmacy();

  const [activeDropdownId, setActiveDropdownId] = useState<string | null>(null);

  // Filter low stock & out of stock
  const lowStockItems = medicines
    .filter((m) => m.isActive && (m.stockStatus === 'habis' || m.stockStatus === 'stok_terbatas'))
    .sort((a, b) => {
      // Sort 'habis' first, then 'stok_terbatas'
      if (a.stockStatus === 'habis' && b.stockStatus !== 'habis') return -1;
      if (a.stockStatus !== 'habis' && b.stockStatus === 'habis') return 1;
      return a.stockCount - b.stockCount;
    });

  const displayItems = lowStockItems.slice(0, maxItems);

  const handleStatusChange = (id: string, newStatus: StockStatus) => {
    updateMedicineStockStatus(id, newStatus);
    setActiveDropdownId(null);
  };

  const handleQuickRestock = (id: string, name: string) => {
    updateMedicineStockStatus(id, 'tersedia', 50);
    showToast(`Stok "${name}" berhasil diisi ulang (+50)`);
  };

  return (
    <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xs p-5 sm:p-6 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-amber-50 text-amber-600 border border-amber-200/60">
            <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-slate-900 text-sm sm:text-base">
                Stok Menipis & Habis
              </h3>
              {lowStockItems.length > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-amber-100 text-amber-800 animate-pulse">
                  {lowStockItems.length}
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-400">
              Perbarui status langsung tanpa berpindah halaman
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsQuickStockUpdateOpen(true)}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold transition-colors cursor-pointer"
            title="Buka mode update cepat untuk HP atau scanner"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Mode Cepat</span>
          </button>

          <button
            onClick={onViewAll ? onViewAll : () => setAdminTab('obat')}
            className="text-xs font-bold text-emerald-700 hover:text-emerald-800 hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>Lihat Semua</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Content */}
      {lowStockItems.length === 0 ? (
        <div className="p-8 text-center bg-emerald-50/50 rounded-2xl border border-emerald-100 space-y-2">
          <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-2xs">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <p className="font-bold text-emerald-900 text-sm">
            Semua Stok Obat Aman ✅
          </p>
          <p className="text-xs text-emerald-700 max-w-sm mx-auto">
            Tidak ada produk yang berada di bawah batas minimum stok. Semua obat siap dilayani.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-slate-100">
          {displayItems.map((med) => {
            const isHabis = med.stockStatus === 'habis';
            const isDropdownOpen = activeDropdownId === med.id;

            return (
              <div
                key={med.id}
                className="py-3 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 first:pt-1 last:pb-1 group hover:bg-slate-50/60 -mx-2 px-2 rounded-xl transition-colors"
              >
                {/* Product info */}
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={med.image}
                    alt={med.name}
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl object-contain bg-slate-50 border border-slate-200 p-1 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <h4 className="font-bold text-slate-900 text-xs sm:text-sm truncate">
                      {med.name}
                    </h4>
                    <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                      <span className="truncate">{med.category}</span>
                      <span>•</span>
                      <span className={isHabis ? 'font-bold text-rose-600' : 'font-semibold text-amber-700'}>
                        Sisa: {med.stockCount} {med.unit.split('@')[0]}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Inline Quick Actions */}
                <div className="flex items-center gap-2 self-end sm:self-auto shrink-0 relative">
                  {/* Inline Status Dropdown */}
                  <div className="relative">
                    <button
                      onClick={() => setActiveDropdownId(isDropdownOpen ? null : med.id)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        isHabis
                          ? 'bg-rose-50 border-rose-200 text-rose-700 hover:bg-rose-100'
                          : 'bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${isHabis ? 'bg-rose-500' : 'bg-amber-500'}`} />
                      <span>{isHabis ? 'Habis' : 'Stok Terbatas'}</span>
                      <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                    </button>

                    {isDropdownOpen && (
                      <>
                        <div
                          className="fixed inset-0 z-20"
                          onClick={() => setActiveDropdownId(null)}
                        />
                        <div className="absolute right-0 top-full mt-1.5 w-40 bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 z-30 animate-in fade-in-50 duration-150">
                          <div className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase">
                            Ubah Status:
                          </div>
                          <button
                            onClick={() => handleStatusChange(med.id, 'tersedia')}
                            className="w-full text-left px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-50 flex items-center gap-2"
                          >
                            <span className="w-2 h-2 rounded-full bg-emerald-500" />
                            <span>Tersedia</span>
                          </button>
                          <button
                            onClick={() => handleStatusChange(med.id, 'stok_terbatas')}
                            className="w-full text-left px-3 py-1.5 text-xs font-semibold text-amber-700 hover:bg-amber-50 flex items-center gap-2"
                          >
                            <span className="w-2 h-2 rounded-full bg-amber-500" />
                            <span>Stok Terbatas</span>
                          </button>
                          <button
                            onClick={() => handleStatusChange(med.id, 'habis')}
                            className="w-full text-left px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 flex items-center gap-2"
                          >
                            <span className="w-2 h-2 rounded-full bg-rose-500" />
                            <span>Habis</span>
                          </button>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Restock 50 Quick Button */}
                  <button
                    onClick={() => handleQuickRestock(med.id, med.name)}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-xs font-bold transition-all shadow-2xs cursor-pointer min-h-[30px]"
                    title="Isi ulang cepat 50 satuan & tandai Tersedia"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>+50 Restock</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
