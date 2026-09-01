import React, { useState } from 'react';
import { usePharmacy } from '../../context/PharmacyContext';
import { PharmacyService } from '../../types/pharmacy';
import { GenericDeleteModal, GenericBulkDeleteModal } from './SafetyModals';
import {
  Stethoscope,
  Plus,
  Edit2,
  Trash2,
  X,
  Activity,
  UserCheck,
  Truck,
  FlaskConical,
  ShieldCheck,
  BriefcaseMedical,
  CheckCircle2,
  Search,
  Check,
  Eye,
  EyeOff,
  Sparkles,
  HeartHandshake,
  Syringe,
  BadgePercent,
  Layers,
  ArrowUpDown
} from 'lucide-react';

export const ServiceManagement: React.FC = () => {
  const {
    services,
    addService,
    updateService,
    deleteService,
    toggleServiceStatus,
    bulkToggleServiceStatus,
    bulkDeleteServices,
    showToast
  } = usePharmacy();

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [feeFilter, setFeeFilter] = useState<'all' | 'free' | 'paid'>('all');

  // Multi-Selection
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Modals
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);

  // Safety Modals
  const [serviceToDelete, setServiceToDelete] = useState<PharmacyService | null>(null);
  const [isBulkDeleteModalOpen, setIsBulkDeleteModalOpen] = useState(false);

  // Form Data
  const [formData, setFormData] = useState<{
    name: string;
    shortDescription: string;
    fullDescription: string;
    iconName: string;
    isFree: boolean;
    feeEstimate: string;
    displayOrder: number;
    isActive: boolean;
  }>({
    name: '',
    shortDescription: '',
    fullDescription: '',
    iconName: 'Activity',
    isFree: true,
    feeEstimate: 'Gratis',
    displayOrder: 1,
    isActive: true
  });

  // Available Icon Options
  const iconOptions = [
    { name: 'UserCheck', label: 'Konsultasi Apoteker', icon: UserCheck },
    { name: 'Activity', label: 'Cek Kesehatan (Gula/Tensi/Asam)', icon: Activity },
    { name: 'Truck', label: 'Antar Obat ke Rumah', icon: Truck },
    { name: 'FlaskConical', label: 'Racikan Obat & Puyer', icon: FlaskConical },
    { name: 'ShieldCheck', label: 'Klaim BPJS & Asuransi', icon: ShieldCheck },
    { name: 'BriefcaseMedical', label: 'P3K & Kotak Medis', icon: BriefcaseMedical },
    { name: 'HeartHandshake', label: 'Home Pharmacy Care', icon: HeartHandshake },
    { name: 'Syringe', label: 'Vaksinasi / Injeksi', icon: Syringe },
    { name: 'Stethoscope', label: 'Pemeriksaan Umum', icon: Stethoscope }
  ];

  // Fee Presets
  const feePresets = [
    'Gratis',
    'Mulai Rp 10.000',
    'Mulai Rp 15.000',
    'Mulai Rp 25.000',
    'Sesuai Resep Dokter',
    'Biaya Terjangkau',
    'Berdasarkan Jarak Kirim'
  ];

  // Helper to render icon by name
  const renderServiceIcon = (iconName: string, className = 'w-4 h-4') => {
    switch (iconName) {
      case 'UserCheck': return <UserCheck className={className} />;
      case 'Activity': return <Activity className={className} />;
      case 'Truck': return <Truck className={className} />;
      case 'FlaskConical': return <FlaskConical className={className} />;
      case 'ShieldCheck': return <ShieldCheck className={className} />;
      case 'BriefcaseMedical': return <BriefcaseMedical className={className} />;
      case 'HeartHandshake': return <HeartHandshake className={className} />;
      case 'Syringe': return <Syringe className={className} />;
      default: return <Stethoscope className={className} />;
    }
  };

  // Metrics
  const totalServices = services.length;
  const freeServices = services.filter((s) => s.isFree).length;
  const paidServices = totalServices - freeServices;
  const activeServices = services.filter((s) => s.isActive).length;

  // Filtered Services
  const filteredServices = services.filter((svc) => {
    if (feeFilter === 'free' && !svc.isFree) return false;
    if (feeFilter === 'paid' && svc.isFree) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        svc.name.toLowerCase().includes(q) ||
        svc.shortDescription.toLowerCase().includes(q) ||
        (svc.feeEstimate && svc.feeEstimate.toLowerCase().includes(q))
      );
    }
    return true;
  });

  // Select all / toggle
  const handleSelectAll = () => {
    if (selectedIds.length === filteredServices.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredServices.map((s) => s.id));
    }
  };

  const handleToggleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds((prev) => prev.filter((i) => i !== id));
    } else {
      setSelectedIds((prev) => [...prev, id]);
    }
  };

  // Open modals
  const openAddModal = () => {
    setEditingServiceId(null);
    setFormData({
      name: '',
      shortDescription: '',
      fullDescription: 'Layanan kesehatan profesional dengan bimbingan apoteker berlisensi.',
      iconName: 'Activity',
      isFree: true,
      feeEstimate: 'Gratis',
      displayOrder: services.length + 1,
      isActive: true
    });
    setIsModalOpen(true);
  };

  const openEditModal = (service: PharmacyService) => {
    setEditingServiceId(service.id);
    setFormData({
      name: service.name,
      shortDescription: service.shortDescription,
      fullDescription: service.fullDescription || '',
      iconName: service.iconName,
      isFree: service.isFree,
      feeEstimate: service.feeEstimate || (service.isFree ? 'Gratis' : 'Mulai Rp 15.000'),
      displayOrder: service.displayOrder || 1,
      isActive: service.isActive
    });
    setIsModalOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      showToast('Nama layanan tidak boleh kosong');
      return;
    }

    const payload = {
      name: formData.name.trim(),
      shortDescription: formData.shortDescription.trim(),
      fullDescription: formData.fullDescription.trim(),
      iconName: formData.iconName,
      isFree: formData.isFree,
      feeEstimate: formData.feeEstimate.trim() || (formData.isFree ? 'Gratis' : 'Terjangkau'),
      displayOrder: Number(formData.displayOrder) || 1,
      isActive: formData.isActive
    };

    if (editingServiceId) {
      updateService(editingServiceId, payload);
    } else {
      addService(payload);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Metric Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Total Layanan
            </span>
            <span className="text-xl sm:text-2xl font-black text-slate-900 mt-1 block">
              {totalServices}
            </span>
            <span className="text-[11px] text-slate-500 font-medium mt-0.5 block">
              Program Unggulan
            </span>
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <Stethoscope className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Layanan Gratis
            </span>
            <span className="text-xl sm:text-2xl font-black text-emerald-700 mt-1 block">
              {freeServices}
            </span>
            <span className="text-[11px] text-emerald-600 font-semibold mt-0.5 inline-flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Bebas Biaya Pasien
            </span>
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
            <UserCheck className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Pemeriksaan & Tindakan
            </span>
            <span className="text-xl sm:text-2xl font-black text-slate-900 mt-1 block">
              {paidServices}
            </span>
            <span className="text-[11px] text-slate-500 font-medium mt-0.5 block">
              Cek Lab & Antar Obat
            </span>
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
            <Activity className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Tayang Publik
            </span>
            <span className="text-xl sm:text-2xl font-black text-indigo-700 mt-1 block">
              {activeServices}
            </span>
            <span className="text-[11px] text-slate-500 font-medium mt-0.5 block">
              Dari {totalServices} Layanan
            </span>
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0">
            <Eye className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Header & Main Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xs">
        <div>
          <h2 className="font-black text-slate-900 text-lg sm:text-xl leading-tight">
            Layanan Farmasi & Fasilitas Pasien
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Kelola fasilitas konsultasi apoteker, cek kesehatan berkala, puyer/racikan, dan layanan antar obat
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white px-4 py-2.5 rounded-xl font-bold text-xs shadow-xs transition-colors cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>+ Tambah Layanan</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari nama layanan atau deskripsi..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Fee Filter Tabs */}
        <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          {[
            { id: 'all', label: `Semua (${totalServices})` },
            { id: 'free', label: `Gratis (${freeServices})` },
            { id: 'paid', label: `Berbayar (${paidServices})` }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFeeFilter(tab.id as any)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                feeFilter === tab.id
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Floating Bulk Action Bar */}
      {selectedIds.length > 0 && (
        <div className="sticky top-20 z-30 bg-slate-900 text-white p-3.5 sm:p-4 rounded-2xl shadow-xl border border-slate-700 flex flex-wrap items-center justify-between gap-3 animate-in fade-in-50 duration-200">
          <div className="flex items-center gap-3">
            <span className="w-6 h-6 rounded-full bg-emerald-500 text-slate-950 font-black text-xs flex items-center justify-center">
              {selectedIds.length}
            </span>
            <span className="text-xs font-bold text-slate-200">
              Layanan Terpilih
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                bulkToggleServiceStatus(selectedIds, true);
                setSelectedIds([]);
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Tampilkan</span>
            </button>

            <button
              onClick={() => {
                bulkToggleServiceStatus(selectedIds, false);
                setSelectedIds([]);
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold text-xs transition-colors cursor-pointer"
            >
              <EyeOff className="w-3.5 h-3.5" />
              <span>Sembunyikan</span>
            </button>

            <button
              onClick={() => setIsBulkDeleteModalOpen(true)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Hapus</span>
            </button>

            <button
              onClick={() => setSelectedIds([])}
              className="px-3 py-1.5 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 font-bold text-xs transition-colors cursor-pointer"
            >
              Batal
            </button>
          </div>
        </div>
      )}

      {/* Services List Table & Cards */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xs overflow-hidden">
        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-5 w-12 text-center">
                  <input
                    type="checkbox"
                    checked={filteredServices.length > 0 && selectedIds.length === filteredServices.length}
                    onChange={handleSelectAll}
                    className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                </th>
                <th className="py-3.5 px-5">Nama Layanan</th>
                <th className="py-3.5 px-5">Deskripsi Singkat</th>
                <th className="py-3.5 px-5">Estimasi Biaya</th>
                <th className="py-3.5 px-5 text-center">Status Publik</th>
                <th className="py-3.5 px-5 text-right">Aksi</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredServices.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400">
                    <Stethoscope className="w-10 h-10 mx-auto text-slate-300 mb-2" />
                    <p className="font-bold text-sm text-slate-700">Tidak ada layanan ditemukan</p>
                    <p className="text-xs text-slate-400 mt-0.5">Coba sesuaikan kata kunci pencarian Anda</p>
                  </td>
                </tr>
              ) : (
                filteredServices.map((svc) => {
                  const isSelected = selectedIds.includes(svc.id);

                  return (
                    <tr
                      key={svc.id}
                      className={`hover:bg-slate-50/80 transition-colors ${
                        isSelected ? 'bg-emerald-50/40' : ''
                      }`}
                    >
                      <td className="py-4 px-5 text-center">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleToggleSelect(svc.id)}
                          className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                        />
                      </td>

                      <td className="py-4 px-5 font-bold text-slate-900">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 border border-emerald-200/60 flex items-center justify-center shrink-0 shadow-2xs">
                            {renderServiceIcon(svc.iconName, 'w-5 h-5')}
                          </div>
                          <div>
                            <span className="font-extrabold text-slate-900 text-xs block">
                              {svc.name}
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono">
                              Ikon: {svc.iconName}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-5 text-slate-600 max-w-sm">
                        <p className="line-clamp-2 leading-relaxed">
                          {svc.shortDescription}
                        </p>
                      </td>

                      <td className="py-4 px-5">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full font-extrabold text-[11px] border ${
                            svc.isFree
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                              : 'bg-blue-50 text-blue-800 border-blue-200'
                          }`}
                        >
                          {svc.feeEstimate || (svc.isFree ? 'Gratis' : 'Terjangkau')}
                        </span>
                      </td>

                      <td className="py-4 px-5 text-center">
                        <button
                          onClick={() => toggleServiceStatus(svc.id)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border transition-colors cursor-pointer ${
                            svc.isActive
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-300 hover:bg-emerald-100'
                              : 'bg-slate-100 text-slate-500 border-slate-300 hover:bg-slate-200'
                          }`}
                          title="Klik untuk ubah status"
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              svc.isActive ? 'bg-emerald-500' : 'bg-slate-400'
                            }`}
                          />
                          <span>{svc.isActive ? 'Tayang Aktif' : 'Disembunyikan'}</span>
                        </button>
                      </td>

                      <td className="py-4 px-5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => openEditModal(svc)}
                            className="p-2 rounded-xl text-slate-500 hover:text-emerald-700 hover:bg-emerald-50 border border-transparent hover:border-emerald-200 transition-colors"
                            title="Edit Layanan"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setServiceToDelete(svc)}
                            className="p-2 rounded-xl text-slate-500 hover:text-rose-700 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition-colors"
                            title="Hapus Layanan"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards View */}
        <div className="md:hidden divide-y divide-slate-100">
          {filteredServices.length === 0 ? (
            <div className="py-12 text-center text-slate-400 p-6">
              <Stethoscope className="w-10 h-10 mx-auto text-slate-300 mb-2" />
              <p className="font-bold text-sm text-slate-700">Tidak ada layanan ditemukan</p>
            </div>
          ) : (
            filteredServices.map((svc) => {
              const isSelected = selectedIds.includes(svc.id);

              return (
                <div
                  key={svc.id}
                  className={`p-4 space-y-3 transition-colors ${
                    isSelected ? 'bg-emerald-50/50' : 'bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleToggleSelect(svc.id)}
                        className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                      />
                      <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 border border-emerald-200/60 flex items-center justify-center shrink-0 shadow-2xs">
                        {renderServiceIcon(svc.iconName, 'w-5 h-5')}
                      </div>
                      <div>
                        <h4 className="font-extrabold text-slate-900 text-sm">{svc.name}</h4>
                        <span className="text-[10px] text-slate-400 font-mono">
                          Ikon: {svc.iconName}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full font-extrabold text-[10px] border shrink-0 ${
                        svc.isFree
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : 'bg-blue-50 text-blue-800 border-blue-200'
                      }`}
                    >
                      {svc.feeEstimate || (svc.isFree ? 'Gratis' : 'Terjangkau')}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {svc.shortDescription}
                  </p>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                    <button
                      onClick={() => toggleServiceStatus(svc.id)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold border transition-colors ${
                        svc.isActive
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                          : 'bg-slate-100 text-slate-500 border-slate-300'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${svc.isActive ? 'bg-emerald-500' : 'bg-slate-400'}`} />
                      <span>{svc.isActive ? 'Aktif' : 'Disembunyikan'}</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openEditModal(svc)}
                        className="px-3 py-1.5 rounded-xl text-slate-700 hover:bg-slate-100 border border-slate-200 font-bold inline-flex items-center gap-1.5"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => setServiceToDelete(svc)}
                        className="px-3 py-1.5 rounded-xl text-rose-700 hover:bg-rose-50 border border-rose-200 font-bold inline-flex items-center gap-1.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Hapus</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Safety Single Delete Modal */}
      <GenericDeleteModal
        isOpen={!!serviceToDelete}
        onClose={() => setServiceToDelete(null)}
        onConfirm={() => {
          if (serviceToDelete) {
            deleteService(serviceToDelete.id);
            setServiceToDelete(null);
          }
        }}
        title="Hapus Layanan Farmasi?"
        itemName={serviceToDelete?.name || ''}
        itemSubtitle={`Estimasi Biaya: ${serviceToDelete?.feeEstimate || 'Gratis'} • Status: ${serviceToDelete?.isActive ? 'Tayang Aktif' : 'Disembunyikan'}`}
        description="Layanan ini akan dihapus dari daftar penawaran apotek dan tidak akan muncul di halaman publik."
        confirmButtonText="Ya, Hapus Layanan"
      />

      {/* Safety Bulk Delete Modal */}
      <GenericBulkDeleteModal
        isOpen={isBulkDeleteModalOpen}
        onClose={() => setIsBulkDeleteModalOpen(false)}
        onConfirm={() => {
          bulkDeleteServices(selectedIds);
          setSelectedIds([]);
          setIsBulkDeleteModalOpen(false);
        }}
        count={selectedIds.length}
        entityName="Layanan"
        sampleNames={services.filter((s) => selectedIds.includes(s.id)).map((s) => s.name)}
      />

      {/* Full Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-lg w-full shadow-2xl border border-slate-200 space-y-5 animate-in zoom-in-95 duration-150 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <h3 className="font-black text-slate-900 text-base">
                  {editingServiceId ? 'Edit Layanan Farmasi' : 'Tambah Layanan Baru'}
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Nama Layanan *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Konsultasi Apoteker (PIO)"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-semibold"
                />
              </div>

              {/* Icon Selector Grid */}
              <div>
                <label className="block font-bold text-slate-700 mb-1.5">
                  Pilih Ikon Layanan
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {iconOptions.map((item) => {
                    const IconComp = item.icon;
                    const isSelected = formData.iconName === item.name;
                    return (
                      <button
                        type="button"
                        key={item.name}
                        onClick={() => setFormData({ ...formData, iconName: item.name })}
                        className={`flex items-center gap-2 p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-500 font-bold ring-2 ring-emerald-500/20'
                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <IconComp className={`w-4 h-4 ${isSelected ? 'text-emerald-700' : 'text-slate-400'}`} />
                        <span className="text-[11px] truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Jenis Biaya Pasien
                  </label>
                  <select
                    value={formData.isFree ? 'true' : 'false'}
                    onChange={(e) => {
                      const isFree = e.target.value === 'true';
                      setFormData({
                        ...formData,
                        isFree,
                        feeEstimate: isFree ? 'Gratis' : (formData.feeEstimate === 'Gratis' ? 'Mulai Rp 15.000' : formData.feeEstimate)
                      });
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-semibold"
                  >
                    <option value="true">Layanan Gratis (Bebas Biaya)</option>
                    <option value="false">Layanan Berbayar / Tindakan</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Status Penayangan
                  </label>
                  <select
                    value={formData.isActive ? 'true' : 'false'}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.value === 'true' })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-semibold"
                  >
                    <option value="true">Tampilkan di Publik (Aktif)</option>
                    <option value="false">Sembunyikan Sementara</option>
                  </select>
                </div>
              </div>

              {/* Fee Estimate Presets */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Keterangan Estimasi Biaya
                </label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {feePresets.map((preset) => (
                    <button
                      type="button"
                      key={preset}
                      onClick={() => setFormData({ ...formData, feeEstimate: preset, isFree: preset === 'Gratis' })}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-colors cursor-pointer ${
                        formData.feeEstimate === preset
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  placeholder="Contoh: Gratis atau Mulai Rp 15.000"
                  value={formData.feeEstimate}
                  onChange={(e) => setFormData({ ...formData, feeEstimate: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-semibold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Deskripsi Singkat (Ringkasan Beranda) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Pelayanan informasi obat dan konsultasi penggunaan bersama Apoteker..."
                  value={formData.shortDescription}
                  onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Deskripsi Lengkap & Ketentuan Layanan
                </label>
                <textarea
                  rows={3}
                  placeholder="Rincian prosedur pelaksanaan, jadwal ketersediaan apoteker, dan informasi alat yang digunakan..."
                  value={formData.fullDescription}
                  onChange={(e) => setFormData({ ...formData, fullDescription: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold hover:bg-slate-50 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold shadow-xs transition-colors"
                >
                  {editingServiceId ? 'Simpan Perubahan' : 'Terbitkan Layanan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
