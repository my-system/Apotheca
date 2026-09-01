import React from 'react';
import { usePharmacy } from '../../context/PharmacyContext';
import {
  Heart,
  ShieldCheck,
  Award,
  Users,
  Building,
  CheckCircle,
  FileBadge,
  Sparkles,
  PhoneCall,
  MessageCircle
} from 'lucide-react';

export const AboutUsPage: React.FC = () => {
  const { pharmacyInfo, getWhatsAppUrl, setPublicPage } = usePharmacy();

  const values = [
    {
      icon: <Heart className="w-6 h-6 text-emerald-600" />,
      title: 'Pelayanan Ramah & Empatik',
      desc: 'Kami mendengarkan setiap keluhan kesehatan dengan penuh perhatian dan memberikan solusi kefarmasian yang paling tepat bagi Anda.'
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
      title: 'Obat 100% Asli & Terjamin',
      desc: 'Seluruh obat, vitamin, dan alat kesehatan disuplai langsung oleh Pedagang Besar Farmasi (PBF) resmi dengan izin BPOM dan Kemenkes RI.'
    },
    {
      icon: <Award className="w-6 h-6 text-emerald-600" />,
      title: 'Harga Wajar & Transparan',
      desc: 'Kami berkomitmen menjaga harga obat tetap terjangkau dan transparan demi akses kesehatan yang merata bagi seluruh lapisan masyarakat.'
    },
    {
      icon: <Users className="w-6 h-6 text-emerald-600" />,
      title: 'Konsultasi Apoteker Bebas Biaya',
      desc: 'Setiap warga berhak mendapatkan edukasi aturan pakai, efek samping, dan cara penyimpanan obat tanpa dipungut biaya konsultasi.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 sm:space-y-16">
      {/* 1. Header & Pharmacy Story */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-5 sm:p-12 shadow-2xs grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-center">
        <div className="lg:col-span-7 space-y-4 sm:space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
            <Building className="w-3.5 h-3.5" />
            <span>Sejak Tahun {pharmacyInfo.establishedYear}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Melayani Kesehatan Keluarga dengan Integritas dan Kepedulian
          </h1>

          <p className="text-xs sm:text-base text-slate-600 leading-relaxed">
            {pharmacyInfo.aboutText}
          </p>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Didirikan oleh para tenaga kefarmasian profesional, Apotek Sehat Bersama terus berinovasi memadukan kemudahan konsultasi digital WhatsApp dengan kenyamanan pelayanan tatap muka di apotek fisik.
          </p>

          {/* Quick Stat Counter */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-3 sm:pt-4 border-t border-slate-100">
            <div>
              <span className="text-xl sm:text-3xl font-black text-emerald-700 block">12+</span>
              <span className="text-[10px] sm:text-xs text-slate-500 font-medium">Tahun Melayani</span>
            </div>
            <div>
              <span className="text-xl sm:text-3xl font-black text-teal-700 block">10.000+</span>
              <span className="text-[10px] sm:text-xs text-slate-500 font-medium">Resep Dilayani</span>
            </div>
            <div>
              <span className="text-xl sm:text-3xl font-black text-emerald-700 block">100%</span>
              <span className="text-[10px] sm:text-xs text-slate-500 font-medium">Original BPOM</span>
            </div>
          </div>
        </div>

        {/* Storefront / Team Image */}
        <div className="lg:col-span-5 relative">
          <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-md sm:shadow-xl border-2 sm:border-4 border-emerald-50">
            <img
              src="https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=800&q=80"
              alt="Gedung dan Pelayanan Apotek Sehat Bersama"
              className="w-full h-56 sm:h-96 object-cover"
            />
          </div>
          <div className="absolute -bottom-3 -right-3 bg-emerald-700 text-white p-3 sm:p-4 rounded-xl sm:rounded-2xl shadow-lg text-[11px] sm:text-xs font-semibold max-w-xs hidden sm:block">
            "Prioritas kami adalah keselamatan dan kesembuhan pasien."
          </div>
        </div>
      </div>

      {/* 2. Trust Badges & Legal Licensing Strip */}
      <div className="bg-gradient-to-r from-emerald-900 to-teal-950 rounded-2xl sm:rounded-3xl p-5 sm:p-10 text-white shadow-lg space-y-4 sm:space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-[10px] sm:text-xs font-bold text-emerald-300 uppercase tracking-wider block">
            Legalitas & Jaminan Standar
          </span>
          <h2 className="text-lg sm:text-2xl font-extrabold text-white mt-1">
            Izin Operasional & Sertifikasi Resmi
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-6">
          <div className="p-4 sm:p-5 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15 space-y-1.5">
            <FileBadge className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400" />
            <h4 className="font-bold text-white text-xs sm:text-sm">Surat Izin Apotek (SIA)</h4>
            <p className="font-mono text-xs text-emerald-300 font-semibold">{pharmacyInfo.siaNumber}</p>
            <p className="text-[10px] sm:text-[11px] text-slate-300">Dikeluarkan oleh DPMPTSP & Dinas Kesehatan Kota</p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15 space-y-1.5">
            <FileBadge className="w-5 h-5 sm:w-6 sm:h-6 text-teal-400" />
            <h4 className="font-bold text-white text-xs sm:text-sm">SIPA Penanggung Jawab</h4>
            <p className="font-mono text-xs text-teal-300 font-semibold">{pharmacyInfo.sipaNumber}</p>
            <p className="text-[10px] sm:text-[11px] text-slate-300">Surat Izin Praktik Apoteker Berstandar IAI</p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15 space-y-1.5">
            <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400" />
            <h4 className="font-bold text-white text-xs sm:text-sm">Standar Kefarmasian (GPP)</h4>
            <p className="text-xs text-emerald-300 font-semibold">Good Pharmacy Practice RI</p>
            <p className="text-[10px] sm:text-[11px] text-slate-300">Penyimpanan suhu terkontrol & racikan steril</p>
          </div>
        </div>
      </div>

      {/* 3. Apoteker & Tim Kami Section */}
      <div className="space-y-6 sm:space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-[10px] sm:text-xs font-bold text-emerald-700 uppercase tracking-wider block">
            Tenaga Profesional
          </span>
          <h2 className="text-xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Apoteker & Tim Kefarmasian Kami
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 sm:mt-2">
            Dilayani oleh Apoteker dan Tenaga Teknis Kefarmasian (TTK) berlisensi resmi yang berdedikasi memberikan konseling obat yang tepat dan aman.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8 max-w-4xl mx-auto">
          {(pharmacyInfo?.pharmacists || []).map((ph) => (
            <div
              key={ph.id}
              className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-lg transition-all flex flex-col sm:flex-row group"
            >
              <div className="sm:w-2/5 h-48 sm:h-auto overflow-hidden bg-slate-100">
                <img
                  src={ph.photo}
                  alt={ph.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="sm:w-3/5 p-4 sm:p-6 space-y-2 sm:space-y-3 flex flex-col justify-between">
                <div className="space-y-1.5 sm:space-y-2">
                  <span className="text-[10px] sm:text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                    {ph.title}
                  </span>
                  <h3 className="font-bold text-slate-900 text-base sm:text-lg">
                    {ph.name}
                  </h3>
                  <p className="text-xs font-mono text-slate-500">
                    SIPA: {ph.sipa}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed pt-0.5">
                    {ph.bio}
                  </p>
                </div>

                <div className="pt-2 sm:pt-3 border-t border-slate-100">
                  <a
                    href={getWhatsAppUrl(`Halo Apoteker ${ph.name}, saya ingin berkonsultasi seputar aturan obat.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 py-1"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Konsultasi Langsung</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Nilai-Nilai Apotek (4 Value Cards) */}
      <div className="space-y-6 sm:space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-[10px] sm:text-xs font-bold text-emerald-700 uppercase tracking-wider block">
            Prinsip Pelayanan
          </span>
          <h2 className="text-xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Nilai Utama yang Kami Pegang Teguh
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {values.map((val, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-6 space-y-2.5 sm:space-y-3 shadow-2xs hover:border-emerald-300 transition-colors"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center">
                {val.icon}
              </div>
              <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                {val.title}
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {val.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
