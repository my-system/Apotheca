import React, { useState } from 'react';
import { usePharmacy } from '../../context/PharmacyContext';
import {
  Pill,
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Globe,
  UserCheck
} from 'lucide-react';

export const AdminLogin: React.FC = () => {
  const { loginAdmin, setIsPublicMode, pharmacyInfo } = usePharmacy();
  const [email, setEmail] = useState('sitirahma@apoteksehat.id');
  const [password, setPassword] = useState('apotek2026');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginAdmin(email);
  };

  const handleQuickDemoLogin = (role: 'Owner' | 'Staff') => {
    if (role === 'Owner') {
      loginAdmin('sitirahma@apoteksehat.id', 'Owner');
    } else {
      loginAdmin('bambang.farm@apoteksehat.id', 'Staff');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-center items-center px-4 py-12">
      {/* Back to Public Web shortcut */}
      <button
        onClick={() => setIsPublicMode(true)}
        className="mb-6 inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-emerald-700 bg-white border border-slate-200 px-4 py-2 rounded-xl shadow-xs transition-colors cursor-pointer"
      >
        <Globe className="w-4 h-4 text-emerald-600" />
        <span>← Kembali ke Website Publik Pelanggan</span>
      </button>

      <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xl space-y-6">
        {/* Pharmacy Logo & Heading */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 text-white flex items-center justify-center mx-auto shadow-md shadow-emerald-600/20">
            <Pill className="w-8 h-8 -rotate-45" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Dashboard Internal
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            {pharmacyInfo.name} • Portal Pengelolaan
          </p>
        </div>

        {/* Demo Fast Login Buttons */}
        <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-xs space-y-2">
          <p className="font-bold text-emerald-900 text-center">
            Pilih Akun Demo untuk Masuk Cepat:
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleQuickDemoLogin('Owner')}
              className="py-2 px-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] transition-colors cursor-pointer text-center"
            >
              Masuk: Apoteker (Owner)
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemoLogin('Staff')}
              className="py-2 px-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-[11px] transition-colors cursor-pointer text-center"
            >
              Masuk: Staff Farmasi
            </button>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Email Staf / Apoteker
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@apoteksehat.id"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
              />
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Kata Sandi
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
              />
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center gap-2 text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded text-emerald-600 focus:ring-emerald-500 border-slate-300"
              />
              <span>Ingat saya</span>
            </label>
            <span className="text-emerald-700 hover:underline cursor-pointer">
              Lupa sandi?
            </span>
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 transition-all cursor-pointer"
          >
            <span>Masuk ke Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-4 border-t border-slate-100 text-center">
          <p className="text-[11px] text-slate-400">
            Apotek Sehat Bersama — Sistem Manajemen Internal Terproteksi
          </p>
        </div>
      </div>
    </div>
  );
};
