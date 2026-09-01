import React from 'react';
import { usePharmacy } from '../../context/PharmacyContext';
import {
  ArrowLeft,
  MessageCircle,
  FileText,
  ShieldCheck,
  AlertTriangle,
  Info,
  Clock,
  Pill,
  CheckCircle2,
  Share2,
  ChevronRight
} from 'lucide-react';

export const MedicineDetailPage: React.FC = () => {
  const {
    medicines,
    selectedMedicineId,
    setPublicPage,
    navigateToMedicineDetail,
    getWhatsAppUrl,
    showToast
  } = usePharmacy();

  const medicine = medicines.find((m) => m.id === selectedMedicineId) || medicines[0];

  if (!medicine) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <p className="text-slate-500">Obat tidak ditemukan.</p>
        <button
          onClick={() => setPublicPage('katalog')}
          className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold"
        >
          Kembali ke Katalog
        </button>
      </div>
    );
  }

  const stockBadge =
    medicine.stockStatus === 'tersedia'
      ? { bg: 'bg-emerald-100 text-emerald-800 border-emerald-300', text: 'Tersedia di Apotek', dot: 'bg-emerald-500' }
      : medicine.stockStatus === 'stok_terbatas'
      ? { bg: 'bg-amber-100 text-amber-800 border-amber-300', text: 'Stok Terbatas (Segera Hubungi)', dot: 'bg-amber-500' }
      : { bg: 'bg-rose-100 text-rose-800 border-rose-300', text: 'Stok Habis (Bisa Pesan Khusus)', dot: 'bg-rose-500' };

  // Related products from same category or general
  const relatedMedicines = medicines
    .filter((m) => m.id !== medicine.id && (m.category === medicine.category || m.isActive))
    .slice(0, 4);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Tautan informasi obat telah disalin!');
  };

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-4 sm:py-8 space-y-6 sm:space-y-12">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center gap-1.5 text-xs text-slate-500 overflow-x-auto no-scrollbar py-1">
        <button
          onClick={() => setPublicPage('beranda')}
          className="hover:text-emerald-700 cursor-pointer font-medium shrink-0"
        >
          Beranda
        </button>
        <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-400" />
        <button
          onClick={() => setPublicPage('katalog')}
          className="hover:text-emerald-700 cursor-pointer font-medium shrink-0"
        >
          Katalog Obat
        </button>
        <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-400" />
        <span className="text-slate-800 font-bold truncate max-w-[160px] sm:max-w-xs">{medicine.name}</span>
      </div>

      {/* Main 2-Column Product Detail Layout */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-start">
        {/* Left Column: Product Image & Badges */}
        <div className="lg:col-span-5 space-y-3 sm:space-y-4">
          <div className="relative rounded-2xl bg-slate-50 border border-slate-200/80 p-4 sm:p-8 flex items-center justify-center min-h-[240px] sm:min-h-[380px] overflow-hidden">
            <img
              src={medicine.image}
              alt={medicine.name}
              className="max-h-56 sm:max-h-80 max-w-full object-contain hover:scale-105 transition-transform duration-300"
            />

            {/* Badges on Image */}
            <div className="absolute top-3 left-3 flex flex-col gap-1.5">
              <span className={`text-[10px] sm:text-xs font-bold px-2.5 sm:px-3 py-1 rounded-full border flex items-center gap-1.5 shadow-2xs ${stockBadge.bg}`}>
                <span className={`w-2 h-2 rounded-full ${stockBadge.dot}`} />
                <span>{stockBadge.text}</span>
              </span>
            </div>

            {medicine.requiresPrescription && (
              <div className="absolute top-3 right-3 bg-purple-100 text-purple-900 border border-purple-200 text-[10px] sm:text-xs font-bold px-2.5 sm:px-3 py-1 rounded-full flex items-center gap-1 shadow-2xs">
                <FileText className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
                <span>Wajib Resep</span>
              </div>
            )}
          </div>

          {/* Trust Guarantees */}
          <div className="grid grid-cols-2 gap-2 sm:gap-3 text-xs">
            <div className="p-2.5 sm:p-3 rounded-xl bg-slate-50 border border-slate-200/60 flex items-center gap-2 sm:gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <div>
                <p className="font-bold text-slate-800 text-[11px] sm:text-xs">100% Asli</p>
                <p className="text-[10px] sm:text-[11px] text-slate-500">Distributor Resmi</p>
              </div>
            </div>
            <div className="p-2.5 sm:p-3 rounded-xl bg-slate-50 border border-slate-200/60 flex items-center gap-2 sm:gap-2.5">
              <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
              <div>
                <p className="font-bold text-slate-800 text-[11px] sm:text-xs">Siap Antar</p>
                <p className="text-[10px] sm:text-[11px] text-slate-500">Radius 5 KM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Title, Category, Price, CTA & Prescriptions */}
        <div className="lg:col-span-7 space-y-4 sm:space-y-6">
          {/* Header metadata */}
          <div className="space-y-2 border-b border-slate-100 pb-4 sm:pb-5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200/60">
                {medicine.category}
              </span>
              <button
                onClick={handleShare}
                className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-emerald-700 p-1.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer min-h-[36px]"
                title="Bagikan Tautan"
              >
                <Share2 className="w-4 h-4" />
                <span>Bagikan</span>
              </button>
            </div>

            <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
              {medicine.name}
            </h1>
            <p className="text-xs sm:text-sm font-medium text-slate-500">
              Nama Generik / Zat Aktif: <span className="text-slate-700 font-semibold">{medicine.genericName}</span>
            </p>

            <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-[11px] sm:text-xs text-slate-500 pt-1">
              <span>Kemasan: <strong className="text-slate-800">{medicine.unit}</strong></span>
              <span>•</span>
              <span>Dosis: <strong className="text-slate-800">{medicine.dosage}</strong></span>
              <span>•</span>
              <span>BPOM: <strong className="font-mono text-emerald-800">{medicine.bpomNumber}</strong></span>
            </div>
          </div>

          {/* Pricing or Prescription Notice */}
          <div className="space-y-3 sm:space-y-4">
            {medicine.requiresPrescription ? (
              <div className="rounded-2xl bg-purple-50 border-2 border-purple-200 p-4 sm:p-5 space-y-3">
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className="w-5 h-5 text-purple-700 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h4 className="font-bold text-purple-900 text-xs sm:text-base">
                      Obat ini Memerlukan Resep Dokter
                    </h4>
                    <p className="text-[11px] sm:text-xs text-purple-800/90 leading-relaxed">
                      Sesuai peraturan BPOM & Kemenkes RI, penyerahan obat keras harus disertai resep dokter atau pengkajian Apoteker.
                    </p>
                  </div>
                </div>

                <div className="pt-1">
                  <a
                    href={getWhatsAppUrl(
                      `Halo Apoteker Sehat Bersama, saya ingin konsultasi penebusan resep dokter untuk obat: ${medicine.name}. Saya lampirkan foto resep.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white px-5 py-3.5 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer min-h-[44px]"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Konsultasi Resep via WhatsApp</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-baseline gap-2">
                  {medicine.price ? (
                    <div>
                      <span className="text-[10px] sm:text-xs text-slate-400 block font-medium">Estimasi Harga Resmi</span>
                      <span className="text-2xl sm:text-3xl font-black text-emerald-700 tracking-tight">
                        Rp {medicine.price.toLocaleString('id-ID')}
                      </span>
                      <span className="text-xs text-slate-500 ml-1.5">/ {medicine.unit}</span>
                    </div>
                  ) : (
                    <div>
                      <span className="text-lg font-bold text-slate-800">
                        Harga: Hubungi Apoteker
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <a
                    href={getWhatsAppUrl(
                      `Halo Apotek Sehat Bersama, saya ingin menanyakan ketersediaan & memesan obat: ${medicine.name} (${medicine.unit}). Apakah bisa dikirim ke alamat saya?`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white px-5 py-3.5 rounded-xl font-bold text-xs sm:text-sm shadow-md shadow-emerald-600/20 transition-all cursor-pointer min-h-[44px]"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Pesan / Tanya via WhatsApp</span>
                  </a>

                  <button
                    onClick={() => setPublicPage('kontak')}
                    className="px-4 py-3 sm:py-3.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 font-bold text-xs transition-colors cursor-pointer min-h-[44px]"
                  >
                    Lokasi Apotek
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Short Description */}
          <div className="space-y-1.5 pt-1">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500">
              Deskripsi Ringkas
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {medicine.description}
            </p>
          </div>

          {/* Quick Notice Info Box */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <p className="text-[11px] sm:text-xs leading-relaxed">
              <strong>Catatan:</strong> Informasi umum farmasi. Selalu baca kemasan atau konsultasikan dengan apoteker kami sebelum penggunaan.
            </p>
          </div>
        </div>
      </div>

      {/* Detailed Accordion / Tabs: Informasi Medis */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-10 shadow-2xs space-y-5 sm:space-y-8">
        <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 tracking-tight pb-3 sm:pb-4 border-b border-slate-100">
          Informasi Medis Lengkap
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
          {/* Komposisi */}
          <div className="p-4 sm:p-6 rounded-2xl bg-slate-50/80 border border-slate-200 space-y-1.5">
            <div className="flex items-center gap-2 font-bold text-slate-900 text-xs sm:text-sm">
              <Pill className="w-4 h-4 text-emerald-600" />
              <span>Komposisi & Bahan Aktif</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {medicine.composition}
            </p>
          </div>

          {/* Indikasi */}
          <div className="p-4 sm:p-6 rounded-2xl bg-slate-50/80 border border-slate-200 space-y-1.5">
            <div className="flex items-center gap-2 font-bold text-slate-900 text-xs sm:text-sm">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Indikasi & Kegunaan</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {medicine.indication}
            </p>
          </div>

          {/* Aturan Pakai & Dosis */}
          <div className="p-4 sm:p-6 rounded-2xl bg-emerald-50/50 border border-emerald-200 space-y-1.5">
            <div className="flex items-center gap-2 font-bold text-emerald-900 text-xs sm:text-sm">
              <Clock className="w-4 h-4 text-emerald-700" />
              <span>Aturan Pakai & Dosis Anjuran</span>
            </div>
            <p className="text-xs sm:text-sm text-emerald-900/90 leading-relaxed">
              {medicine.dosageInstruction}
            </p>
          </div>

          {/* Peringatan & Efek Samping */}
          <div className="p-4 sm:p-6 rounded-2xl bg-amber-50/50 border border-amber-200 space-y-1.5">
            <div className="flex items-center gap-2 font-bold text-amber-900 text-xs sm:text-sm">
              <AlertTriangle className="w-4 h-4 text-amber-700" />
              <span>Peringatan & Efek Samping</span>
            </div>
            <p className="text-xs sm:text-sm text-amber-900/90 leading-relaxed">
              {medicine.sideEffects}
            </p>
          </div>
        </div>
      </div>

      {/* Produk Terkait Section (2 cols on mobile, 4 on desktop) */}
      {relatedMedicines.length > 0 && (
        <section className="space-y-4 sm:space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] sm:text-xs font-bold text-emerald-700 uppercase tracking-wider block">
                Rekomendasi Terkait
              </span>
              <h3 className="text-lg sm:text-2xl font-extrabold text-slate-900">
                Produk Sejenis
              </h3>
            </div>
            <button
              onClick={() => setPublicPage('katalog')}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-800 cursor-pointer min-h-[36px] flex items-center"
            >
              Semua Katalog →
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {relatedMedicines.map((item) => (
              <div
                key={item.id}
                onClick={() => navigateToMedicineDetail(item.id)}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-32 sm:h-40 bg-slate-50 p-2 sm:p-4 flex items-center justify-center overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="p-3 sm:p-4 space-y-1">
                    <span className="text-[10px] sm:text-[11px] font-semibold text-emerald-700 block truncate">
                      {item.category}
                    </span>
                    <h4 className="font-bold text-slate-900 text-xs sm:text-sm line-clamp-2 group-hover:text-emerald-700 transition-colors">
                      {item.name}
                    </h4>
                  </div>
                </div>

                <div className="p-3 sm:p-4 pt-0 border-t border-slate-100 mt-1">
                  <div className="my-1.5">
                    {item.requiresPrescription ? (
                      <span className="text-[10px] sm:text-[11px] font-semibold text-purple-700 block">
                        Resep Dokter
                      </span>
                    ) : item.price ? (
                      <span className="text-xs sm:text-sm font-extrabold text-emerald-700 block">
                        Rp {item.price.toLocaleString('id-ID')}
                      </span>
                    ) : (
                      <span className="text-[11px] text-slate-500 block">Tanya Apoteker</span>
                    )}
                  </div>
                  <button className="w-full py-1.5 rounded-lg bg-emerald-50 text-emerald-800 text-[11px] sm:text-xs font-bold group-hover:bg-emerald-600 group-hover:text-white transition-colors min-h-[34px]">
                    Detail
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Back button bottom */}
      <div className="pt-2 text-center">
        <button
          onClick={() => setPublicPage('katalog')}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors cursor-pointer min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Katalog Produk</span>
        </button>
      </div>
    </div>
  );
};
