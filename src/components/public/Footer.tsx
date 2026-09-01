import React from 'react';
import { usePharmacy, PublicPage } from '../../context/PharmacyContext';
import {
  Pill,
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Mail,
  ShieldCheck,
  Award,
  CheckCircle2,
  ExternalLink,
  Heart
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { pharmacyInfo, setPublicPage, getWhatsAppUrl, setIsPublicMode } = usePharmacy();

  const handleNav = (page: PublicPage) => {
    setPublicPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Trust Badges Strip */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pb-12 mb-12 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">100% Obat Asli</h4>
              <p className="text-xs text-slate-400">PBF Resmi & Bersertifikasi BPOM</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">Apoteker Berizin</h4>
              <p className="text-xs text-slate-400">Konsultasi Ramah & Tepat Dosis</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">Buka Setiap Hari</h4>
              <p className="text-xs text-slate-400">08:00 - 22:00 WIB (Senin - Minggu)</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">Antar Obat Cepat</h4>
              <p className="text-xs text-slate-400">Siap Kirim ke Lingkungan Sekitar</p>
            </div>
          </div>
        </div>

        {/* Main Footer Links & Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Col 1 & 2: Pharmacy Identity & License */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white">
                <Pill className="w-5 h-5 -rotate-45" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                {pharmacyInfo.name}
              </span>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed pr-4">
              Pelayanan kefarmasian terpercaya di lingkungan Anda. Menyediakan obat-obatan resmi terdaftar BPOM, suplemen kesehatan keluarga, peracikan resep dokter, dan konsultasi kesehatan langsung bersama apoteker berlisensi.
            </p>

            <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/80 space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-slate-300">
                <span className="text-slate-400">Surat Izin Apotek (SIA):</span>
                <span className="font-mono font-semibold text-emerald-400">{pharmacyInfo.siaNumber}</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span className="text-slate-400">SIPA Apoteker Penanggung Jawab:</span>
                <span className="font-mono font-semibold text-teal-400">{pharmacyInfo.sipaNumber}</span>
              </div>
              <div className="flex items-center justify-between text-slate-300 pt-1 border-t border-slate-700">
                <span className="text-slate-400">Standar Pelayanan:</span>
                <span className="text-slate-200">Good Pharmacy Practice (GPP) RI</span>
              </div>
            </div>
          </div>

          {/* Col 3: Navigasi Cepat */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">
              Menu Utama
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => handleNav('beranda')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Beranda
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('katalog')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Katalog Obat & Vitamin
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('layanan')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Layanan & Cek Kesehatan
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('artikel')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Artikel & Tips Edukasi
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('tentang')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Tentang Apoteker Kami
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('kontak')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Lokasi & Kontak
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Jam Operasional */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">
              Jam Operasional
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              {(pharmacyInfo?.operatingHours || []).map((h, i) => (
                <li key={i} className="flex justify-between items-center py-1 border-b border-slate-800/60 last:border-0">
                  <span className="text-slate-300">{h.day}</span>
                  <span className="font-semibold text-emerald-400">
                    {h.isClosed ? 'Tutup' : `${h.open} - ${h.close} WIB`}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[11px] text-slate-500 italic">
              *Layanan pesan antar aktif pukul 09:00 - 20:00 WIB
            </p>
          </div>

          {/* Col 5: Kontak Langsung */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">
              Hubungi Kami
            </h4>
            
            <div className="space-y-3 text-xs">
              <a
                href={pharmacyInfo.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 hover:text-emerald-400 transition-colors group"
              >
                <MapPin className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed group-hover:underline">
                  {pharmacyInfo.address}, {pharmacyInfo.districtCity}
                </span>
              </a>

              <a
                href={`tel:${pharmacyInfo.phone}`}
                className="flex items-center gap-2.5 hover:text-emerald-400 transition-colors"
              >
                <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>{pharmacyInfo.phone}</span>
              </a>

              <a
                href={getWhatsAppUrl('Halo Apotek Sehat Bersama, saya ingin bertanya.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-emerald-400 font-semibold hover:text-emerald-300 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>+62 {pharmacyInfo.whatsappNumber.slice(2)} (WhatsApp)</span>
              </a>

              <div className="flex items-center gap-2.5 text-slate-400">
                <Mail className="w-4 h-4 text-slate-500 shrink-0" />
                <span>{pharmacyInfo.email}</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={getWhatsAppUrl('Halo Apoteker, saya ingin konsultasi resep dokter')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 px-3 rounded-lg text-xs font-bold transition-all shadow-xs cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Kirim Resep via WA</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright & staff shortcut */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {pharmacyInfo.name}. Seluruh Hak Cipta Dilindungi.</p>
          <div className="flex items-center gap-6">
            <button
              onClick={() => setIsPublicMode(false)}
              className="text-slate-400 hover:text-emerald-400 underline underline-offset-2 transition-colors cursor-pointer"
            >
              Login Manajemen Apotek (Admin)
            </button>
            <span className="hidden sm:inline">•</span>
            <span>Made with Care for Community Health</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
