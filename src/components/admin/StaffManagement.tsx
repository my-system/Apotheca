import React, { useState } from 'react';
import { usePharmacy } from '../../context/PharmacyContext';
import { StaffMember } from '../../types/pharmacy';
import { GenericDeleteModal, GenericBulkDeleteModal } from './SafetyModals';
import {
  Users,
  Plus,
  Edit2,
  Trash2,
  Shield,
  X,
  Mail,
  UserCheck,
  CheckCircle,
  AlertCircle,
  Search,
  Phone,
  Clock,
  Eye,
  EyeOff,
  Sparkles,
  ShieldAlert,
  Crown
} from 'lucide-react';

export const StaffManagement: React.FC = () => {
  const {
    staffList,
    addStaff,
    updateStaff,
    deleteStaff,
    bulkDeleteStaff,
    bulkToggleStaffStatus,
    currentStaff,
    showToast
  } = usePharmacy();

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | 'Owner' | 'Staff'>('all');

  // Multi-Selection
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Modals
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStaffId, setEditingStaffId] = useState<string | null>(null);

  // Safety Modals
  const [staffToDelete, setStaffToDelete] = useState<StaffMember | null>(null);
  const [isBulkDeleteModalOpen, setIsBulkDeleteModalOpen] = useState(false);

  // Form Data
  const [formData, setFormData] = useState<{
    name: string;
    email: string;
    role: 'Owner' | 'Staff';
    phone: string;
    avatar: string;
    isActive: boolean;
  }>({
    name: '',
    email: '',
    role: 'Staff',
    phone: '0812-3456-7890',
    avatar: 'https://images.unsplash.com/photo-1594824813581-2292f754b2d5?auto=format&fit=crop&w=200&q=80',
    isActive: true
  });

  // Avatar presets
  const avatarPresets = [
    { label: 'Apoteker Wanita', url: 'https://images.unsplash.com/photo-1594824813581-2292f754b2d5?auto=format&fit=crop&w=200&q=80' },
    { label: 'Apoteker Pria', url: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=200&q=80' },
    { label: 'Staf Medis Wanita', url: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=200&q=80' },
    { label: 'Staf Medis Pria', url: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=200&q=80' }
  ];

  const isOwner = currentStaff?.role === 'Owner';

  // Metrics
  const staffArray = staffList || [];
  const totalStaff = staffArray.length;
  const ownerCount = staffArray.filter((s) => s.role === 'Owner').length;
  const staffCount = totalStaff - ownerCount;
  const activeCount = staffArray.filter((s) => s.isActive).length;

  // Filtered staff
  const filteredStaff = staffArray.filter((s) => {
    if (roleFilter !== 'all' && s.role !== roleFilter) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        s.name.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        (s.phone && s.phone.toLowerCase().includes(q))
      );
    }
    return true;
  });

  // Select all / toggle
  const handleSelectAll = () => {
    // Only select staff that are not the primary owner or current logged in user
    const selectable = filteredStaff.filter((s) => s.role !== 'Owner');
    if (selectedIds.length === selectable.length && selectable.length > 0) {
      setSelectedIds([]);
    } else {
      setSelectedIds(selectable.map((s) => s.id));
    }
  };

  const handleToggleSelect = (id: string, role: string) => {
    if (role === 'Owner') {
      showToast('Akun Owner/Penanggung Jawab dilindungi dari operasi massal');
      return;
    }
    if (selectedIds.includes(id)) {
      setSelectedIds((prev) => prev.filter((i) => i !== id));
    } else {
      setSelectedIds((prev) => [...prev, id]);
    }
  };

  // Open modals
  const openAddModal = () => {
    setEditingStaffId(null);
    setFormData({
      name: '',
      email: '',
      role: 'Staff',
      phone: '0812-3456-7890',
      avatar: 'https://images.unsplash.com/photo-1594824813581-2292f754b2d5?auto=format&fit=crop&w=200&q=80',
      isActive: true
    });
    setIsModalOpen(true);
  };

  const openEditModal = (staff: StaffMember) => {
    setEditingStaffId(staff.id);
    setFormData({
      name: staff.name,
      email: staff.email,
      role: staff.role,
      phone: staff.phone || '',
      avatar: staff.avatar || 'https://images.unsplash.com/photo-1594824813581-2292f754b2d5?auto=format&fit=crop&w=200&q=80',
      isActive: staff.isActive
    });
    setIsModalOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      showToast('Nama dan email wajib diisi');
      return;
    }

    if (editingStaffId) {
      updateStaff(editingStaffId, formData);
    } else {
      addStaff(formData);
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
              Total Pengguna
            </span>
            <span className="text-xl sm:text-2xl font-black text-slate-900 mt-1 block">
              {totalStaff}
            </span>
            <span className="text-[11px] text-slate-500 font-medium mt-0.5 block">
              Petugas & Apoteker
            </span>
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Owner / Apoteker PJ
            </span>
            <span className="text-xl sm:text-2xl font-black text-amber-700 mt-1 block">
              {ownerCount}
            </span>
            <span className="text-[11px] text-amber-600 font-semibold mt-0.5 inline-flex items-center gap-1">
              <Crown className="w-3 h-3" />
              Akses Penuh
            </span>
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
            <Shield className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Staff Farmasi
            </span>
            <span className="text-xl sm:text-2xl font-black text-indigo-700 mt-1 block">
              {staffCount}
            </span>
            <span className="text-[11px] text-slate-500 font-medium mt-0.5 block">
              Operasional Harian
            </span>
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0">
            <UserCheck className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Akun Aktif
            </span>
            <span className="text-xl sm:text-2xl font-black text-emerald-700 mt-1 block">
              {activeCount}
            </span>
            <span className="text-[11px] text-emerald-600 font-semibold mt-0.5 inline-flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Dapat Login Sistem
            </span>
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
            <CheckCircle className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Header & Add Button */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xs">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-black text-slate-900 text-lg sm:text-xl leading-tight">
              Manajemen Tim & Hak Akses Staf
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
              Level Akses: {currentStaff?.role || 'Owner'}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Kelola akun petugas kasir, apoteker pendamping, dan tenaga teknis kefarmasian yang berhak mengelola data
          </p>
        </div>

        {isOwner && (
          <button
            onClick={openAddModal}
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white px-4 py-2.5 rounded-xl font-bold text-xs shadow-xs transition-colors cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>+ Tambah Anggota Staf</span>
          </button>
        )}
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari nama, email, atau nomor HP staf..."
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

        {/* Role Filter Tabs */}
        <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          {[
            { id: 'all', label: `Semua (${totalStaff})` },
            { id: 'Owner', label: `Owner (${ownerCount})` },
            { id: 'Staff', label: `Staff (${staffCount})` }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setRoleFilter(tab.id as any)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                roleFilter === tab.id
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
              Akun Staf Terpilih
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                bulkToggleStaffStatus(selectedIds, true);
                setSelectedIds([]);
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors cursor-pointer"
            >
              <CheckCircle className="w-3.5 h-3.5" />
              <span>Aktifkan</span>
            </button>

            <button
              onClick={() => {
                bulkToggleStaffStatus(selectedIds, false);
                setSelectedIds([]);
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold text-xs transition-colors cursor-pointer"
            >
              <EyeOff className="w-3.5 h-3.5" />
              <span>Nonaktifkan</span>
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

      {/* Staff List Table & Cards */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xs overflow-hidden">
        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-5 w-12 text-center">
                  <input
                    type="checkbox"
                    checked={
                      selectedIds.length > 0 &&
                      selectedIds.length === filteredStaff.filter((s) => s.role !== 'Owner').length
                    }
                    onChange={handleSelectAll}
                    className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                </th>
                <th className="py-3.5 px-5">Anggota Staf</th>
                <th className="py-3.5 px-5">Peran & Akses</th>
                <th className="py-3.5 px-5">Kontak</th>
                <th className="py-3.5 px-5">Aktivitas Terakhir</th>
                <th className="py-3.5 px-5 text-center">Status</th>
                <th className="py-3.5 px-5 text-right">Aksi</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredStaff.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    <Users className="w-10 h-10 mx-auto text-slate-300 mb-2" />
                    <p className="font-bold text-sm text-slate-700">Tidak ada anggota staf ditemukan</p>
                    <p className="text-xs text-slate-400 mt-0.5">Coba sesuaikan kata kunci pencarian Anda</p>
                  </td>
                </tr>
              ) : (
                filteredStaff.map((staff) => {
                  const isSelected = selectedIds.includes(staff.id);
                  const isStaffOwner = staff.role === 'Owner';

                  return (
                    <tr
                      key={staff.id}
                      className={`hover:bg-slate-50/80 transition-colors ${
                        isSelected ? 'bg-emerald-50/40' : ''
                      }`}
                    >
                      <td className="py-4 px-5 text-center">
                        <input
                          type="checkbox"
                          disabled={isStaffOwner}
                          checked={isSelected}
                          onChange={() => handleToggleSelect(staff.id, staff.role)}
                          className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                        />
                      </td>

                      <td className="py-4 px-5 font-bold text-slate-900">
                        <div className="flex items-center gap-3">
                          <img
                            src={staff.avatar || 'https://images.unsplash.com/photo-1594824813581-2292f754b2d5?auto=format&fit=crop&w=200&q=80'}
                            alt={staff.name}
                            className="w-10 h-10 rounded-2xl object-cover border border-slate-200 shrink-0"
                          />
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-extrabold text-slate-900 text-xs">
                                {staff.name}
                              </span>
                              {currentStaff?.id === staff.id && (
                                <span className="px-1.5 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[9px] font-black">
                                  Anda
                                </span>
                              )}
                            </div>
                            <span className="text-[11px] text-slate-400 font-mono block mt-0.5">
                              {staff.email}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-5">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-extrabold border ${
                            isStaffOwner
                              ? 'bg-amber-50 text-amber-800 border-amber-200'
                              : 'bg-indigo-50 text-indigo-800 border-indigo-200'
                          }`}
                        >
                          {isStaffOwner ? <Crown className="w-3 h-3 text-amber-600" /> : <Shield className="w-3 h-3 text-indigo-600" />}
                          <span>{isStaffOwner ? 'Owner / Apoteker PJ' : 'Staff Farmasi'}</span>
                        </span>
                      </td>

                      <td className="py-4 px-5 text-slate-600 font-mono text-xs">
                        {staff.phone || '-'}
                      </td>

                      <td className="py-4 px-5 text-slate-500 text-[11px]">
                        {staff.lastLogin || 'Belum login'}
                      </td>

                      <td className="py-4 px-5 text-center">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                            staff.isActive
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                              : 'bg-slate-100 text-slate-500 border-slate-200'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              staff.isActive ? 'bg-emerald-500' : 'bg-slate-400'
                            }`}
                          />
                          <span>{staff.isActive ? 'Aktif' : 'Nonaktif'}</span>
                        </span>
                      </td>

                      <td className="py-4 px-5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => openEditModal(staff)}
                            className="p-2 rounded-xl text-slate-500 hover:text-emerald-700 hover:bg-emerald-50 border border-transparent hover:border-emerald-200 transition-colors"
                            title="Edit Staf"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          {!isStaffOwner && (
                            <button
                              onClick={() => setStaffToDelete(staff)}
                              className="p-2 rounded-xl text-slate-500 hover:text-rose-700 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition-colors"
                              title="Hapus Akun Staf"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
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
          {filteredStaff.length === 0 ? (
            <div className="py-12 text-center text-slate-400 p-6">
              <Users className="w-10 h-10 mx-auto text-slate-300 mb-2" />
              <p className="font-bold text-sm text-slate-700">Tidak ada anggota staf ditemukan</p>
            </div>
          ) : (
            filteredStaff.map((staff) => {
              const isSelected = selectedIds.includes(staff.id);
              const isStaffOwner = staff.role === 'Owner';

              return (
                <div
                  key={staff.id}
                  className={`p-4 space-y-3 transition-colors ${
                    isSelected ? 'bg-emerald-50/50' : 'bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        disabled={isStaffOwner}
                        checked={isSelected}
                        onChange={() => handleToggleSelect(staff.id, staff.role)}
                        className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer disabled:opacity-30"
                      />
                      <img
                        src={staff.avatar || 'https://images.unsplash.com/photo-1594824813581-2292f754b2d5?auto=format&fit=crop&w=200&q=80'}
                        alt={staff.name}
                        className="w-10 h-10 rounded-2xl object-cover border border-slate-200 shrink-0"
                      />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h4 className="font-extrabold text-slate-900 text-sm">{staff.name}</h4>
                          {currentStaff?.id === staff.id && (
                            <span className="px-1.5 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[9px] font-black">
                              Anda
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-slate-400 font-mono block">
                          {staff.email}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-extrabold text-[10px] border shrink-0 ${
                        isStaffOwner
                          ? 'bg-amber-50 text-amber-800 border-amber-200'
                          : 'bg-indigo-50 text-indigo-800 border-indigo-200'
                      }`}
                    >
                      {isStaffOwner ? 'Owner' : 'Staff'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-600 pt-1">
                    <div className="flex items-center gap-1.5 font-mono text-[11px]">
                      <Phone className="w-3 h-3 text-slate-400" />
                      <span>{staff.phone || '-'}</span>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        staff.isActive ? 'text-emerald-700 bg-emerald-50' : 'text-slate-500 bg-slate-100'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${staff.isActive ? 'bg-emerald-500' : 'bg-slate-400'}`} />
                      <span>{staff.isActive ? 'Aktif' : 'Nonaktif'}</span>
                    </span>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100 text-xs">
                    <button
                      onClick={() => openEditModal(staff)}
                      className="px-3 py-1.5 rounded-xl text-slate-700 hover:bg-slate-100 border border-slate-200 font-bold inline-flex items-center gap-1.5"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    {!isStaffOwner && (
                      <button
                        onClick={() => setStaffToDelete(staff)}
                        className="px-3 py-1.5 rounded-xl text-rose-700 hover:bg-rose-50 border border-rose-200 font-bold inline-flex items-center gap-1.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Hapus</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Safety Single Delete Modal */}
      <GenericDeleteModal
        isOpen={!!staffToDelete}
        onClose={() => setStaffToDelete(null)}
        onConfirm={() => {
          if (staffToDelete) {
            deleteStaff(staffToDelete.id);
            setStaffToDelete(null);
          }
        }}
        title="Hapus Akun Staf Farmasi?"
        itemName={staffToDelete?.name || ''}
        itemSubtitle={`Email: ${staffToDelete?.email} • Peran: ${staffToDelete?.role}`}
        description="Akun ini akan dicabut aksesnya dari dashboard manajemen apotek secara langsung."
        confirmButtonText="Ya, Hapus Akun"
      />

      {/* Safety Bulk Delete Modal */}
      <GenericBulkDeleteModal
        isOpen={isBulkDeleteModalOpen}
        onClose={() => setIsBulkDeleteModalOpen(false)}
        onConfirm={() => {
          bulkDeleteStaff(selectedIds);
          setSelectedIds([]);
          setIsBulkDeleteModalOpen(false);
        }}
        count={selectedIds.length}
        entityName="Akun Staf"
        sampleNames={staffArray.filter((s) => selectedIds.includes(s.id)).map((s) => s.name)}
      />

      {/* Full Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-md w-full shadow-2xl border border-slate-200 space-y-5 animate-in zoom-in-95 duration-150 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="font-black text-slate-900 text-base">
                  {editingStaffId ? 'Edit Data Staf' : 'Tambah Anggota Tim Staf'}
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
                  Nama Lengkap Staf *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Apt. Siti Rahma, S.Farm"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-semibold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Alamat Email (Untuk Login) *
                </label>
                <input
                  type="email"
                  required
                  placeholder="staf@apotek.id"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Peran / Hak Akses
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value as 'Owner' | 'Staff' })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="Staff">Staff Farmasi</option>
                    <option value="Owner">Owner / Apoteker PJ</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Nomor WhatsApp / HP
                  </label>
                  <input
                    type="text"
                    placeholder="0812-3456-7890"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
                  />
                </div>
              </div>

              {/* Avatar Preset Selection */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Pilih Foto Profil / Avatar
                </label>
                <div className="grid grid-cols-2 gap-2 mb-2">
                  {avatarPresets.map((preset) => (
                    <button
                      type="button"
                      key={preset.label}
                      onClick={() => setFormData({ ...formData, avatar: preset.url })}
                      className={`flex items-center gap-2 p-2 rounded-xl border text-left cursor-pointer transition-colors ${
                        formData.avatar === preset.url
                          ? 'bg-emerald-50 border-emerald-500 ring-1 ring-emerald-500 text-emerald-900 font-bold'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <img src={preset.url} alt={preset.label} className="w-7 h-7 rounded-lg object-cover" />
                      <span className="text-[10px] truncate">{preset.label}</span>
                    </button>
                  ))}
                </div>
                <input
                  type="url"
                  value={formData.avatar}
                  onChange={(e) => setFormData({ ...formData, avatar: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-[11px] font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="pt-2 flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer font-bold text-slate-700">
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                    className="rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                  <span>Akun Aktif (Dapat Login)</span>
                </label>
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
                  {editingStaffId ? 'Simpan Perubahan' : 'Daftarkan Staf'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
