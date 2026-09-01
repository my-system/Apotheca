import React, { useState } from 'react';
import { usePharmacy } from '../../context/PharmacyContext';
import {
  MapPin,
  Phone,
  MessageCircle,
  Clock,
  Mail,
  Send,
  ExternalLink,
  Instagram,
  Facebook,
  Share2,
  Navigation,
  CheckCircle2
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { pharmacyInfo, getWhatsAppUrl, showToast } = usePharmacy();

  const [inquiryType, setInquiryType] = useState('Tanya Stok & Harga Obat');
  const [patientName, setPatientName] = useState('');
  const [medicineQuery, setMedicineQuery] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !medicineQuery.trim()) {
      showToast('Mohon isi nama dan pesan Anda terlebih dahulu.');
      return;
    }

    let msg = `*Halo Apotek Sehat Bersama*\n\n`;
    msg += `*Nama:* ${patientName}\n`;
    msg += `*Keperluan:* ${inquiryType}\n`;
    msg += `*Pesan/Detail Obat:* ${medicineQuery}\n`;
    if (deliveryAddress.trim()) {
      msg += `*Alamat Pengantaran:* ${deliveryAddress}\n`;
    }

    const url = getWhatsAppUrl(msg);
    window.open(url, '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6 sm:space-y-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-800 to-teal-900 rounded-2xl sm:rounded-3xl p-5 sm:p-12 text-white shadow-lg space-y-2 sm:space-y-4">
        <div className="max-w-2xl space-y-1 sm:space-y-2">
          <span className="text-emerald-300 text-[10px] sm:text-xs font-bold uppercase tracking-wider block">
            Layanan Pelanggan & Konsultasi
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Kontak & Lokasi Apotek
          </h1>
          <p className="text-emerald-100 text-xs sm:text-base leading-relaxed">
            Kami siap melayani kebutuhan obat, konsultasi kefarmasian, dan layanan antar ke rumah Anda. Silakan hubungi kami atau kunjungi apotek kami langsung.
          </p>
        </div>
      </div>

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        {/* Left Column: Contact Cards & Operating Hours Table */}
        <div className="lg:col-span-6 space-y-4 sm:space-y-6">
          {/* Direct Interactive Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {/* WhatsApp */}
            <a
              href={getWhatsAppUrl('Halo Apotek Sehat Bersama, saya ingin bertanya.')}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 sm:p-5 rounded-2xl bg-white border border-emerald-200 hover:border-emerald-500 shadow-2xs hover:shadow-md transition-all group flex flex-col justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 sm:p-3 rounded-xl bg-emerald-100 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] sm:text-[11px] font-bold text-emerald-700 uppercase block">WhatsApp Utama</span>
                  <h4 className="font-bold text-slate-900 text-xs sm:text-sm">Chat Apoteker</h4>
                </div>
              </div>
              <p className="text-xs text-slate-600 mt-2.5 sm:mt-3 font-semibold">
                +62 {pharmacyInfo.whatsappNumber.slice(2)}
              </p>
              <span className="text-[11px] text-emerald-700 font-bold mt-1 flex items-center gap-1">
                Kirim Chat Sekarang →
              </span>
            </a>

            {/* Phone */}
            <a
              href={`tel:${pharmacyInfo.phone}`}
              className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 hover:border-emerald-500 shadow-2xs hover:shadow-md transition-all group flex flex-col justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 sm:p-3 rounded-xl bg-slate-100 text-slate-700 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase block">Telepon Apotek</span>
                  <h4 className="font-bold text-slate-900 text-xs sm:text-sm">Hubungi Langsung</h4>
                </div>
              </div>
              <p className="text-xs text-slate-600 mt-2.5 sm:mt-3 font-semibold">
                {pharmacyInfo.phone}
              </p>
              <span className="text-[11px] text-emerald-700 font-bold mt-1 flex items-center gap-1">
                Panggil Telepon →
              </span>
            </a>
          </div>

          {/* Address Card */}
          <div className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-white border border-slate-200 shadow-2xs space-y-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 sm:p-3 rounded-xl bg-emerald-100 text-emerald-700">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm sm:text-base">Alamat Lengkap</h4>
                <p className="text-[11px] sm:text-xs text-slate-500">Apotek Sehat Bersama</p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {pharmacyInfo.address}, {pharmacyInfo.districtCity} ({pharmacyInfo.postalCode})
            </p>

            <div className="pt-1 flex items-center gap-3">
              <a
                href={pharmacyInfo.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer min-h-[40px]"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Petunjuk Arah (Google Maps)</span>
              </a>
            </div>
          </div>

          {/* Operating Hours Table */}
          <div className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-white border border-slate-200 shadow-2xs space-y-3 sm:space-y-4">
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
              <div className="flex items-center gap-2 font-bold text-slate-900 text-sm sm:text-base">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" />
                <span>Jadwal Buka & Tutup</span>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                <span>Buka Hari Ini</span>
              </span>
            </div>

            <div className="space-y-1.5 text-xs">
              {(pharmacyInfo?.operatingHours || []).map((hour, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between py-1.5 border-b border-slate-100 last:border-0"
                >
                  <span className="font-medium text-slate-700">{hour.day}</span>
                  <span className="font-bold text-slate-900">
                    {hour.isClosed ? (
                      <span className="text-rose-600 font-bold">Tutup</span>
                    ) : (
                      `${hour.open} - ${hour.close} WIB`
                    )}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-[10px] sm:text-[11px] text-slate-400 italic pt-1">
              *Layanan peracikan resep dokter siap sedia sepanjang jam buka apotek.
            </p>
          </div>
        </div>

        {/* Right Column: Fast WhatsApp Builder & Map */}
        <div className="lg:col-span-6 space-y-4 sm:space-y-6">
          {/* WhatsApp Direct Form Builder */}
          <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-8 shadow-2xs space-y-4 sm:space-y-6">
            <div>
              <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-bold text-emerald-700 uppercase tracking-wider">
                <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>Formulir Pesan Cepat</span>
              </div>
              <h3 className="text-base sm:text-xl font-extrabold text-slate-900 mt-1">
                Kirim Pesan ke WhatsApp Apoteker
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Tulis kebutuhan Anda, sistem akan memformat pesan rapi untuk langsung dikirim ke WhatsApp apotek.
              </p>
            </div>

            <form onSubmit={handleSendMessage} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Keperluan Anda
                </label>
                <select
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500 min-h-[42px]"
                >
                  <option>Tanya Stok & Harga Obat</option>
                  <option>Konsultasi Resep Dokter</option>
                  <option>Pesan Antar Obat ke Rumah</option>
                  <option>Jadwal Cek Kesehatan (Gula/Tensi)</option>
                  <option>Lainnya</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nama Anda
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Ibu Rina / Pak Hendra"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500 min-h-[42px]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nama Obat / Pertanyaan Anda
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Contoh: Apakah tersedia Paracetamol 500mg dan Vitamin C 1000mg?"
                  value={medicineQuery}
                  onChange={(e) => setMedicineQuery(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Alamat Pengantaran (Opsional)
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Jl. Sukamaju No. 45 RT 02"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500 min-h-[42px]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-5 rounded-xl sm:rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 transition-all cursor-pointer min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 fill-white" />
                <span>Kirimkan ke WhatsApp Apotek</span>
              </button>
            </form>
          </div>

          {/* Interactive Map Container */}
          <div className="rounded-2xl sm:rounded-3xl border border-slate-200 overflow-hidden bg-white shadow-2xs p-4 sm:p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-slate-900 text-xs sm:text-sm">Peta Lokasi Apotek</h4>
              <a
                href={pharmacyInfo.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] sm:text-xs text-emerald-700 font-bold hover:underline flex items-center gap-1"
              >
                <span>Buka Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="relative h-44 sm:h-56 rounded-2xl bg-emerald-50 border border-emerald-100 flex flex-col items-center justify-center p-4 sm:p-6 text-center space-y-1.5 sm:space-y-2">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-lg animate-bounce">
                <MapPin className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <h5 className="font-bold text-slate-900 text-xs sm:text-sm">{pharmacyInfo.name}</h5>
              <p className="text-[11px] sm:text-xs text-slate-600 max-w-sm">
                {pharmacyInfo.address}, {pharmacyInfo.districtCity}
              </p>
              <a
                href={pharmacyInfo.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 px-3.5 py-2 rounded-xl bg-white border border-emerald-300 text-emerald-800 text-xs font-bold shadow-2xs hover:bg-emerald-50 transition-colors inline-flex items-center gap-1.5 min-h-[38px]"
              >
                <Navigation className="w-3.5 h-3.5 text-emerald-600" />
                <span>Buka Navigasi Rute</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Social Media Row */}
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6 shadow-2xs">
        <div>
          <h4 className="font-bold text-slate-900 text-sm sm:text-base">Media Sosial Apotek</h4>
          <p className="text-xs text-slate-500 mt-0.5">Dapatkan tips kesehatan harian dan info promo obat terbaru.</p>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 text-slate-700 text-xs font-semibold transition-colors min-h-[40px]"
          >
            <Instagram className="w-4 h-4 text-pink-600" />
            <span>{pharmacyInfo.socialMedia.instagram}</span>
          </a>

          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 text-slate-700 text-xs font-semibold transition-colors min-h-[40px]"
          >
            <Facebook className="w-4 h-4 text-blue-600" />
            <span>{pharmacyInfo.socialMedia.facebook}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
