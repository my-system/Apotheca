import React, { useState } from 'react';
import { usePharmacy, AdminTab } from '../../context/PharmacyContext';
import { AdminNotification } from '../../types/pharmacy';
import {
  Bell,
  CheckCircle2,
  AlertTriangle,
  Info,
  X,
  ArrowRight,
  Sparkles,
  Zap,
  Check
} from 'lucide-react';

interface NotificationPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationPanel: React.FC<NotificationPanelProps> = ({
  isOpen,
  onClose
}) => {
  const {
    notifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    setAdminTab,
    setIsQuickStockUpdateOpen,
    medicines
  } = usePharmacy();

  const [activeTab, setActiveTab] = useState<'semua' | 'tindakan' | 'info'>('semua');

  if (!isOpen) return null;

  // Filter based on tab
  const filteredNotifications = notifications.filter((n) => {
    if (activeTab === 'tindakan') return n.type === 'warning';
    if (activeTab === 'info') return n.type === 'info' || n.type === 'success';
    return true;
  });

  const unreadCount = notifications.filter((n) => !n.read).length;
  const actionRequiredCount = notifications.filter((n) => !n.read && n.type === 'warning').length;

  const handleActionClick = (n: AdminNotification) => {
    markNotificationAsRead(n.id);
    onClose();

    if (n.linkTab) {
      setAdminTab(n.linkTab as AdminTab);
    } else if (n.title.toLowerCase().includes('stok')) {
      setIsQuickStockUpdateOpen(true);
    } else if (n.title.toLowerCase().includes('promo')) {
      setAdminTab('promo');
    } else if (n.title.toLowerCase().includes('artikel')) {
      setAdminTab('artikel');
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-2xs animate-in fade-in-50 duration-150"
        onClick={onClose}
      />

      {/* Popover / Slide-over Container */}
      <div
        className="fixed top-16 right-4 sm:right-8 z-50 w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[85vh] animate-in slide-in-from-top-2 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-100 text-emerald-800">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-slate-900 text-sm sm:text-base">
                  Pusat Notifikasi
                </h3>
                {unreadCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-100 text-rose-700">
                    {unreadCount} baru
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-400">
                Peringatan operasional & log sistem farmasi
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-200 text-slate-400 hover:text-slate-700 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Selection & Mark All as Read */}
        <div className="p-3 border-b border-slate-100 flex items-center justify-between gap-2 bg-white">
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setActiveTab('semua')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'semua' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Semua ({notifications.length})
            </button>
            <button
              onClick={() => setActiveTab('tindakan')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                activeTab === 'tindakan' ? 'bg-white text-amber-700 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span>Perlu Tindakan</span>
              {actionRequiredCount > 0 && (
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('info')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'info' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Info
            </button>
          </div>

          {unreadCount > 0 && (
            <button
              onClick={markAllNotificationsAsRead}
              className="text-[11px] font-bold text-emerald-600 hover:text-emerald-700 hover:underline cursor-pointer shrink-0"
            >
              Tandai Dibaca
            </button>
          )}
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 divide-y-0">
          {filteredNotifications.length === 0 ? (
            <div className="py-12 text-center text-slate-400 space-y-2">
              <CheckCircle2 className="w-10 h-10 mx-auto text-emerald-400" />
              <p className="font-bold text-slate-700 text-sm">Tidak ada notifikasi baru</p>
              <p className="text-xs">Semua aktivitas apotek berjalan dengan lancar.</p>
            </div>
          ) : (
            filteredNotifications.map((n) => {
              const isWarning = n.type === 'warning';
              const isSuccess = n.type === 'success';

              return (
                <div
                  key={n.id}
                  onClick={() => markNotificationAsRead(n.id)}
                  className={`p-3.5 rounded-2xl border-l-4 transition-all relative group ${
                    isWarning
                      ? 'bg-amber-50/70 border-amber-500 text-amber-950 hover:bg-amber-50'
                      : isSuccess
                      ? 'bg-emerald-50/70 border-emerald-500 text-emerald-950 hover:bg-emerald-50'
                      : 'bg-slate-50 border-slate-400 text-slate-800 hover:bg-slate-100/80'
                  } ${!n.read ? 'ring-1 ring-slate-200 shadow-2xs' : 'opacity-85'}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {isWarning ? (
                        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                      ) : isSuccess ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <Info className="w-4 h-4 text-slate-500 shrink-0" />
                      )}
                      <h4 className="font-bold text-xs sm:text-sm leading-tight">
                        {n.title}
                      </h4>
                    </div>

                    <span className="text-[10px] text-slate-400 whitespace-nowrap font-medium">
                      {n.timestamp}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 mt-1 leading-relaxed pl-6">
                    {n.message}
                  </p>

                  {/* Inline Action Button if actionable */}
                  <div className="mt-3 pl-6 flex items-center justify-between">
                    {isWarning ? (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleActionClick(n);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-all shadow-2xs cursor-pointer"
                      >
                        <Zap className="w-3.5 h-3.5" />
                        <span>Update Sekarang</span>
                      </button>
                    ) : (
                      <span className="text-[10px] font-semibold text-slate-400">
                        Info Sistem
                      </span>
                    )}

                    {!n.read && (
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                        Baru
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>Apotek Sehat Bersama</span>
          <button
            onClick={() => {
              setIsQuickStockUpdateOpen(true);
              onClose();
            }}
            className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>Buka Floor Mode</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </>
  );
};
