"use client";

import { useState } from "react";

export default function SettingsPage() {
  const [toleranceHour, setToleranceHour] = useState("07");
  const [toleranceMinute, setToleranceMinute] = useState("15");
  const [flagThreshold, setFlagThreshold] = useState("3");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <>
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-black tracking-tight text-slate-900">Pengaturan</h2>
        <p className="text-slate-500 mt-1">Konfigurasi sistem keterlambatan dan preferensi.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Time Settings */}
        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-[#1c74e9]/10 text-[#1c74e9] rounded-lg">
              <span className="material-symbols-outlined">schedule</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Jam Toleransi</h3>
              <p className="text-sm text-slate-500">Batas waktu masuk sekolah sebelum dihitung terlambat</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Jam</label>
              <select
                value={toleranceHour}
                onChange={(e) => setToleranceHour(e.target.value)}
                className="w-24 px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#1c74e9] focus:outline-none text-lg font-bold text-center appearance-none cursor-pointer"
              >
                {Array.from({ length: 12 }, (_, i) => i + 5).map((h) => (
                  <option key={h} value={String(h).padStart(2, "0")}>
                    {String(h).padStart(2, "0")}
                  </option>
                ))}
              </select>
            </div>
            <span className="text-3xl font-bold text-slate-300 mt-6">:</span>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Menit</label>
              <select
                value={toleranceMinute}
                onChange={(e) => setToleranceMinute(e.target.value)}
                className="w-24 px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#1c74e9] focus:outline-none text-lg font-bold text-center appearance-none cursor-pointer"
              >
                {Array.from({ length: 12 }, (_, i) => i * 5).map((m) => (
                  <option key={m} value={String(m).padStart(2, "0")}>
                    {String(m).padStart(2, "0")}
                  </option>
                ))}
              </select>
            </div>
            <div className="ml-4 mt-6">
              <span className="text-sm text-slate-500">WIB</span>
            </div>
          </div>
          <div className="mt-4 p-3 bg-[#1c74e9]/5 rounded-lg border border-[#1c74e9]/10">
            <p className="text-sm text-slate-600">
              <span className="material-symbols-outlined text-[#1c74e9] text-base align-middle mr-1">info</span>
              Siswa yang datang setelah pukul <strong>{toleranceHour}:{toleranceMinute} WIB</strong> akan dicatat sebagai terlambat.
            </p>
          </div>
        </div>

        {/* Flag Settings */}
        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-rose-500/10 text-rose-500 rounded-lg">
              <span className="material-symbols-outlined">flag</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Ambang Batas Peringatan</h3>
              <p className="text-sm text-slate-500">Jumlah keterlambatan per bulan sebelum siswa di-flag</p>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Threshold (kali/bulan)</label>
            <input
              type="number"
              value={flagThreshold}
              onChange={(e) => setFlagThreshold(e.target.value)}
              min="1"
              max="20"
              className="w-32 px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#1c74e9] focus:outline-none text-lg font-bold text-center"
            />
          </div>
          <div className="mt-4 p-3 bg-rose-50 rounded-lg border border-rose-100">
            <p className="text-sm text-slate-600">
              <span className="material-symbols-outlined text-rose-500 text-base align-middle mr-1">warning</span>
              Siswa yang terlambat lebih dari <strong>{flagThreshold} kali</strong> per bulan akan mendapat peringatan otomatis.
            </p>
          </div>
        </div>

        {/* Printer Settings */}
        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-lg">
              <span className="material-symbols-outlined">print</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Konfigurasi Printer</h3>
              <p className="text-sm text-slate-500">Pengaturan printer thermal untuk cetak slip</p>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Nama Printer</label>
              <input
                type="text"
                defaultValue="EPSON TM-T82"
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#1c74e9] focus:outline-none text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Port / IP Address</label>
              <input
                type="text"
                defaultValue="192.168.1.100"
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#1c74e9] focus:outline-none text-sm"
              />
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className="size-2 bg-green-500 rounded-full animate-pulse-dot" />
              <span className="text-green-600 font-medium">Printer terdeteksi dan siap digunakan</span>
            </div>
          </div>
        </div>

        {/* School Info */}
        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-amber-500/10 text-amber-500 rounded-lg">
              <span className="material-symbols-outlined">apartment</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Informasi Sekolah</h3>
              <p className="text-sm text-slate-500">Detail sekolah untuk header slip cetak</p>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Nama Sekolah</label>
              <input
                type="text"
                defaultValue="SMA Negeri 1 Malang"
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#1c74e9] focus:outline-none text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Tahun Akademik</label>
              <input
                type="text"
                defaultValue="2025/2026"
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#1c74e9] focus:outline-none text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="mt-8 flex items-center gap-4">
        <button
          onClick={handleSave}
          className="flex items-center gap-2 bg-[#1c74e9] px-8 py-3 rounded-xl text-white font-bold hover:bg-[#1c74e9]/90 transition-colors shadow-lg shadow-[#1c74e9]/20 cursor-pointer"
        >
          <span className="material-symbols-outlined">save</span>
          Simpan Pengaturan
        </button>
        {saved && (
          <span className="flex items-center gap-2 text-green-600 font-bold animate-fade-in-up">
            <span className="material-symbols-outlined">check_circle</span>
            Pengaturan berhasil disimpan!
          </span>
        )}
      </div>
    </>
  );
}
