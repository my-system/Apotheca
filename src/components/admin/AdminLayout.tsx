import React, { useState } from 'react';
import { usePharmacy, AdminTab } from '../../context/PharmacyContext';
import { NotificationPanel } from './NotificationPanel';
import { CommandPaletteModal } from './CommandPaletteModal';
import { QuickStockUpdateModal } from './QuickStockUpdateModal';
import { FloatingUndoToast } from './SafetyModals';
import {
  LayoutDashboard,
  Pill,
  Tags,
  Percent,
  Stethoscope,
  BookOpen,
  Store,
  Users,
  Settings,
  Bell,
  LogOut,
  Globe,
  Menu,
  X,
  ChevronRight,
  Shield,
  Search,
  CheckCircle2,
  AlertTriangle,
  Zap,
  Sparkles
} from 'lucide-react';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const {
    adminTab,
    setAdminTab,
    setIsPublicMode,
    currentStaff,
    logoutAdmin,
    notifications,
    medicines,
    setIsQuickStockUpdateOpen,
    setIsCommandPaletteOpen
  } = usePharmacy();

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  // Low stock counter for badge
  const lowStockCount = medicines.filter(
    (m) => m.isActive && (m.stockStatus === 'stok_terbatas' || m.stockStatus === 'habis')
  ).length;

  const unreadNotifCount = notifications.filter((n) => !n.read).length;

  const menuItems: { id: AdminTab; label: string; icon: React.ReactNode; badge?: number | string; roleRequired?: string }[] = [
    {
      id: 'overview',
      label: 'Dashboard',
      icon: <LayoutDashboard className="w-4 h-4" />
    },
    {
      id: 'obat',
      label: 'Manajemen Obat',
      icon: <Pill className="w-4 h-4" />,
      badge: lowStockCount > 0 ? `${lowStockCount} alert` : undefined
    },
    {
      id: 'kategori',
      label: 'Kategori Obat',
      icon: <Tags className="w-4 h-4" />
    },
    {
      id: 'promo',
      label: 'Promo & Diskon',
      icon: <Percent className="w-4 h-4" />
    },
    {
      id: 'layanan',
      label: 'Layanan Apotek',
      icon: <Stethoscope className="w-4 h-4" />
    },
    {
      id: 'artikel',
      label: 'Artikel & Edukasi',
      icon: <BookOpen className="w-4 h-4" />
    },
    {
      id: 'info',
      label: 'Info & Jam Apotek',
      icon: <Store className="w-4 h-4" />
    },
    {
      id: 'staff',
      label: 'Manajemen Staf',
      icon: <Users className="w-4 h-4" />,
      roleRequired: 'Owner'
    },
  ];

  const handleTabClick = (tab: AdminTab) => {
    setAdminTab(tab);
    setMobileSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getPageTitle = (tab: AdminTab) => {
    switch (tab) {
      case 'overview': return 'Ringkasan Dashboard';
      case 'obat': return 'Manajemen Obat & Stok';
      case 'kategori': return 'Manajemen Kategori Produk';
      case 'promo': return 'Manajemen Promosi & Diskon';
      case 'layanan': return 'Manajemen Layanan Apotek';
      case 'artikel': return 'Manajemen Artikel Edukasi';
      case 'info': return 'Informasi & Profil Apotek';
      case 'staff': return 'Manajemen Staf & Hak Akses';
      default: return 'Dashboard';
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row text-slate-800">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-slate-200/80 shrink-0 select-none justify-between h-screen sticky top-0">
        <div>
          {/* Pharmacy Brand Header */}
          <div className="p-5 border-b border-slate-100 flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-600 flex items-center justify-center text-white shadow-xs">
              <Pill className="w-5 h-5 -rotate-45" />
            </div>
            <div>
              <h2 className="font-extrabold text-sm text-slate-900 leading-tight">
                Apotek Sehat
              </h2>
              <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>Panel Manajemen</span>
              </span>
            </div>
          </div>

          {/* Nav items list */}
          <div className="p-3 space-y-1 overflow-y-auto max-h-[calc(100vh-220px)]">
            <div className="px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              Navigasi Utama
            </div>
            {menuItems.map((item) => {
              const isActive = adminTab === item.id;
              const isLocked = item.roleRequired && currentStaff?.role !== item.roleRequired && currentStaff?.role !== 'Owner';

              if (isLocked) return null;

              return (
                <button
                  key={item.id}
                  onClick={() => handleTabClick(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={isActive ? 'text-white' : 'text-slate-400'}>
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-black ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom User Profile & Logout */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/50 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-700 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-2xs">
              {currentStaff?.name.slice(0, 2).toUpperCase() || 'AP'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-extrabold text-xs text-slate-900 truncate">
                {currentStaff?.name || 'Apt. Siti Rahma'}
              </p>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                {currentStaff?.role || 'Apoteker Penanggung Jawab'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={() => setIsPublicMode(true)}
              className="py-1.5 px-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-[11px] font-bold hover:bg-slate-100 flex items-center justify-center gap-1 transition-colors cursor-pointer"
              title="Buka Website Publik"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-600" />
              <span>Web Publik</span>
            </button>

            <button
              onClick={logoutAdmin}
              className="py-1.5 px-2 rounded-xl bg-white border border-slate-200 text-rose-600 text-[11px] font-bold hover:bg-rose-50 flex items-center justify-center gap-1 transition-colors cursor-pointer"
              title="Keluar dari Panel Admin"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-8 py-3.5 flex items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 lg:hidden cursor-pointer"
              aria-label="Buka Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-base sm:text-xl font-extrabold text-slate-900">
                {getPageTitle(adminTab)}
              </h1>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Apotek Sehat Bersama • Sistem Informasi Farmasi
              </p>
            </div>
          </div>

          {/* Right Header Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Global Command Palette Trigger Button */}
            <button
              onClick={() => setIsCommandPaletteOpen(true)}
              className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold border border-slate-200/80 transition-colors cursor-pointer"
              title="Cari Cepat (Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-slate-400">Cari...</span>
              <kbd className="px-1.5 py-0.5 bg-white rounded font-mono text-[10px] text-slate-500 shadow-2xs">
                Ctrl+K
              </kbd>
            </button>

            {/* Mobile/Floor Mode Quick Stock Trigger */}
            <button
              onClick={() => setIsQuickStockUpdateOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-extrabold transition-all cursor-pointer"
              title="Buka Floor Mode Update Stok Cepat"
            >
              <Zap className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
              <span className="hidden sm:inline">Update Stok Cepat</span>
              <span className="sm:hidden">Stok</span>
            </button>

            {/* View Public Web CTA */}
            <button
              onClick={() => setIsPublicMode(true)}
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-600" />
              <span>Web Publik</span>
            </button>

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 relative cursor-pointer"
                title="Notifikasi & Peringatan"
              >
                <Bell className="w-5 h-5" />
                {unreadNotifCount > 0 && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-white animate-pulse" />
                )}
              </button>
            </div>

            {/* Staff info avatar */}
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
              <div
                onClick={() => setAdminTab('staff')}
                className="w-8 h-8 rounded-full bg-emerald-600 text-white font-bold text-xs flex items-center justify-center cursor-pointer hover:ring-2 hover:ring-emerald-400 transition-all"
                title="Profil Staf"
              >
                {currentStaff?.name.slice(0, 2).toUpperCase() || 'AP'}
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <main className="p-4 sm:p-8 flex-1">
          {children}
        </main>
      </div>

      {/* Mobile Drawer Sidebar */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 lg:hidden flex animate-in fade-in-50 duration-150">
          <div className="w-72 bg-white h-full flex flex-col justify-between p-5 space-y-4 animate-in slide-in-from-left duration-200">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-emerald-600 flex items-center justify-center text-white">
                    <Pill className="w-4 h-4 -rotate-45" />
                  </div>
                  <span className="font-extrabold text-slate-900 text-sm">Apotek Sehat</span>
                </div>
                <button
                  onClick={() => setMobileSidebarOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-1">
                {menuItems.map((item) => {
                  const isActive = adminTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleTabClick(item.id)}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        {item.icon}
                        <span>{item.label}</span>
                      </div>
                      {item.badge && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-extrabold">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-2">
              <button
                onClick={() => {
                  setIsPublicMode(true);
                  setMobileSidebarOpen(false);
                }}
                className="w-full py-2.5 rounded-xl bg-slate-100 text-slate-800 text-xs font-bold flex items-center justify-center gap-2"
              >
                <Globe className="w-4 h-4 text-emerald-600" />
                <span>Lihat Website Pelanggan</span>
              </button>
              <button
                onClick={logoutAdmin}
                className="w-full py-2.5 rounded-xl bg-rose-50 text-rose-700 text-xs font-bold flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                <span>Keluar dari Admin</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Global Panels & Modals */}
      <NotificationPanel
        isOpen={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
      />

      <CommandPaletteModal />
      <QuickStockUpdateModal />
      <FloatingUndoToast />
    </div>
  );
};
