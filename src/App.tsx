import React from 'react';
import { PharmacyProvider, usePharmacy } from './context/PharmacyContext';

// Public Components
import { Navbar } from './components/public/Navbar';
import { Footer } from './components/public/Footer';
import { HomePage } from './components/public/HomePage';
import { CatalogPage } from './components/public/CatalogPage';
import { MedicineDetailPage } from './components/public/MedicineDetailPage';
import { ServicesPage } from './components/public/ServicesPage';
import { ArticlesPage } from './components/public/ArticlesPage';
import { ArticleDetailPage } from './components/public/ArticleDetailPage';
import { AboutUsPage } from './components/public/AboutUsPage';
import { ContactPage } from './components/public/ContactPage';
import { BottomNav } from './components/public/BottomNav';

// Admin Components
import { AdminLogin } from './components/admin/AdminLogin';
import { AdminLayout } from './components/admin/AdminLayout';
import { DashboardOverview } from './components/admin/DashboardOverview';
import { MedicineManagement } from './components/admin/MedicineManagement';
import { CategoryManagement } from './components/admin/CategoryManagement';
import { PromoManagement } from './components/admin/PromoManagement';
import { ServiceManagement } from './components/admin/ServiceManagement';
import { ArticleManagement } from './components/admin/ArticleManagement';
import { PharmacyInfoSettings } from './components/admin/PharmacyInfoSettings';
import { StaffManagement } from './components/admin/StaffManagement';

import { MessageCircle, CheckCircle2 } from 'lucide-react';

const AppContent: React.FC = () => {
  const {
    isPublicMode,
    publicPage,
    isAdminLoggedIn,
    adminTab,
    toastMessage,
    getWhatsAppUrl
  } = usePharmacy();

  // Admin Portal Mode
  if (!isPublicMode) {
    if (!isAdminLoggedIn) {
      return <AdminLogin />;
    }

    return (
      <AdminLayout>
        {adminTab === 'overview' && <DashboardOverview />}
        {adminTab === 'obat' && <MedicineManagement />}
        {adminTab === 'kategori' && <CategoryManagement />}
        {adminTab === 'promo' && <PromoManagement />}
        {adminTab === 'layanan' && <ServiceManagement />}
        {adminTab === 'artikel' && <ArticleManagement />}
        {adminTab === 'info' && <PharmacyInfoSettings />}
        {adminTab === 'staff' && <StaffManagement />}

        {/* Admin Toast */}
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-xl border border-slate-700 flex items-center gap-2.5 text-xs font-bold animate-in slide-in-from-bottom-5 duration-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}
      </AdminLayout>
    );
  }

  // Public Customer Facing Mode
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-slate-900 pb-16 sm:pb-0">
      <Navbar />

      <main className="flex-1">
        {publicPage === 'beranda' && <HomePage />}
        {publicPage === 'katalog' && <CatalogPage />}
        {(publicPage === 'detail-obat' || publicPage === 'detail_obat') && <MedicineDetailPage />}
        {publicPage === 'layanan' && <ServicesPage />}
        {publicPage === 'artikel' && <ArticlesPage />}
        {(publicPage === 'detail-artikel' || publicPage === 'detail_artikel') && <ArticleDetailPage />}
        {publicPage === 'tentang' && <AboutUsPage />}
        {publicPage === 'kontak' && <ContactPage />}
      </main>

      <Footer />

      {/* Mobile Bottom Navigation Bar */}
      <BottomNav />

      {/* Global Floating WhatsApp Quick Action Button (Desktop Only) */}
      <aside
        className="fixed bottom-6 right-6 z-40 hidden sm:flex items-center gap-2"
        aria-label="Kontak Cepat WhatsApp"
      >
        <a
          href={getWhatsAppUrl('Halo Apotek Sehat Bersama, saya ingin konsultasi atau menanyakan ketersediaan obat.')}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white px-4 py-3 rounded-full shadow-xl shadow-emerald-600/30 hover:scale-105 transition-all duration-200 cursor-pointer font-bold text-xs group"
          title="Chat WhatsApp Apoteker"
        >
          <MessageCircle className="w-5 h-5 fill-white text-emerald-600" />
          <span className="font-bold">Tanya Apoteker</span>
        </a>
      </aside>

      {/* Public Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 bg-slate-900/95 backdrop-blur-md text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 text-xs font-bold border border-slate-700 animate-in fade-in zoom-in-95 duration-200 w-auto max-w-[90vw] text-center">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="truncate">{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export function App() {
  return (
    <PharmacyProvider>
      <AppContent />
    </PharmacyProvider>
  );
}

export default App;
