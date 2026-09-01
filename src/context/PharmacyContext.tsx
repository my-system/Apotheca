import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Medicine,
  Category,
  Promo,
  PharmacyService,
  Article,
  PharmacyInfo,
  StaffMember,
  ActivityLog,
  AdminNotification,
  StockStatus
} from '../types/pharmacy';
import {
  initialCategories,
  initialMedicines,
  initialPromos,
  initialServices,
  initialArticles,
  initialPharmacyInfo,
  initialStaff,
  initialActivityLogs,
  initialNotifications
} from '../data/initialData';

export type PublicPage = 'beranda' | 'katalog' | 'detail-obat' | 'layanan' | 'artikel' | 'detail-artikel' | 'tentang' | 'kontak';
export type AdminTab = 'overview' | 'obat' | 'kategori' | 'promo' | 'layanan' | 'artikel' | 'info' | 'staff';

interface PharmacyContextType {
  // Navigation
  isPublicMode: boolean;
  setIsPublicMode: (val: boolean) => void;
  publicPage: PublicPage;
  setPublicPage: (page: PublicPage) => void;
  adminTab: AdminTab;
  setAdminTab: (tab: AdminTab) => void;
  
  // Selected detail items
  selectedMedicineId: string | null;
  setSelectedMedicineId: (id: string | null) => void;
  selectedArticleId: string | null;
  setSelectedArticleId: (id: string | null) => void;

  // Catalog search / filter state
  catalogSearchQuery: string;
  setCatalogSearchQuery: (query: string) => void;
  catalogCategoryFilter: string;
  setCatalogCategoryFilter: (category: string) => void;
  catalogStockFilter: string;
  setCatalogStockFilter: (status: string) => void;
  catalogPrescriptionFilter: boolean | null;
  setCatalogPrescriptionFilter: (val: boolean | null) => void;

  // Entities
  medicines: Medicine[];
  categories: Category[];
  promos: Promo[];
  services: PharmacyService[];
  articles: Article[];
  pharmacyInfo: PharmacyInfo;
  staffMembers: StaffMember[];
  staffList: StaffMember[];
  activityLogs: ActivityLog[];
  notifications: AdminNotification[];

  // Auth / Admin state
  isAdminLoggedIn: boolean;
  currentStaff: StaffMember | null;
  loginAdmin: (email: string, role?: 'Owner' | 'Staff') => boolean;
  logoutAdmin: () => void;

  // Medicine CRUD
  addMedicine: (medicine: Omit<Medicine, 'id' | 'updatedAt'>) => void;
  updateMedicine: (id: string, medicine: Partial<Medicine>) => void;
  deleteMedicine: (id: string) => void;
  updateMedicineStockStatus: (id: string, status: StockStatus, count?: number) => void;
  bulkUpdateMedicineStock: (ids: string[], status: StockStatus) => void;
  bulkUpdateMedicineCategory: (ids: string[], category: string) => void;
  bulkDeleteMedicines: (ids: string[]) => void;

  // Modals & Safety
  isQuickStockUpdateOpen: boolean;
  setIsQuickStockUpdateOpen: (val: boolean) => void;
  isCommandPaletteOpen: boolean;
  setIsCommandPaletteOpen: (val: boolean) => void;
  undoToast: { message: string; onUndo: () => void } | null;
  showUndoToast: (message: string, onUndo: () => void) => void;
  dismissUndoToast: () => void;

  // Category CRUD
  addCategory: (category: Omit<Category, 'id'>) => void;
  updateCategory: (id: string, category: Partial<Category>) => void;
  deleteCategory: (id: string) => void;

  // Promo CRUD
  addPromo: (promo: Omit<Promo, 'id'>) => void;
  updatePromo: (id: string, promo: Partial<Promo>) => void;
  deletePromo: (id: string) => void;
  togglePromoStatus: (id: string) => void;
  bulkTogglePromoStatus: (ids: string[], isActive: boolean) => void;
  bulkDeletePromos: (ids: string[]) => void;

  // Service CRUD
  addService: (service: Omit<PharmacyService, 'id'>) => void;
  updateService: (id: string, service: Partial<PharmacyService>) => void;
  deleteService: (id: string) => void;
  toggleServiceStatus: (id: string) => void;
  bulkToggleServiceStatus: (ids: string[], isActive: boolean) => void;
  bulkDeleteServices: (ids: string[]) => void;

  // Article CRUD
  addArticle: (article: Omit<Article, 'id'>) => void;
  updateArticle: (id: string, article: Partial<Article>) => void;
  deleteArticle: (id: string) => void;
  toggleArticlePublish: (id: string) => void;
  bulkToggleArticleStatus: (ids: string[], isPublished: boolean) => void;
  bulkDeleteArticles: (ids: string[]) => void;

  // Category Bulk
  bulkDeleteCategories: (ids: string[]) => void;

  // Staff Bulk
  bulkDeleteStaff: (ids: string[]) => void;
  bulkToggleStaffStatus: (ids: string[], isActive: boolean) => void;

  // Settings & Staff
  updatePharmacyInfo: (info: Partial<PharmacyInfo>) => void;
  addStaff: (staff: Omit<StaffMember, 'id' | 'lastLogin'>) => void;
  updateStaff: (id: string, staff: Partial<StaffMember>) => void;
  deleteStaff: (id: string) => void;

  // Notifications
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;

  // Helpers
  getWhatsAppUrl: (messageTemplate: string) => string;
  navigateToMedicineDetail: (medicineId: string) => void;
  navigateToArticleDetail: (articleId: string) => void;
  resetToDefaultData: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const PharmacyContext = createContext<PharmacyContextType | undefined>(undefined);

const LOCAL_STORAGE_PREFIX = 'apotek_sehat_';

function loadFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(LOCAL_STORAGE_PREFIX + key);
    if (!item) return defaultValue;
    const parsed = JSON.parse(item);
    if (
      defaultValue !== null &&
      typeof defaultValue === 'object' &&
      !Array.isArray(defaultValue)
    ) {
      return { ...defaultValue, ...parsed };
    }
    if (Array.isArray(defaultValue) && !Array.isArray(parsed)) {
      return defaultValue;
    }
    return parsed;
  } catch {
    return defaultValue;
  }
}

function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_PREFIX + key, JSON.stringify(value));
  } catch (e) {
    console.error('Failed to save to localStorage', e);
  }
}

export const PharmacyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation states
  const [isPublicMode, setIsPublicMode] = useState<boolean>(true);
  const [publicPage, setPublicPage] = useState<PublicPage>('beranda');
  const [adminTab, setAdminTab] = useState<AdminTab>('overview');

  // Detail item states
  const [selectedMedicineId, setSelectedMedicineId] = useState<string | null>(null);
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);

  // Search & Filter in catalog
  const [catalogSearchQuery, setCatalogSearchQuery] = useState<string>('');
  const [catalogCategoryFilter, setCatalogCategoryFilter] = useState<string>('Semua');
  const [catalogStockFilter, setCatalogStockFilter] = useState<string>('Semua');
  const [catalogPrescriptionFilter, setCatalogPrescriptionFilter] = useState<boolean | null>(null);

  // Entities stored with local persistence
  const [medicines, setMedicines] = useState<Medicine[]>(() =>
    loadFromStorage('medicines', initialMedicines)
  );
  const [categories, setCategories] = useState<Category[]>(() =>
    loadFromStorage('categories', initialCategories)
  );
  const [promos, setPromos] = useState<Promo[]>(() =>
    loadFromStorage('promos', initialPromos)
  );
  const [services, setServices] = useState<PharmacyService[]>(() =>
    loadFromStorage('services', initialServices)
  );
  const [articles, setArticles] = useState<Article[]>(() =>
    loadFromStorage('articles', initialArticles)
  );
  const [pharmacyInfo, setPharmacyInfo] = useState<PharmacyInfo>(() =>
    loadFromStorage('info', initialPharmacyInfo)
  );
  const [staffMembers, setStaffMembers] = useState<StaffMember[]>(() =>
    loadFromStorage('staff', initialStaff)
  );
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(() =>
    loadFromStorage('logs', initialActivityLogs)
  );
  const [notifications, setNotifications] = useState<AdminNotification[]>(() =>
    loadFromStorage('notifications', initialNotifications)
  );

  // Auth state
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() =>
    loadFromStorage('is_admin_logged', false)
  );
  const [currentStaff, setCurrentStaff] = useState<StaffMember | null>(() =>
    loadFromStorage('current_staff', initialStaff[0])
  );

  // Toast message
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [undoToast, setUndoToast] = useState<{ message: string; onUndo: () => void } | null>(null);
  const [undoTimeoutId, setUndoTimeoutId] = useState<any>(null);

  // Quick Stock & Command Palette Modals
  const [isQuickStockUpdateOpen, setIsQuickStockUpdateOpen] = useState<boolean>(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState<boolean>(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 3500);
  };

  const showUndoToast = (message: string, onUndo: () => void) => {
    if (undoTimeoutId) clearTimeout(undoTimeoutId);
    setUndoToast({ message, onUndo });
    const tid = setTimeout(() => {
      setUndoToast(null);
    }, 6000);
    setUndoTimeoutId(tid);
  };

  const dismissUndoToast = () => {
    if (undoTimeoutId) clearTimeout(undoTimeoutId);
    setUndoToast(null);
  };

  // Sync to localStorage
  useEffect(() => { saveToStorage('medicines', medicines); }, [medicines]);
  useEffect(() => { saveToStorage('categories', categories); }, [categories]);
  useEffect(() => { saveToStorage('promos', promos); }, [promos]);
  useEffect(() => { saveToStorage('services', services); }, [services]);
  useEffect(() => { saveToStorage('articles', articles); }, [articles]);
  useEffect(() => { saveToStorage('info', pharmacyInfo); }, [pharmacyInfo]);
  useEffect(() => { saveToStorage('staff', staffMembers); }, [staffMembers]);
  useEffect(() => { saveToStorage('logs', activityLogs); }, [activityLogs]);
  useEffect(() => { saveToStorage('notifications', notifications); }, [notifications]);
  useEffect(() => { saveToStorage('is_admin_logged', isAdminLoggedIn); }, [isAdminLoggedIn]);
  useEffect(() => { saveToStorage('current_staff', currentStaff); }, [currentStaff]);

  // Auth Handlers
  const loginAdmin = (email: string, roleOverride?: 'Owner' | 'Staff') => {
    const existing = staffMembers.find((s) => s.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      setCurrentStaff({
        ...existing,
        role: roleOverride || existing.role,
        lastLogin: 'Baru saja'
      });
      setIsAdminLoggedIn(true);
      showToast(`Selamat datang kembali, ${existing.name}`);
      return true;
    }
    // Fallback demo user
    const demoUser: StaffMember = {
      id: 'staff-demo',
      name: roleOverride === 'Owner' ? 'Apt. Siti Rahma (Owner)' : 'Bambang Irawan (Staff)',
      email: email || (roleOverride === 'Owner' ? 'sitirahma@apoteksehat.id' : 'bambang.farm@apoteksehat.id'),
      role: roleOverride || 'Owner',
      status: 'Active',
      lastLogin: 'Baru saja',
      avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=200&q=80'
    };
    setCurrentStaff(demoUser);
    setIsAdminLoggedIn(true);
    showToast(`Berhasil masuk sebagai ${demoUser.role}`);
    return true;
  };

  const logoutAdmin = () => {
    setIsAdminLoggedIn(false);
    setIsPublicMode(true);
    showToast('Anda telah keluar dari Dashboard Admin');
  };

  const addActivityLog = (action: string, type: ActivityLog['type']) => {
    const newLog: ActivityLog = {
      id: 'log-' + Date.now(),
      action,
      user: currentStaff ? `${currentStaff.name} (${currentStaff.role})` : 'Admin',
      timestamp: 'Baru saja',
      type
    };
    setActivityLogs((prev) => [newLog, ...prev.slice(0, 19)]);
  };

  // Medicine operations
  const addMedicine = (medicineData: Omit<Medicine, 'id' | 'updatedAt'>) => {
    const newMedicine: Medicine = {
      ...medicineData,
      id: 'med-' + Date.now(),
      updatedAt: new Date().toISOString().split('T')[0]
    };
    setMedicines((prev) => [newMedicine, ...prev]);
    addActivityLog(`Menambahkan obat baru: ${newMedicine.name}`, 'medicine');
    showToast(`Obat "${newMedicine.name}" berhasil ditambahkan`);
  };

  const updateMedicine = (id: string, updatedFields: Partial<Medicine>) => {
    setMedicines((prev) =>
      prev.map((m) =>
        m.id === id
          ? {
              ...m,
              ...updatedFields,
              updatedAt: new Date().toISOString().split('T')[0]
            }
          : m
      )
    );
    const target = medicines.find((m) => m.id === id);
    addActivityLog(`Memperbarui data obat: ${target?.name || id}`, 'medicine');
    showToast('Data obat berhasil diperbarui');
  };

  const deleteMedicine = (id: string) => {
    const target = medicines.find((m) => m.id === id);
    if (!target) return;
    setMedicines((prev) => prev.filter((m) => m.id !== id));
    addActivityLog(`Menghapus obat: ${target.name}`, 'medicine');
    
    // Provide undo capability
    showUndoToast(`Obat "${target.name}" telah dihapus`, () => {
      setMedicines((prev) => [target, ...prev]);
      addActivityLog(`Membatalkan penghapusan obat: ${target.name}`, 'medicine');
      showToast(`Obat "${target.name}" berhasil dipulihkan`);
    });
  };

  const bulkUpdateMedicineStock = (ids: string[], status: StockStatus) => {
    if (ids.length === 0) return;
    const statusLabels: Record<StockStatus, string> = {
      tersedia: 'Tersedia',
      stok_terbatas: 'Stok Terbatas',
      habis: 'Habis'
    };
    setMedicines((prev) =>
      prev.map((m) => {
        if (ids.includes(m.id)) {
          const newCount = status === 'habis' ? 0 : (status === 'stok_terbatas' ? 5 : (m.stockCount > 0 ? m.stockCount : 25));
          return {
            ...m,
            stockStatus: status,
            stockCount: newCount,
            updatedAt: new Date().toISOString().split('T')[0]
          };
        }
        return m;
      })
    );
    addActivityLog(`Mengubah status stok ${ids.length} obat menjadi ${statusLabels[status]}`, 'stock');
    showToast(`Status ${ids.length} obat berhasil diubah menjadi ${statusLabels[status]}`);
  };

  const bulkUpdateMedicineCategory = (ids: string[], category: string) => {
    if (ids.length === 0) return;
    setMedicines((prev) =>
      prev.map((m) => {
        if (ids.includes(m.id)) {
          return {
            ...m,
            category,
            updatedAt: new Date().toISOString().split('T')[0]
          };
        }
        return m;
      })
    );
    addActivityLog(`Mengubah kategori ${ids.length} obat menjadi ${category}`, 'medicine');
    showToast(`Kategori ${ids.length} obat diubah menjadi ${category}`);
  };

  const bulkDeleteMedicines = (ids: string[]) => {
    if (ids.length === 0) return;
    const targets = medicines.filter((m) => ids.includes(m.id));
    setMedicines((prev) => prev.filter((m) => !ids.includes(m.id)));
    addActivityLog(`Menghapus ${ids.length} obat sekaligus`, 'medicine');
    
    // Provide undo capability for bulk delete
    showUndoToast(`${ids.length} obat telah dihapus`, () => {
      setMedicines((prev) => [...targets, ...prev]);
      addActivityLog(`Membatalkan penghapusan ${ids.length} obat`, 'medicine');
      showToast(`${ids.length} obat berhasil dipulihkan`);
    });
  };

  const updateMedicineStockStatus = (id: string, status: StockStatus, count?: number) => {
    setMedicines((prev) =>
      prev.map((m) => {
        if (m.id === id) {
          const newCount = count !== undefined ? count : (status === 'habis' ? 0 : (status === 'stok_terbatas' ? 5 : m.stockCount || 20));
          return {
            ...m,
            stockStatus: status,
            stockCount: newCount,
            updatedAt: new Date().toISOString().split('T')[0]
          };
        }
        return m;
      })
    );
    const target = medicines.find((m) => m.id === id);
    const statusLabels: Record<StockStatus, string> = {
      tersedia: 'Tersedia',
      stok_terbatas: 'Stok Terbatas',
      habis: 'Habis'
    };
    addActivityLog(`Mengubah status stok ${target?.name} menjadi ${statusLabels[status]}`, 'stock');
    showToast(`Status stok "${target?.name}" diubah menjadi ${statusLabels[status]}`);
  };

  // Category operations
  const addCategory = (categoryData: Omit<Category, 'id'>) => {
    const newCategory: Category = {
      ...categoryData,
      id: 'cat-' + Date.now()
    };
    setCategories((prev) => [...prev, newCategory]);
    addActivityLog(`Menambahkan kategori obat: ${newCategory.name}`, 'medicine');
    showToast(`Kategori "${newCategory.name}" berhasil dibuat`);
  };

  const updateCategory = (id: string, updatedFields: Partial<Category>) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updatedFields } : c))
    );
    showToast('Kategori berhasil diperbarui');
  };

  const deleteCategory = (id: string) => {
    const target = categories.find((c) => c.id === id);
    if (!target) return;
    setCategories((prev) => prev.filter((c) => c.id !== id));
    addActivityLog(`Menghapus kategori: ${target.name}`, 'medicine');
    showUndoToast(`Kategori "${target.name}" telah dihapus`, () => {
      setCategories((prev) => [...prev, target]);
      addActivityLog(`Memulihkan kategori: ${target.name}`, 'medicine');
      showToast(`Kategori "${target.name}" berhasil dipulihkan`);
    });
  };

  const bulkDeleteCategories = (ids: string[]) => {
    if (ids.length === 0) return;
    const targets = categories.filter((c) => ids.includes(c.id));
    setCategories((prev) => prev.filter((c) => !ids.includes(c.id)));
    addActivityLog(`Menghapus ${ids.length} kategori sekaligus`, 'medicine');
    showUndoToast(`${ids.length} kategori telah dihapus`, () => {
      setCategories((prev) => [...prev, ...targets]);
      addActivityLog(`Memulihkan ${ids.length} kategori`, 'medicine');
      showToast(`${ids.length} kategori berhasil dipulihkan`);
    });
  };

  // Promo operations
  const addPromo = (promoData: Omit<Promo, 'id'>) => {
    const newPromo: Promo = {
      ...promoData,
      id: 'promo-' + Date.now()
    };
    setPromos((prev) => [newPromo, ...prev]);
    addActivityLog(`Menambahkan promo baru: ${newPromo.title}`, 'promo');
    showToast(`Promo "${newPromo.title}" berhasil ditambahkan`);
  };

  const updatePromo = (id: string, updatedFields: Partial<Promo>) => {
    setPromos((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updatedFields } : p))
    );
    showToast('Promo berhasil diperbarui');
  };

  const deletePromo = (id: string) => {
    const target = promos.find((p) => p.id === id);
    if (!target) return;
    setPromos((prev) => prev.filter((p) => p.id !== id));
    addActivityLog(`Menghapus promo: ${target.title}`, 'promo');
    showUndoToast(`Promo "${target.title}" telah dihapus`, () => {
      setPromos((prev) => [target, ...prev]);
      addActivityLog(`Memulihkan promo: ${target.title}`, 'promo');
      showToast(`Promo "${target.title}" berhasil dipulihkan`);
    });
  };

  const togglePromoStatus = (id: string) => {
    setPromos((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const next = !p.isActive;
          addActivityLog(`${next ? 'Mengaktifkan' : 'Menonaktifkan'} promo: ${p.title}`, 'promo');
          showToast(`Promo "${p.title}" sekarang ${next ? 'Aktif' : 'Nonaktif'}`);
          return { ...p, isActive: next };
        }
        return p;
      })
    );
  };

  const bulkTogglePromoStatus = (ids: string[], isActive: boolean) => {
    if (ids.length === 0) return;
    setPromos((prev) =>
      prev.map((p) => (ids.includes(p.id) ? { ...p, isActive } : p))
    );
    addActivityLog(`${isActive ? 'Mengaktifkan' : 'Menonaktifkan'} ${ids.length} promo`, 'promo');
    showToast(`${ids.length} promo berhasil di-${isActive ? 'aktifkan' : 'nonaktifkan'}`);
  };

  const bulkDeletePromos = (ids: string[]) => {
    if (ids.length === 0) return;
    const targets = promos.filter((p) => ids.includes(p.id));
    setPromos((prev) => prev.filter((p) => !ids.includes(p.id)));
    addActivityLog(`Menghapus ${ids.length} promo sekaligus`, 'promo');
    showUndoToast(`${ids.length} promo telah dihapus`, () => {
      setPromos((prev) => [...targets, ...prev]);
      addActivityLog(`Memulihkan ${ids.length} promo`, 'promo');
      showToast(`${ids.length} promo berhasil dipulihkan`);
    });
  };

  // Service operations
  const addService = (serviceData: Omit<PharmacyService, 'id'>) => {
    const newService: PharmacyService = {
      ...serviceData,
      id: 'serv-' + Date.now()
    };
    setServices((prev) => [...prev, newService]);
    addActivityLog(`Menambahkan layanan baru: ${newService.name}`, 'settings');
    showToast(`Layanan "${newService.name}" berhasil ditambahkan`);
  };

  const updateService = (id: string, updatedFields: Partial<PharmacyService>) => {
    setServices((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updatedFields } : s))
    );
    showToast('Layanan berhasil diperbarui');
  };

  const deleteService = (id: string) => {
    const target = services.find((s) => s.id === id);
    if (!target) return;
    setServices((prev) => prev.filter((s) => s.id !== id));
    addActivityLog(`Menghapus layanan: ${target.name}`, 'settings');
    showUndoToast(`Layanan "${target.name}" telah dihapus`, () => {
      setServices((prev) => [...prev, target]);
      addActivityLog(`Memulihkan layanan: ${target.name}`, 'settings');
      showToast(`Layanan "${target.name}" berhasil dipulihkan`);
    });
  };

  const toggleServiceStatus = (id: string) => {
    setServices((prev) =>
      prev.map((s) => {
        if (s.id === id) {
          const next = !s.isActive;
          addActivityLog(`${next ? 'Mengaktifkan' : 'Menonaktifkan'} layanan: ${s.name}`, 'settings');
          showToast(`Layanan "${s.name}" ${next ? 'Ditampilkan' : 'Disembunyikan'}`);
          return { ...s, isActive: next };
        }
        return s;
      })
    );
  };

  const bulkToggleServiceStatus = (ids: string[], isActive: boolean) => {
    if (ids.length === 0) return;
    setServices((prev) =>
      prev.map((s) => (ids.includes(s.id) ? { ...s, isActive } : s))
    );
    addActivityLog(`${isActive ? 'Mengaktifkan' : 'Menonaktifkan'} ${ids.length} layanan`, 'settings');
    showToast(`${ids.length} layanan berhasil di-${isActive ? 'tampilkan' : 'sembunyikan'}`);
  };

  const bulkDeleteServices = (ids: string[]) => {
    if (ids.length === 0) return;
    const targets = services.filter((s) => ids.includes(s.id));
    setServices((prev) => prev.filter((s) => !ids.includes(s.id)));
    addActivityLog(`Menghapus ${ids.length} layanan sekaligus`, 'settings');
    showUndoToast(`${ids.length} layanan telah dihapus`, () => {
      setServices((prev) => [...prev, ...targets]);
      addActivityLog(`Memulihkan ${ids.length} layanan`, 'settings');
      showToast(`${ids.length} layanan berhasil dipulihkan`);
    });
  };

  // Article operations
  const addArticle = (articleData: Omit<Article, 'id'>) => {
    const newArticle: Article = {
      ...articleData,
      id: 'art-' + Date.now()
    };
    setArticles((prev) => [newArticle, ...prev]);
    addActivityLog(`Menulis artikel baru: ${newArticle.title}`, 'article');
    showToast(`Artikel "${newArticle.title}" berhasil disimpan`);
  };

  const updateArticle = (id: string, updatedFields: Partial<Article>) => {
    setArticles((prev) =>
      prev.map((a) => (a.id === id ? { ...a, ...updatedFields } : a))
    );
    showToast('Artikel berhasil diperbarui');
  };

  const deleteArticle = (id: string) => {
    const target = articles.find((a) => a.id === id);
    if (!target) return;
    setArticles((prev) => prev.filter((a) => a.id !== id));
    addActivityLog(`Menghapus artikel: ${target.title}`, 'article');
    showUndoToast(`Artikel "${target.title}" telah dihapus`, () => {
      setArticles((prev) => [target, ...prev]);
      addActivityLog(`Memulihkan artikel: ${target.title}`, 'article');
      showToast(`Artikel "${target.title}" berhasil dipulihkan`);
    });
  };

  const toggleArticlePublish = (id: string) => {
    setArticles((prev) =>
      prev.map((a) => {
        if (a.id === id) {
          const next = !a.isPublished;
          addActivityLog(`${next ? 'Menerbitkan' : 'Mengubah draf'} artikel: ${a.title}`, 'article');
          showToast(`Artikel "${a.title}" ${next ? 'Diterbitkan' : 'Diubah ke Draf'}`);
          return { ...a, isPublished: next };
        }
        return a;
      })
    );
  };

  const bulkToggleArticleStatus = (ids: string[], isPublished: boolean) => {
    if (ids.length === 0) return;
    setArticles((prev) =>
      prev.map((a) => (ids.includes(a.id) ? { ...a, isPublished } : a))
    );
    addActivityLog(`${isPublished ? 'Menerbitkan' : 'Menjadikan draf'} ${ids.length} artikel`, 'article');
    showToast(`${ids.length} artikel berhasil di-${isPublished ? 'terbitkan' : 'jadikan draf'}`);
  };

  const bulkDeleteArticles = (ids: string[]) => {
    if (ids.length === 0) return;
    const targets = articles.filter((a) => ids.includes(a.id));
    setArticles((prev) => prev.filter((a) => !ids.includes(a.id)));
    addActivityLog(`Menghapus ${ids.length} artikel sekaligus`, 'article');
    showUndoToast(`${ids.length} artikel telah dihapus`, () => {
      setArticles((prev) => [...targets, ...prev]);
      addActivityLog(`Memulihkan ${ids.length} artikel`, 'article');
      showToast(`${ids.length} artikel berhasil dipulihkan`);
    });
  };

  // Pharmacy Info
  const updatePharmacyInfo = (updatedInfo: Partial<PharmacyInfo>) => {
    setPharmacyInfo((prev) => ({ ...prev, ...updatedInfo }));
    addActivityLog('Memperbarui informasi profil dan kontak apotek', 'settings');
    showToast('Informasi apotek berhasil disimpan');
  };

  // Staff operations
  const addStaff = (staffData: Omit<StaffMember, 'id' | 'lastLogin'>) => {
    const newStaff: StaffMember = {
      ...staffData,
      id: 'staff-' + Date.now(),
      lastLogin: 'Belum pernah login'
    };
    setStaffMembers((prev) => [...prev, newStaff]);
    addActivityLog(`Menambahkan staf baru: ${newStaff.name} (${newStaff.role})`, 'staff');
    showToast(`Staf "${newStaff.name}" berhasil didaftarkan`);
  };

  const updateStaff = (id: string, updatedFields: Partial<StaffMember>) => {
    setStaffMembers((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updatedFields } : s))
    );
    showToast('Data staf berhasil diperbarui');
  };

  const deleteStaff = (id: string) => {
    const target = staffMembers.find((s) => s.id === id);
    if (!target) return;
    setStaffMembers((prev) => prev.filter((s) => s.id !== id));
    addActivityLog(`Menghapus staf: ${target.name}`, 'staff');
    showUndoToast(`Staf "${target.name}" telah dihapus`, () => {
      setStaffMembers((prev) => [...prev, target]);
      addActivityLog(`Memulihkan akun staf: ${target.name}`, 'staff');
      showToast(`Akun staf "${target.name}" berhasil dipulihkan`);
    });
  };

  const bulkDeleteStaff = (ids: string[]) => {
    if (ids.length === 0) return;
    const targets = staffMembers.filter((s) => ids.includes(s.id));
    setStaffMembers((prev) => prev.filter((s) => !ids.includes(s.id)));
    addActivityLog(`Menghapus ${ids.length} akun staf`, 'staff');
    showUndoToast(`${ids.length} staf telah dihapus`, () => {
      setStaffMembers((prev) => [...prev, ...targets]);
      addActivityLog(`Memulihkan ${ids.length} akun staf`, 'staff');
      showToast(`${ids.length} akun staf berhasil dipulihkan`);
    });
  };

  const bulkToggleStaffStatus = (ids: string[], isActive: boolean) => {
    if (ids.length === 0) return;
    setStaffMembers((prev) =>
      prev.map((s) => (ids.includes(s.id) ? { ...s, isActive, status: isActive ? 'Active' : 'Inactive' } : s))
    );
    addActivityLog(`${isActive ? 'Mengaktifkan' : 'Menonaktifkan'} ${ids.length} akun staf`, 'staff');
    showToast(`${ids.length} staf berhasil di-${isActive ? 'aktifkan' : 'nonaktifkan'}`);
  };

  // Notifications
  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast('Semua notifikasi telah ditandai dibaca');
  };

  // Navigation helpers
  const navigateToMedicineDetail = (medicineId: string) => {
    setSelectedMedicineId(medicineId);
    setPublicPage('detail-obat');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToArticleDetail = (articleId: string) => {
    setSelectedArticleId(articleId);
    setPublicPage('detail-artikel');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getWhatsAppUrl = (messageTemplate: string): string => {
    const phone = pharmacyInfo.whatsappNumber || '6281234567890';
    return `https://wa.me/${phone}?text=${encodeURIComponent(messageTemplate)}`;
  };

  const resetToDefaultData = () => {
    setMedicines(initialMedicines);
    setCategories(initialCategories);
    setPromos(initialPromos);
    setServices(initialServices);
    setArticles(initialArticles);
    setPharmacyInfo(initialPharmacyInfo);
    setStaffMembers(initialStaff);
    setActivityLogs(initialActivityLogs);
    setNotifications(initialNotifications);
    showToast('Data berhasil di-reset ke nilai default apotek');
  };

  return (
    <PharmacyContext.Provider
      value={{
        isPublicMode,
        setIsPublicMode,
        publicPage,
        setPublicPage,
        adminTab,
        setAdminTab,
        selectedMedicineId,
        setSelectedMedicineId,
        selectedArticleId,
        setSelectedArticleId,
        catalogSearchQuery,
        setCatalogSearchQuery,
        catalogCategoryFilter,
        setCatalogCategoryFilter,
        catalogStockFilter,
        setCatalogStockFilter,
        catalogPrescriptionFilter,
        setCatalogPrescriptionFilter,
        medicines,
        categories,
        promos,
        services,
        articles,
        pharmacyInfo,
        staffMembers,
        staffList: staffMembers,
        activityLogs,
        notifications,
        isAdminLoggedIn,
        currentStaff,
        loginAdmin,
        logoutAdmin,
        addMedicine,
        updateMedicine,
        deleteMedicine,
        updateMedicineStockStatus,
        bulkUpdateMedicineStock,
        bulkUpdateMedicineCategory,
        bulkDeleteMedicines,
        isQuickStockUpdateOpen,
        setIsQuickStockUpdateOpen,
        isCommandPaletteOpen,
        setIsCommandPaletteOpen,
        undoToast,
        showUndoToast,
        dismissUndoToast,
        addCategory,
        updateCategory,
        deleteCategory,
        bulkDeleteCategories,
        addPromo,
        updatePromo,
        deletePromo,
        togglePromoStatus,
        bulkTogglePromoStatus,
        bulkDeletePromos,
        addService,
        updateService,
        deleteService,
        toggleServiceStatus,
        bulkToggleServiceStatus,
        bulkDeleteServices,
        addArticle,
        updateArticle,
        deleteArticle,
        toggleArticlePublish,
        bulkToggleArticleStatus,
        bulkDeleteArticles,
        updatePharmacyInfo,
        addStaff,
        updateStaff,
        deleteStaff,
        bulkDeleteStaff,
        bulkToggleStaffStatus,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        getWhatsAppUrl,
        navigateToMedicineDetail,
        navigateToArticleDetail,
        resetToDefaultData,
        toastMessage,
        showToast
      }}
    >
      {children}
    </PharmacyContext.Provider>
  );
};

export const usePharmacy = () => {
  const context = useContext(PharmacyContext);
  if (!context) {
    throw new Error('usePharmacy must be used within a PharmacyProvider');
  }
  return context;
};
