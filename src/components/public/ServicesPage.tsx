import React from 'react';
import { usePharmacy } from '../../context/PharmacyContext';
import {
  UserCheck,
  Activity,
  Truck,
  FlaskConical,
  ShieldCheck,
  BriefcaseMedical,
  MessageCircle,
  Clock,
  CheckCircle2,
  ArrowRight,
  Phone,
  Sparkles
} from 'lucide-react';

export const ServicesPage: React.FC = () => {
  const { services, getWhatsAppUrl, setPublicPage } = usePharmacy();

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'UserCheck':
        return <UserCheck className="w-8 h-8 text-emerald-600" />;
      case 'Activity':
        return <Activity className="w-8 h-8 text-emerald-600" />;
      case 'Truck':
        return <Truck className="w-8 h-8 text-emerald-600" />;
      case 'FlaskConical':
        return <FlaskConical className="w-8 h-8 text-emerald-600" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-8 h-8 text-emerald-600" />;
      case 'BriefcaseMedical':
        return <BriefcaseMedical className="w-8 h-8 text-emerald-600" />;
      default:
        return <Activity className="w-8 h-8 text-emerald-600" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6 sm:space-y-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-800 to-teal-900 rounded-2xl sm:rounded-3xl p-5 sm:p-12 text-white shadow-lg space-y-2 sm:space-y-4">
        <div className="max-w-2xl space-y-1 sm:space-y-2">
          <span className="text-emerald-300 text-[10px] sm:text-xs font-bold uppercase tracking-wider block">
            Pelayanan Kefarmasian & Kesehatan
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Layanan Kami untuk Anda & Keluarga
          </h1>
          <p className="text-emerald-100 text-xs sm:text-base leading-relaxed">
            Kami hadir dengan komitmen memberikan pelayanan medis yang prima, ramah, dan transparan. Mulai dari konsultasi obat gratis, peracikan steril, hingga pemantauan kesehatan berkala.
          </p>
        </div>
      </div>

      {/* Services Grid (3 Columns on desktop, 1 on mobile) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
        {services.filter((s) => s.isActive).map((service) => (
          <div
            key={service.id}
            className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-5 sm:p-8 shadow-2xs hover:shadow-lg hover:border-emerald-300 transition-all flex flex-col justify-between group"
          >
            <div className="space-y-3 sm:space-y-4">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center group-hover:scale-105 group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-2xs">
                {getServiceIcon(service.iconName)}
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] sm:text-xs font-bold text-emerald-700 bg-emerald-50 px-2 sm:px-2.5 py-0.5 rounded-md">
                    {service.feeEstimate || (service.isFree ? 'Gratis' : 'Berbayar')}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1.5 sm:mt-2 group-hover:text-emerald-700 transition-colors">
                  {service.name}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {service.fullDescription || service.shortDescription}
              </p>
            </div>

            <div className="pt-4 sm:pt-6 mt-4 sm:mt-6 border-t border-slate-100 flex items-center justify-between">
              <a
                href={getWhatsAppUrl(`Halo Apotek Sehat Bersama, saya ingin mengetahui info lebih lanjut mengenai layanan: ${service.name}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-emerald-50 hover:bg-emerald-600 hover:text-white text-emerald-800 py-2.5 sm:py-3 rounded-xl font-bold text-xs transition-all cursor-pointer shadow-2xs min-h-[42px]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Hubungi untuk Info Lebih Lanjut</span>
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Process & Flow Section */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-5 sm:p-12 shadow-2xs space-y-5 sm:space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-[10px] sm:text-xs font-bold text-emerald-700 uppercase tracking-wider block">
            Alur Pelayanan
          </span>
          <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 mt-1">
            Cara Mudah Menggunakan Layanan Apotek
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
          <div className="p-3.5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5 sm:space-y-2 text-center">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-emerald-600 text-white font-extrabold flex items-center justify-center mx-auto text-xs sm:text-sm">
              1
            </div>
            <h4 className="font-bold text-slate-900 text-xs sm:text-sm">Datang / Chat WA</h4>
            <p className="text-[11px] sm:text-xs text-slate-500 leading-snug">
              Kunjungi apotek atau kirim foto resep / keluhan ke WhatsApp.
            </p>
          </div>

          <div className="p-3.5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5 sm:space-y-2 text-center">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-emerald-600 text-white font-extrabold flex items-center justify-center mx-auto text-xs sm:text-sm">
              2
            </div>
            <h4 className="font-bold text-slate-900 text-xs sm:text-sm">Skrining Resep</h4>
            <p className="text-[11px] sm:text-xs text-slate-500 leading-snug">
              Apoteker meninjau dosis, interaksi obat, dan kesesuaian kondisi.
            </p>
          </div>

          <div className="p-3.5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5 sm:space-y-2 text-center">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-emerald-600 text-white font-extrabold flex items-center justify-center mx-auto text-xs sm:text-sm">
              3
            </div>
            <h4 className="font-bold text-slate-900 text-xs sm:text-sm">Siap & Racik</h4>
            <p className="text-[11px] sm:text-xs text-slate-500 leading-snug">
              Obat disiapkan higienis dan diberi etiket aturan minum jelas.
            </p>
          </div>

          <div className="p-3.5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5 sm:space-y-2 text-center">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-emerald-600 text-white font-extrabold flex items-center justify-center mx-auto text-xs sm:text-sm">
              4
            </div>
            <h4 className="font-bold text-slate-900 text-xs sm:text-sm">Edukasi Obat</h4>
            <p className="text-[11px] sm:text-xs text-slate-500 leading-snug">
              Ambil di tempat / diantar disertai edukasi cara minum lengkap.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom CTA Banner */}
      <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-br from-emerald-600 to-teal-700 p-5 sm:p-12 text-white shadow-xl flex flex-col md:flex-row items-start sm:items-center justify-between gap-5 sm:gap-8">
        <div className="space-y-2 sm:space-y-3 max-w-xl">
          <span className="inline-block bg-white/20 text-white text-[10px] sm:text-xs font-bold px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full uppercase tracking-wider">
            Konsultasi Gratis
          </span>
          <h2 className="text-xl sm:text-3xl font-extrabold leading-tight">
            Punya Pertanyaan Seputar Obat & Kesehatan?
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
            Apoteker kami siap menjawab pertanyaan seputar indikasi, efek samping, dan jadwal minum obat. Bebas biaya konsultasi.
          </p>
        </div>

        <a
          href={getWhatsAppUrl('Halo Apoteker Sehat Bersama, saya ingin konsultasi seputar penggunaan obat.')}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto bg-white text-emerald-800 hover:bg-emerald-50 px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl sm:rounded-2xl font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-all shrink-0 cursor-pointer min-h-[44px]"
        >
          <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 fill-emerald-800 text-white" />
          <span>Chat Konsultasi di WhatsApp</span>
        </a>
      </div>
    </div>
  );
};
