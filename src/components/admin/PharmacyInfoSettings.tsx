import React, { useState } from 'react';
import { usePharmacy } from '../../context/PharmacyContext';
import { OperatingHour } from '../../types/pharmacy';
import {
  Store,
  Clock,
  MapPin,
  Phone,
  MessageCircle,
  FileBadge,
  Instagram,
  Facebook,
  Save,
  CheckCircle,
  Sparkles
} from 'lucide-react';

export const PharmacyInfoSettings: React.FC = () => {
  const { pharmacyInfo, updatePharmacyInfo, showToast } = usePharmacy();

  const [formData, setFormData] = useState({
    name: pharmacyInfo.name || 'Apotek Sehat Bersama',
    tagline: pharmacyInfo.tagline || '',
    address: pharmacyInfo.address || '',
    districtCity: pharmacyInfo.districtCity || '',
    postalCode: pharmacyInfo.postalCode || '',
    phone: pharmacyInfo.phone || '',
    whatsappNumber: pharmacyInfo.whatsappNumber || '',
    siaNumber: pharmacyInfo.siaNumber || '',
    sipaNumber: pharmacyInfo.sipaNumber || '',
    googleMapsUrl: pharmacyInfo.googleMapsUrl || '',
    aboutText: pharmacyInfo.aboutText || '',
    socialInstagram: pharmacyInfo.socialMedia?.instagram || '',
    socialFacebook: pharmacyInfo.socialMedia?.facebook || '',
    operatingHours: Array.isArray(pharmacyInfo.operatingHours) ? [...pharmacyInfo.operatingHours] : []
  });

  const handleHourChange = (index: number, field: keyof OperatingHour, value: any) => {
    const updated = [...formData.operatingHours];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, operatingHours: updated });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updatePharmacyInfo({
      name: formData.name,
      tagline: formData.tagline,
      address: formData.address,
      districtCity: formData.districtCity,
      postalCode: formData.postalCode,
      phone: formData.phone,
      whatsappNumber: formData.whatsappNumber,
      siaNumber: formData.siaNumber,
      sipaNumber: formData.sipaNumber,
      googleMapsUrl: formData.googleMapsUrl,
      aboutText: formData.aboutText,
      socialMedia: {
        instagram: formData.socialInstagram,
        facebook: formData.socialFacebook
      },
      operatingHours: formData.operatingHours
    });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-extrabold text-slate-900 text-lg">
            Pengaturan Informasi & Profil Apotek
          </h2>
          <p className="text-xs text-slate-500">
            Perubahan data di halaman ini akan langsung disinkronkan ke seluruh halaman website publik
          </p>
        </div>

        <button
          onClick={handleSubmit}
          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-xs transition-all cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>Simpan Semua Perubahan</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Section 1: Identitas & Legalitas Apotek */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-2xs space-y-6">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100 font-bold text-slate-900 text-base">
            <Store className="w-5 h-5 text-emerald-600" />
            <span>Identitas & Izin Apotek (SIA / SIPA)</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Nama Resmi Apotek *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-semibold"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Tagline Apotek</label>
              <input
                type="text"
                value={formData.tagline}
                onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Nomor Izin Apotek (SIA)</label>
              <input
                type="text"
                value={formData.siaNumber}
                onChange={(e) => setFormData({ ...formData, siaNumber: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Nomor SIPA Apoteker Penanggung Jawab</label>
              <input
                type="text"
                value={formData.sipaNumber}
                onChange={(e) => setFormData({ ...formData, sipaNumber: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Kontak & Alamat */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-2xs space-y-6">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100 font-bold text-slate-900 text-base">
            <Phone className="w-5 h-5 text-emerald-600" />
            <span>Kontak & Lokasi Apotek</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Nomor WhatsApp Apotek (Format Internasional)
              </label>
              <input
                type="text"
                placeholder="6281234567890"
                value={formData.whatsappNumber}
                onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <span className="text-[11px] text-slate-400 mt-1 block">
                Diawali dengan 62 (contoh: 6281298765432)
              </span>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Nomor Telepon Fix Line</label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-bold text-slate-700 mb-1">Alamat Lengkap</label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Kecamatan & Kota</label>
              <input
                type="text"
                value={formData.districtCity}
                onChange={(e) => setFormData({ ...formData, districtCity: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Kode Pos</label>
              <input
                type="text"
                value={formData.postalCode}
                onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-bold text-slate-700 mb-1">Tautan Google Maps</label>
              <input
                type="url"
                value={formData.googleMapsUrl}
                onChange={(e) => setFormData({ ...formData, googleMapsUrl: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Jam Operasional Table (7 Hari) */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-2xs space-y-6">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100 font-bold text-slate-900 text-base">
            <Clock className="w-5 h-5 text-emerald-600" />
            <span>Jadwal Buka & Tutup Harian (Senin - Minggu)</span>
          </div>

          <div className="divide-y divide-slate-100 text-xs">
            {(formData.operatingHours || []).map((hour, idx) => (
              <div
                key={idx}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <span className="font-bold text-slate-900 w-32">{hour.day}</span>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-500">Buka:</span>
                    <input
                      type="text"
                      disabled={hour.isClosed}
                      value={hour.open}
                      onChange={(e) => handleHourChange(idx, 'open', e.target.value)}
                      className="w-20 px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 disabled:bg-slate-100 text-center font-mono"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-slate-500">Tutup:</span>
                    <input
                      type="text"
                      disabled={hour.isClosed}
                      value={hour.close}
                      onChange={(e) => handleHourChange(idx, 'close', e.target.value)}
                      className="w-20 px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 disabled:bg-slate-100 text-center font-mono"
                    />
                  </div>
                </div>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hour.isClosed}
                    onChange={(e) => handleHourChange(idx, 'isClosed', e.target.checked)}
                    className="rounded text-rose-600 focus:ring-rose-500"
                  />
                  <span className={hour.isClosed ? 'font-bold text-rose-600' : 'text-slate-600'}>
                    Tutup Seharian
                  </span>
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Section 4: Cerita & Media Sosial */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-2xs space-y-6">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100 font-bold text-slate-900 text-base">
            <Instagram className="w-5 h-5 text-emerald-600" />
            <span>Cerita Apotek & Media Sosial</span>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Profil & Sejarah Singkat Apotek
              </label>
              <textarea
                rows={4}
                value={formData.aboutText}
                onChange={(e) => setFormData({ ...formData, aboutText: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 leading-relaxed"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Akun Instagram</label>
                <input
                  type="text"
                  placeholder="@apoteksehatbersama"
                  value={formData.socialInstagram}
                  onChange={(e) => setFormData({ ...formData, socialInstagram: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Akun Facebook</label>
                <input
                  type="text"
                  placeholder="Apotek Sehat Bersama Official"
                  value={formData.socialFacebook}
                  onChange={(e) => setFormData({ ...formData, socialFacebook: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Submit Bottom Bar */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 cursor-pointer transition-all"
          >
            <Save className="w-4 h-4" />
            <span>Simpan Semua Pengaturan Apotek</span>
          </button>
        </div>
      </form>
    </div>
  );
};
