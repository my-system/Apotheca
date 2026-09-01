import React, { useState } from 'react';
import { usePharmacy } from '../../context/PharmacyContext';
import {
  Search,
  Pill,
  HeartPulse,
  Activity,
  Baby,
  Sparkles,
  Cross,
  Clock,
  MapPin,
  Phone,
  MessageCircle,
  ShieldCheck,
  Truck,
  UserCheck,
  FlaskConical,
  ArrowRight,
  CheckCircle2,
  Tag,
  Calendar,
  AlertCircle,
  FileText,
  ChevronRight,
  ShieldAlert
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const {
    pharmacyInfo,
    categories,
    medicines,
    promos,
    services,
    articles,
    setPublicPage,
    setCatalogSearchQuery,
    setCatalogCategoryFilter,
    navigateToMedicineDetail,
    navigateToArticleDetail,
    getWhatsAppUrl
  } = usePharmacy();

  const [searchInput, setSearchInput] = useState('');

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setCatalogSearchQuery(searchInput.trim());
      setPublicPage('katalog');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCategoryClick = (categoryName: string) => {
    setCatalogCategoryFilter(categoryName);
    setPublicPage('katalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Map category icons
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Pill': return <Pill className="w-6 h-6" />;
      case 'ShieldAlert': return <ShieldAlert className="w-6 h-6" />;
      case 'HeartPulse': return <HeartPulse className="w-6 h-6" />;
      case 'Activity': return <Activity className="w-6 h-6" />;
      case 'Baby': return <Baby className="w-6 h-6" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6" />;
      case 'Cross': return <Cross className="w-6 h-6" />;
      default: return <Pill className="w-6 h-6" />;
    }
  };

  // Map service icons
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'UserCheck': return <UserCheck className="w-6 h-6 text-emerald-600" />;
      case 'Activity': return <Activity className="w-6 h-6 text-emerald-600" />;
      case 'Truck': return <Truck className="w-6 h-6 text-emerald-600" />;
      case 'FlaskConical': return <FlaskConical className="w-6 h-6 text-emerald-600" />;
      default: return <Activity className="w-6 h-6 text-emerald-600" />;
    }
  };

  // Top featured/popular medicines
  const featuredMedicines = medicines.filter((m) => m.isActive).slice(0, 4);
  const activePromos = promos.filter((p) => p.isActive).slice(0, 3);
  const previewServices = services.filter((s) => s.isActive).slice(0, 4);

  return (
    <div className="space-y-12 sm:space-y-16 pb-16">
      {/* 1. Hero Section */}
      <section className="relative bg-gradient-to-b from-emerald-50/80 via-teal-50/40 to-white pt-6 pb-12 sm:py-20 border-b border-emerald-100/60">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/90 text-emerald-800 text-[11px] sm:text-xs font-bold border border-emerald-200 shadow-2xs">
                <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-700 shrink-0" />
                <span className="truncate">Pelayanan Kefarmasian Berizin Resmi & Ramah</span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.2]">
                Apotek Terpercaya di Lingkungan Anda
              </h1>

              <p className="text-sm sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Cek stok obat secara langsung, tebus resep dokter, hingga konsultasi aturan pakai bersama Apoteker berlisensi kami.
              </p>

              {/* Large Search Bar - Most prominent action on mobile */}
              <form onSubmit={handleHeroSearch} className="relative max-w-2xl group pt-1">
                <div className="relative flex items-center shadow-lg shadow-emerald-900/5 rounded-2xl bg-white border-2 border-emerald-300 focus-within:border-emerald-600 focus-within:ring-4 focus-within:ring-emerald-500/10 transition-all p-1 sm:p-1.5">
                  <div className="pl-3 pr-2 text-emerald-600">
                    <Search className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <input
                    type="text"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Cari obat, misal: Paracetamol, Vitamin C..."
                    className="w-full py-2.5 sm:py-3 px-1 sm:px-2 text-slate-800 placeholder-slate-400 bg-transparent text-sm sm:text-base focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white px-4 sm:px-7 py-2.5 sm:py-3 rounded-xl font-bold text-xs sm:text-base transition-all flex items-center gap-1.5 cursor-pointer shadow-sm shrink-0 min-h-[44px]"
                  >
                    <span>Cari Obat</span>
                    <ArrowRight className="w-4 h-4 hidden sm:inline" />
                  </button>
                </div>

                {/* Popular Search tags - Horizontal swipeable on mobile */}
                <div className="flex items-center gap-1.5 sm:gap-2 mt-2.5 text-xs text-slate-500 overflow-x-auto pb-1 no-scrollbar">
                  <span className="font-bold text-slate-600 shrink-0 text-[11px]">Populer:</span>
                  {['Paracetamol', 'Vitamin C', 'Tensimeter', 'Minyak Telon', 'Antiseptik'].map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => {
                        setCatalogSearchQuery(term);
                        setPublicPage('katalog');
                      }}
                      className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-emerald-400 hover:text-emerald-700 transition-colors cursor-pointer text-[11px] font-semibold shrink-0 whitespace-nowrap active:bg-emerald-50"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </form>

              {/* Trust highlights checklist */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 pt-3 border-t border-emerald-100">
                <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold text-slate-700">
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0" />
                  <span>100% Asli & BPOM</span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold text-slate-700">
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0" />
                  <span>Konsultasi Apoteker</span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold text-slate-700 col-span-2 sm:col-span-1">
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0" />
                  <span>Siap Antar ke Rumah</span>
                </div>
              </div>
            </div>

            {/* Right Supporting Image / Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=800&q=80"
                  alt="Interior Apotek Sehat Bersama dan Apoteker"
                  className="w-full h-56 sm:h-80 lg:h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent flex flex-col justify-end p-4 sm:p-6 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-emerald-300">
                      Apoteker Jaga Siap Melayani
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                    Apt. Siti Rahma, S.Farm & Tim
                  </h3>
                  <p className="text-[11px] sm:text-xs text-slate-200 mt-0.5 line-clamp-2">
                    Konsultasi obat ramah, peracikan resep steril, & pemeriksaan kesehatan.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Info Bar Section (3 Tappable Rows on Mobile) */}
      <section className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 -mt-6 sm:-mt-8">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200/80 flex flex-col md:grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-100 overflow-hidden">
          {/* Jam Operasional */}
          <div
            onClick={() => setPublicPage('kontak')}
            className="p-4 sm:p-6 flex items-center sm:items-start gap-3.5 hover:bg-emerald-50/50 transition-colors cursor-pointer group"
          >
            <div className="p-2.5 sm:p-3 rounded-xl bg-emerald-100 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white transition-colors shrink-0">
              <Clock className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-[10px] sm:text-xs font-bold text-emerald-700 uppercase tracking-wider block">
                Jam Operasional
              </span>
              <h4 className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">
                08:00 - 22:00 WIB
              </h4>
              <p className="text-[11px] sm:text-xs text-slate-500">
                Buka setiap hari Senin s/d Minggu
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 sm:hidden shrink-0" />
          </div>

          {/* Lokasi */}
          <a
            href={pharmacyInfo.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 sm:p-6 flex items-center sm:items-start gap-3.5 hover:bg-emerald-50/50 transition-colors cursor-pointer group"
          >
            <div className="p-2.5 sm:p-3 rounded-xl bg-teal-100 text-teal-700 group-hover:bg-teal-600 group-hover:text-white transition-colors shrink-0">
              <MapPin className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-[10px] sm:text-xs font-bold text-teal-700 uppercase tracking-wider block">
                Lokasi Apotek
              </span>
              <h4 className="text-sm sm:text-base font-bold text-slate-900 mt-0.5 truncate">
                Jl. Kesehatan Raya No. 128
              </h4>
              <p className="text-[11px] sm:text-xs text-slate-500">
                {pharmacyInfo.districtCity} (Buka Peta)
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 sm:hidden shrink-0" />
          </a>

          {/* Hubungi Kami */}
          <a
            href={getWhatsAppUrl('Halo Apotek Sehat Bersama, saya ingin bertanya.')}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 sm:p-6 flex items-center sm:items-start gap-3.5 hover:bg-emerald-50/50 transition-colors cursor-pointer group"
          >
            <div className="p-2.5 sm:p-3 rounded-xl bg-emerald-100 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white transition-colors shrink-0">
              <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-[10px] sm:text-xs font-bold text-emerald-700 uppercase tracking-wider block">
                Konsultasi Cepat
              </span>
              <h4 className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">
                +62 {pharmacyInfo.whatsappNumber.slice(2)}
              </h4>
              <p className="text-[11px] sm:text-xs text-slate-500">
                Respon cepat WhatsApp & Telepon
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 sm:hidden shrink-0" />
          </a>
        </div>
      </section>

      {/* 3. Quick Category Icons Row (Horizontal Swipeable on Mobile) */}
      <section className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-4 sm:mb-8">
          <div>
            <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Kategori Kebutuhan Sehat
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5 hidden sm:block">
              Pilih kategori untuk melihat daftar obat dan produk kesehatan yang tersedia di apotek kami.
            </p>
          </div>
          <button
            onClick={() => setPublicPage('katalog')}
            className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1 sm:hidden cursor-pointer"
          >
            <span>Semua</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Horizontal Scroll / Desktop Grid */}
        <div className="flex sm:grid sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 overflow-x-auto pb-3 pt-1 no-scrollbar snap-x">
          {categories.slice(0, 6).map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryClick(cat.name)}
              className="flex flex-col items-center text-center p-3.5 sm:p-5 rounded-2xl bg-white border border-slate-200 hover:border-emerald-400 hover:shadow-md transition-all group cursor-pointer shrink-0 min-w-[105px] sm:min-w-0 snap-start active:scale-95"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mb-2 sm:mb-3 group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-2xs">
                {getCategoryIcon(cat.iconName)}
              </div>
              <span className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-emerald-700 transition-colors line-clamp-1">
                {cat.name}
              </span>
              <span className="text-[10px] text-slate-400 mt-0.5 hidden sm:block line-clamp-1">
                {cat.description.split('(')[0]}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 4. Featured / Promo Banners (Swipeable Carousel on Mobile) */}
      {activePromos.length > 0 && (
        <section className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <div>
              <div className="flex items-center gap-1.5 text-emerald-700 font-bold text-[10px] sm:text-xs uppercase tracking-wider">
                <Tag className="w-3.5 h-3.5" />
                <span>Promo Spesial Bulan Ini</span>
              </div>
              <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 mt-0.5">
                Penawaran & Paket Hemat
              </h2>
            </div>
            <button
              onClick={() => {
                setCatalogCategoryFilter('Vitamin & Suplemen');
                setPublicPage('katalog');
              }}
              className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800 transition-colors cursor-pointer"
            >
              <span>Lihat Produk</span>
              <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>

          <div className="flex sm:grid sm:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto pb-3 snap-x no-scrollbar">
            {activePromos.map((promo) => (
              <div
                key={promo.id}
                className="rounded-2xl bg-white border border-emerald-200/80 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col group shrink-0 min-w-[270px] sm:min-w-0 snap-start"
              >
                <div className="relative h-36 sm:h-44 overflow-hidden bg-slate-100">
                  <img
                    src={promo.bannerImage}
                    alt={promo.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {promo.discountText && (
                    <div className="absolute top-2.5 left-2.5 bg-emerald-600 text-white text-[10px] sm:text-xs font-extrabold px-2.5 py-0.5 sm:py-1 rounded-full shadow-xs">
                      {promo.discountText}
                    </div>
                  )}
                  {promo.code && (
                    <div className="absolute bottom-2.5 right-2.5 bg-slate-900/85 backdrop-blur-xs text-white text-[10px] font-mono px-2 py-0.5 rounded border border-white/20">
                      Kode: {promo.code}
                    </div>
                  )}
                </div>

                <div className="p-3.5 sm:p-5 flex-1 flex flex-col justify-between space-y-2.5">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm sm:text-base group-hover:text-emerald-700 transition-colors line-clamp-1">
                      {promo.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed line-clamp-2">
                      {promo.subtitle}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[10px] sm:text-[11px] text-slate-500">
                      <Calendar className="w-3 h-3 text-emerald-600" />
                      <span>s/d {promo.endDate}</span>
                    </div>

                    <a
                      href={getWhatsAppUrl(`Halo Apotek Sehat Bersama, saya ingin klaim promo: ${promo.title}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
                    >
                      <span>Klaim via WA</span>
                      <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. Featured Medicine Cards (2-Column Grid on Mobile) */}
      <section className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-4 sm:mb-8">
          <div>
            <span className="text-[10px] sm:text-xs font-bold text-emerald-700 uppercase tracking-wider block">
              Katalog Unggulan
            </span>
            <h2 className="text-lg sm:text-3xl font-extrabold text-slate-900 mt-0.5">
              Obat & Vitamin Terlaris
            </h2>
          </div>
          <button
            onClick={() => setPublicPage('katalog')}
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl transition-colors cursor-pointer"
          >
            <span>Katalog Lengkap</span>
            <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {featuredMedicines.map((med) => {
            const stockColor =
              med.stockStatus === 'tersedia'
                ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                : med.stockStatus === 'stok_terbatas'
                ? 'bg-amber-100 text-amber-800 border-amber-200'
                : 'bg-rose-100 text-rose-800 border-rose-200';

            const stockLabel =
              med.stockStatus === 'tersedia'
                ? 'Tersedia'
                : med.stockStatus === 'stok_terbatas'
                ? 'Terbatas'
                : 'Habis';

            return (
              <div
                key={med.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <div
                    onClick={() => navigateToMedicineDetail(med.id)}
                    className="relative h-32 sm:h-44 bg-slate-50 overflow-hidden p-2 sm:p-4 flex items-center justify-center cursor-pointer"
                  >
                    <img
                      src={med.image}
                      alt={med.name}
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2 left-2 flex flex-col gap-1">
                      <span className={`text-[9px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded-md border ${stockColor}`}>
                        {stockLabel}
                      </span>
                    </div>

                    {med.requiresPrescription && (
                      <span className="absolute top-2 right-2 text-[9px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded bg-purple-100 text-purple-800 border border-purple-200 flex items-center gap-0.5">
                        <FileText className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                        <span>Resep</span>
                      </span>
                    )}
                  </div>

                  <div className="p-3 sm:p-4 space-y-1 sm:space-y-2">
                    <span className="text-[10px] sm:text-[11px] font-bold text-emerald-700 block truncate">
                      {med.category}
                    </span>
                    <h3
                      onClick={() => navigateToMedicineDetail(med.id)}
                      className="font-bold text-slate-900 text-xs sm:text-sm leading-snug line-clamp-2 hover:text-emerald-700 cursor-pointer transition-colors"
                    >
                      {med.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 truncate">
                      {med.dosage}
                    </p>
                  </div>
                </div>

                <div className="p-3 sm:p-4 pt-0 border-t border-slate-100 mt-1">
                  <div className="my-2">
                    {med.requiresPrescription ? (
                      <span className="text-[10px] sm:text-xs font-semibold text-purple-800 bg-purple-50 px-1.5 py-0.5 rounded block text-center">
                        Resep Dokter
                      </span>
                    ) : med.price ? (
                      <div>
                        <span className="text-[9px] sm:text-[10px] text-slate-400 block">Harga</span>
                        <span className="text-xs sm:text-base font-extrabold text-emerald-700 block">
                          Rp {med.price.toLocaleString('id-ID')}
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs text-slate-500">Tanya Apoteker</span>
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
                      href={getWhatsAppUrl(`Halo Apotek Sehat Bersama, saya ingin bertanya ketersediaan obat: ${med.name}`)}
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
      </section>

      {/* 6. Layanan Kami Preview (Vertical list on Mobile) */}
      <section className="bg-emerald-900 text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <span className="text-[10px] sm:text-xs font-bold text-emerald-300 uppercase tracking-widest block">
              Layanan Unggulan
            </span>
            <h2 className="text-xl sm:text-3xl font-extrabold text-white mt-1">
              Pelayanan Komprehensif Kesehatan
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/80 mt-1.5">
              Siap mendampingi kebutuhan medis dan pola hidup sehat seluruh anggota keluarga Anda.
            </p>
          </div>

          {/* Stacked Vertical on Mobile, Grid on Desktop */}
          <div className="flex flex-col sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {previewServices.map((service) => (
              <div
                key={service.id}
                onClick={() => setPublicPage('layanan')}
                className="bg-emerald-800/80 border border-emerald-700/80 rounded-2xl p-4 sm:p-6 flex sm:flex-col items-center sm:items-start gap-4 sm:gap-0 justify-between hover:bg-emerald-800 transition-colors cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-md shrink-0 sm:mb-3">
                  {getServiceIcon(service.iconName)}
                </div>

                <div className="flex-1 min-w-0 sm:w-full space-y-1">
                  <h3 className="font-bold text-white text-sm sm:text-base">
                    {service.name}
                  </h3>
                  <p className="text-xs text-emerald-100/80 leading-relaxed line-clamp-2">
                    {service.shortDescription}
                  </p>
                  <div className="pt-2 flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-emerald-300">
                      {service.feeEstimate}
                    </span>
                    <span className="text-xs font-bold text-emerald-200 inline-flex items-center gap-1">
                      <span>Detail</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={() => setPublicPage('layanan')}
              className="inline-flex items-center justify-center gap-2 bg-white text-emerald-900 hover:bg-emerald-50 px-5 py-3 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer w-full sm:w-auto"
            >
              <span>Lihat Seluruh Layanan Apotek</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 7. Artikel Kesehatan Preview */}
      <section className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-4 sm:mb-8">
          <div>
            <span className="text-[10px] sm:text-xs font-bold text-emerald-700 uppercase tracking-wider block">
              Edukasi Apoteker
            </span>
            <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 mt-0.5">
              Artikel & Tips Kesehatan
            </h2>
          </div>
          <button
            onClick={() => setPublicPage('artikel')}
            className="text-xs sm:text-sm font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 cursor-pointer"
          >
            <span>Semua Artikel</span>
            <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>

        <div className="flex sm:grid sm:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto pb-3 snap-x no-scrollbar">
          {articles.filter((a) => a.isPublished).slice(0, 3).map((art) => (
            <div
              key={art.id}
              onClick={() => navigateToArticleDetail(art.id)}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between shrink-0 min-w-[260px] sm:min-w-0 snap-start"
            >
              <div>
                <div className="relative h-36 sm:h-44 overflow-hidden bg-slate-100">
                  <img
                    src={art.coverImage}
                    alt={art.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2.5 left-2.5 bg-emerald-600 text-white text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                    {art.category}
                  </div>
                </div>

                <div className="p-3.5 sm:p-5 space-y-1.5">
                  <span className="text-[10px] sm:text-[11px] text-slate-400 font-medium block">
                    {art.publishedAt} • {art.readTimeMinutes} mnt baca
                  </span>
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base group-hover:text-emerald-700 transition-colors leading-snug line-clamp-2">
                    {art.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {art.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-3.5 sm:p-5 pt-0 flex items-center justify-between text-xs font-semibold text-emerald-700">
                <span className="text-[11px] text-slate-500 truncate max-w-[140px]">{art.author}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Bottom Prescription Submission & Consultation CTA */}
      <section className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-700 p-6 sm:p-12 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8">
          <div className="space-y-2 sm:space-y-3 max-w-xl text-left">
            <span className="inline-block bg-white/20 text-white text-[10px] sm:text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Layanan Penebusan Cepat
            </span>
            <h2 className="text-xl sm:text-3xl font-extrabold text-white leading-tight">
              Punya Resep Dokter? Kirim Fotonya via WhatsApp
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
              Apoteker kami akan langsung memeriksa ketersediaan obat, menghitung harga resmi, dan menyiapkan pesanan Anda.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 shrink-0 w-full md:w-auto">
            <a
              href={getWhatsAppUrl('Halo Apoteker Sehat Bersama, saya ingin menebus resep dokter berikut (saya lampirkan foto resep).')}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-emerald-800 hover:bg-emerald-50 px-5 py-3.5 rounded-xl font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer min-h-[44px]"
            >
              <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 fill-emerald-800 text-white" />
              <span>Kirim Foto Resep ke WA</span>
            </a>
            <button
              onClick={() => setPublicPage('kontak')}
              className="bg-emerald-800/80 hover:bg-emerald-900 text-white border border-emerald-400/40 px-5 py-3.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer min-h-[44px]"
            >
              Lihat Alamat Apotek
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
