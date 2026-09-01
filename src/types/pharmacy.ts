export type StockStatus = 'tersedia' | 'stok_terbatas' | 'habis';

export type UserRole = 'Owner' | 'Staff';

export interface Medicine {
  id: string;
  name: string;
  genericName: string;
  category: string;
  dosage: string;
  unit: string;
  price: number | null; // null if requires prescription or inquiry only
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
  isFeatured?: boolean;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  iconName?: string;
  icon?: string;
  medicineCount?: number;
}

export interface Promo {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  discountText?: string;
  bannerImage?: string;
  image?: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  targetCategory?: string;
  code?: string;
  terms?: string;
}

export interface PharmacyService {
  id: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  isFree: boolean;
  feeEstimate?: string;
  displayOrder: number;
  isActive: boolean;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  coverImage: string;
  image?: string;
  author: string;
  authorRole: string;
  publishedAt: string;
  date?: string;
  readTimeMinutes: number;
  readTime?: string;
  isPublished: boolean;
  tags: string[];
}

export interface OperatingHour {
  day: string;
  open: string;
  close: string;
  isClosed: boolean;
}

export interface Pharmacist {
  id: string;
  name: string;
  title: string;
  sipa: string;
  photo: string;
  role: string;
  bio: string;
}

export interface PharmacyInfo {
  name: string;
  tagline: string;
  siaNumber: string;
  sipaNumber: string;
  address: string;
  districtCity: string;
  postalCode: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl?: string;
  aboutText: string;
  establishedYear: string;
  operatingHours: OperatingHour[];
  socialMedia: {
    instagram: string;
    facebook: string;
    tiktok: string;
  };
  pharmacists: Pharmacist[];
}

export interface StaffMember {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: 'Active' | 'Inactive';
  lastLogin: string;
  avatar: string;
  phone?: string;
  isActive?: boolean;
}

export interface ActivityLog {
  id: string;
  action: string;
  user: string;
  timestamp: string;
  type: 'stock' | 'promo' | 'article' | 'settings' | 'staff' | 'medicine';
}

export interface AdminNotification {
  id: string;
  title: string;
  message: string;
  type: 'warning' | 'info' | 'success';
  timestamp: string;
  read: boolean;
  linkTab?: string;
}
