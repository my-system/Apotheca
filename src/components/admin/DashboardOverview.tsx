import React, { useState } from 'react';
import { usePharmacy, AdminTab } from '../../context/PharmacyContext';
import { StockAlertWidget } from './StockAlertWidget';
import {
  Pill,
  AlertTriangle,
  Tag,
  BookOpen,
  Plus,
  ArrowRight,
  Clock,
  CheckCircle2,
  TrendingUp,
  Activity,
  Calendar,
  Users,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Zap,
  MessageCircle,
  Search,
  Sparkles,
  ShieldCheck
} from 'lucide-react';

export const DashboardOverview: React.FC = () => {
  const {
    medicines,
    promos,
    articles,
    activityLogs,
    currentStaff,
    setAdminTab,
    setIsQuickStockUpdateOpen,
    setIsCommandPaletteOpen,
    pharmacyInfo,
    getWhatsAppUrl
  } = usePharmacy();

  const [isActivityExpanded, setIsActivityExpanded] = useState(false);

  // Time of day greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour >= 4 && hour < 11) return 'Selamat Pagi';
    if (hour >= 11 && hour < 15) return 'Selamat Siang';
    if (hour >= 15 && hour < 18) return 'Selamat Sore';
    return 'Selamat Malam';
  };

  // Formatted date in Indonesian
  const todayDate = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date());

  // Metrics
  const totalMedicines = medicines.filter((m) => m.isActive).length;
  const outOfStockMedicines = medicines.filter((m) => m.isActive && m.stockStatus === 'habis');
  const limitedStockMedicines = medicines.filter((m) => m.isActive && m.stockStatus === 'stok_terbatas');
  const totalAlertStock = outOfStockMedicines.length + limitedStockMedicines.length;
  const activePromos = promos.filter((p) => p.isActive).length;
  const publishedArticles = articles.filter((a) => a.isPublished).length;

  const staffName = currentStaff?.name || 'Apt. Siti Rahma';

  // Urgent items list for "Perlu Perhatian Hari Ini"
  const urgentTasks = [
    {
      id: 'out-of-stock',
      condition: outOfStockMedicines.length > 0,
      title: `${outOfStockMedicines.length} Obat Stok Habis`,
      description: 'Perlu konfirmasi ketersediaan atau restock supplier segera',
      badge: 'Paling Mendesak',
      badgeColor: 'bg-rose-100 text-rose-800 border-rose-200',
      actionText: 'Update Stok',
      action: () => setIsQuickStockUpdateOpen(true),
      icon: <AlertTriangle className="w-5 h-5 text-rose-600" />
    },
    {
      id: 'limited-stock',
      condition: limitedStockMedicines.length > 0,
      title: `${limitedStockMedicines.length} Obat Stok Menipis`,
      description: 'Jumlah sisa di bawah 10 unit, siapkan pesanan ke PBF',
      badge: 'Stok Terbatas',
      badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
      actionText: 'Lihat Daftar',
      action: () => setAdminTab('obat'),
      icon: <Pill className="w-5 h-5 text-amber-600" />
    },
    {
      id: 'active-promos',
      condition: activePromos > 0,
      title: `${activePromos} Promo Banner Aktif`,
      description: 'Pastikan ketersediaan stok produk promo tebus murah',
      badge: 'Sedang Tayang',
      badgeColor: 'bg-teal-100 text-teal-800 border-teal-200',
      actionText: 'Atur Promo',
      action: () => setAdminTab('promo'),
      icon: <Tag className="w-5 h-5 text-teal-600" />
    },
    {
      id: 'articles-status',
      condition: true,
      title: `${publishedArticles} Panduan Kesehatan Terbit`,
      description: 'Tingkatkan kepercayaan pelanggan dengan artikel edukasi baru',
      badge: 'Edukasi Farmasi',
      badgeColor: 'bg-purple-100 text-purple-800 border-purple-200',
      actionText: 'Tulis Artikel',
      action: () => setAdminTab('artikel'),
      icon: <BookOpen className="w-5 h-5 text-purple-600" />
    }
  ].filter((t) => t.condition);

  const displayedLogs = isActivityExpanded ? activityLogs : activityLogs.slice(0, 5);

  return (
    <div className="space-y-6 sm:space-y-8 max-w-7xl mx-auto">
      {/* 1. Top Greeting Bar with Date and Command Search Hint */}
      <div className="bg-gradient-to-r from-emerald-800 to-teal-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5 z-10">
          <div className="flex items-center gap-2 text-emerald-200 text-xs font-semibold">
            <Calendar className="w-4 h-4 text-emerald-400" />
            <span>{todayDate}</span>
            <span>•</span>
            <span className="bg-emerald-700/60 px-2 py-0.5 rounded-md text-[11px] text-white">
              {pharmacyInfo.name || 'Apotek Sehat Bersama'}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            {getGreeting()}, {staffName} 👋
          </h2>
          <p className="text-emerald-100 text-xs sm:text-sm max-w-xl">
            Berikut ringkasan operasional apotek hari ini. Ada{' '}
            <strong className="text-white underline decoration-amber-400 decoration-2">
              {totalAlertStock} obat
            </strong>{' '}
            yang memerlukan perhatian stok Anda.
          </p>
        </div>

        {/* Search trigger button for Command Palette */}
        <div className="z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
          <button
            onClick={() => setIsCommandPaletteOpen(true)}
            className="inline-flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition-all cursor-pointer backdrop-blur-md shadow-xs"
            title="Buka Command Search (Ctrl+K)"
          >
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-emerald-300" />
              <span>Cari cepat apa saja...</span>
            </div>
            <kbd className="px-2 py-0.5 bg-white/20 rounded font-mono text-[10px] text-emerald-200">
              Ctrl+K
            </kbd>
          </button>

          <button
            onClick={() => setIsQuickStockUpdateOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-300 active:bg-amber-500 text-slate-950 text-xs font-black transition-all cursor-pointer shadow-md"
          >
            <Zap className="w-4 h-4 fill-slate-950" />
            <span>Update Stok Cepat</span>
          </button>
        </div>

        {/* Decorative background circle */}
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
      </div>

      {/* 2. "Perlu Perhatian Hari Ini" Actionable Tasks Row */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
            <h3 className="font-extrabold text-slate-900 text-sm sm:text-base">
              Perlu Perhatian Hari Ini
            </h3>
          </div>
          <span className="text-[11px] text-slate-400 font-medium">
            Klik kartu untuk langsung menuju tindakan
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {urgentTasks.map((task) => (
            <div
              key={task.id}
              onClick={task.action}
              className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md hover:border-emerald-500/60 transition-all cursor-pointer group flex flex-col justify-between space-y-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-100 group-hover:scale-105 transition-transform">
                    {task.icon}
                  </div>
                  <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${task.badgeColor}`}>
                    {task.badge}
                  </span>
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm group-hover:text-emerald-700 transition-colors">
                    {task.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5 leading-snug line-clamp-2">
                    {task.description}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-700 group-hover:text-emerald-800">
                <span>{task.actionText}</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Quick Action Buttons Row (Large, Icon + Label) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {/* Action 1: + Tambah Obat */}
        <button
          onClick={() => setAdminTab('obat')}
          className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs hover:border-emerald-400 hover:shadow-md transition-all text-left group cursor-pointer flex flex-col justify-between space-y-2"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
            <Plus className="w-5 h-5" />
          </div>
          <div>
            <span className="font-extrabold text-slate-900 text-xs sm:text-sm block">
              + Tambah Obat
            </span>
            <span className="text-[11px] text-slate-400">Input produk baru</span>
          </div>
        </button>

        {/* Action 2: + Tambah Promo */}
        <button
          onClick={() => setAdminTab('promo')}
          className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs hover:border-teal-400 hover:shadow-md transition-all text-left group cursor-pointer flex flex-col justify-between space-y-2"
        >
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center group-hover:bg-teal-600 group-hover:text-white transition-colors">
            <Tag className="w-5 h-5" />
          </div>
          <div>
            <span className="font-extrabold text-slate-900 text-xs sm:text-sm block">
              + Tambah Promo
            </span>
            <span className="text-[11px] text-slate-400">Diskon & tebus murah</span>
          </div>
        </button>

        {/* Action 3: Update Stok Cepat */}
        <button
          onClick={() => setIsQuickStockUpdateOpen(true)}
          className="p-4 sm:p-5 rounded-2xl bg-emerald-50 border border-emerald-200/80 shadow-2xs hover:border-emerald-400 hover:shadow-md transition-all text-left group cursor-pointer flex flex-col justify-between space-y-2"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center group-hover:scale-105 transition-transform shadow-xs">
            <Zap className="w-5 h-5 fill-white" />
          </div>
          <div>
            <span className="font-extrabold text-emerald-900 text-xs sm:text-sm block">
              Update Stok Cepat
            </span>
            <span className="text-[11px] text-emerald-700">Floor mode 1-klik</span>
          </div>
        </button>

        {/* Action 4: WhatsApp Konsultasi */}
        <a
          href={getWhatsAppUrl('Halo Admin Apotek Sehat Bersama, saya ingin cek ketersediaan obat')}
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs hover:border-emerald-400 hover:shadow-md transition-all text-left group cursor-pointer flex flex-col justify-between space-y-2"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
            <MessageCircle className="w-5 h-5" />
          </div>
          <div>
            <span className="font-extrabold text-slate-900 text-xs sm:text-sm block">
              Chat WhatsApp
            </span>
            <span className="text-[11px] text-slate-400">Hubungi nomor apotek</span>
          </div>
        </a>
      </div>

      {/* 4. Stat Cards Row (Secondary metrics) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
        {/* Total Obat */}
        <div
          onClick={() => setAdminTab('obat')}
          className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-2xs hover:border-emerald-300 transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase">Total Obat</span>
            <Pill className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-black text-slate-900">{totalMedicines}</span>
            <span className="text-xs text-slate-400">item</span>
          </div>
        </div>

        {/* Stok Menipis */}
        <div
          onClick={() => setAdminTab('obat')}
          className={`p-4 sm:p-5 rounded-2xl border shadow-2xs transition-all cursor-pointer ${
            totalAlertStock > 0 ? 'bg-amber-50/50 border-amber-200' : 'bg-white border-slate-200'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-amber-800 uppercase">Stok Menipis</span>
            <AlertTriangle className="w-4 h-4 text-amber-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-black text-amber-900">{totalAlertStock}</span>
            <span className="text-xs text-amber-700">item</span>
          </div>
        </div>

        {/* Promo Aktif */}
        <div
          onClick={() => setAdminTab('promo')}
          className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-2xs hover:border-emerald-300 transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase">Promo Aktif</span>
            <Tag className="w-4 h-4 text-teal-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-black text-slate-900">{activePromos}</span>
            <span className="text-xs text-slate-400">banner</span>
          </div>
        </div>

        {/* Artikel Terbit */}
        <div
          onClick={() => setAdminTab('artikel')}
          className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-2xs hover:border-emerald-300 transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase">Artikel Farmasi</span>
            <BookOpen className="w-4 h-4 text-purple-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-black text-slate-900">{publishedArticles}</span>
            <span className="text-xs text-slate-400">panduan</span>
          </div>
        </div>
      </div>

      {/* 5. Two-column Layout: Stock Alert Quick-Fix Widget + Collapsible Activity Log */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        {/* Left Column: Stock Alert Widget (7 cols) */}
        <div className="lg:col-span-7">
          <StockAlertWidget maxItems={6} />
        </div>

        {/* Right Column: Activity Log Timeline (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-600" />
              <h3 className="font-extrabold text-slate-900 text-sm sm:text-base">
                Aktivitas Terakhir
              </h3>
            </div>
            <button
              onClick={() => setIsActivityExpanded(!isActivityExpanded)}
              className="text-xs font-bold text-emerald-700 hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <span>{isActivityExpanded ? 'Ciutkan' : 'Lihat Semua'}</span>
              {isActivityExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>

          <div className="relative pl-5 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100 max-h-96 overflow-y-auto">
            {displayedLogs.map((log) => (
              <div key={log.id} className="relative space-y-1">
                <span className="absolute -left-5 top-1 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-50" />
                <p className="text-xs font-bold text-slate-900 leading-snug">
                  {log.action}
                </p>
                <div className="flex items-center gap-2 text-[11px] text-slate-400">
                  <span className="font-medium text-slate-500">{log.user}</span>
                  <span>•</span>
                  <span>{log.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
