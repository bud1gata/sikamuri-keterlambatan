"use client";

import { useState } from "react";

const REASON_BADGES: Record<string, { bg: string; text: string }> = {
  "Masalah Transportasi": { bg: "bg-amber-100", text: "text-amber-700" },
  "Hujan Deras": { bg: "bg-blue-100", text: "text-blue-700" },
  "Ban Bocor": { bg: "bg-red-100", text: "text-red-700" },
  "Bangun Kesiangan": { bg: "bg-orange-100", text: "text-orange-700" },
  "Lainnya": { bg: "bg-slate-100", text: "text-slate-700" },
};

const MOCK_LOGS = [
  { date: "16 Mar 2026", time: "07:45", delay: 30, name: "Ahmad Fauzi", nim: "2141720001", class: "TI-2A", reason: "Masalah Transportasi" },
  { date: "16 Mar 2026", time: "07:35", delay: 20, name: "Siti Aminah", nim: "2141720045", class: "TI-2A", reason: "Hujan Deras" },
  { date: "15 Mar 2026", time: "08:00", delay: 45, name: "Rizky Pratama", nim: "2141720012", class: "TI-1B", reason: "Ban Bocor" },
  { date: "15 Mar 2026", time: "07:25", delay: 10, name: "Diana Putri", nim: "2141720088", class: "TI-2A", reason: "Lainnya" },
  { date: "14 Mar 2026", time: "07:40", delay: 25, name: "Farhan Rizki", nim: "2141720033", class: "TI-1A", reason: "Bangun Kesiangan" },
  { date: "14 Mar 2026", time: "07:50", delay: 35, name: "Mega Wati", nim: "2141720067", class: "TI-2B", reason: "Masalah Transportasi" },
];

export default function LogsPage() {
  const [dateFilter, setDateFilter] = useState("all");
  const [classFilter, setClassFilter] = useState("all");

  return (
    <>
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-slate-900">Log Keterlambatan</h2>
          <p className="text-slate-500 mt-1">Kelola dan pantau riwayat keterlambatan siswa.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-lg text-sm font-bold hover:bg-slate-50 transition-colors shadow-sm cursor-pointer">
            <span className="material-symbols-outlined text-lg">ios_share</span>
            Export
          </button>
          <button className="flex items-center gap-2 bg-[#1c74e9] px-4 py-2 rounded-lg text-sm font-bold text-white hover:bg-[#1c74e9]/90 transition-colors shadow-lg shadow-[#1c74e9]/20 cursor-pointer">
            <span className="material-symbols-outlined text-lg">add</span>
            Input Manual
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 mb-6 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400">search</span>
            <input
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-lg focus:ring-2 focus:ring-[#1c74e9] focus:outline-none text-sm"
              placeholder="Cari NIM atau Nama..."
              type="text"
            />
          </div>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400">calendar_today</span>
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-lg focus:ring-2 focus:ring-[#1c74e9] focus:outline-none text-sm appearance-none cursor-pointer"
            >
              <option value="all">Semua Tanggal</option>
              <option value="today">Hari Ini</option>
              <option value="week">Minggu Ini</option>
              <option value="month">Bulan Ini</option>
            </select>
          </div>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400">class</span>
            <select
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-lg focus:ring-2 focus:ring-[#1c74e9] focus:outline-none text-sm appearance-none cursor-pointer"
            >
              <option value="all">Semua Kelas</option>
              <option value="TI-1A">TI-1A</option>
              <option value="TI-1B">TI-1B</option>
              <option value="TI-2A">TI-2A</option>
              <option value="TI-2B">TI-2B</option>
            </select>
          </div>
          <button className="bg-[#1c74e9]/10 text-[#1c74e9] font-bold py-2 rounded-lg hover:bg-[#1c74e9]/20 transition-colors text-sm cursor-pointer">
            Terapkan Filter
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Tanggal</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Waktu</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Siswa</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">NIM</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Kelas</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Alasan</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_LOGS.map((log, index) => {
                const badge = REASON_BADGES[log.reason] || REASON_BADGES["Lainnya"];
                return (
                  <tr key={index} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 text-sm">{log.date}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-red-500">
                      {log.time} <span className="text-[10px] text-slate-400">(+{log.delay} min)</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="size-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold text-xs">
                          {log.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
                        </div>
                        <span className="text-sm font-medium">{log.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">{log.nim}</td>
                    <td className="px-6 py-4 text-sm">{log.class}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 ${badge.bg} ${badge.text} text-xs rounded-md font-medium`}>
                        {log.reason}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-slate-400 hover:text-[#1c74e9] transition-colors cursor-pointer">
                        <span className="material-symbols-outlined">more_horiz</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between">
          <p className="text-sm text-slate-500">Menampilkan 1 sampai 6 dari 45 data</p>
          <div className="flex gap-2">
            <button className="p-2 border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-50 cursor-pointer" disabled>
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="size-9 bg-[#1c74e9] text-white rounded font-medium text-sm cursor-pointer">1</button>
            <button className="size-9 border border-slate-200 rounded font-medium text-sm hover:bg-slate-50 cursor-pointer">2</button>
            <button className="size-9 border border-slate-200 rounded font-medium text-sm hover:bg-slate-50 cursor-pointer">3</button>
            <button className="p-2 border border-slate-200 rounded hover:bg-slate-50 cursor-pointer">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Stats Footer */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="bg-white p-6 rounded-xl border border-slate-200 flex items-center gap-4 shadow-sm">
          <div className="size-12 bg-[#1c74e9]/10 rounded-full flex items-center justify-center text-[#1c74e9]">
            <span className="material-symbols-outlined">person_alert</span>
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Total Terlambat (Bulan Ini)</p>
            <h4 className="text-2xl font-bold">128 Siswa</h4>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 flex items-center gap-4 shadow-sm">
          <div className="size-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-600">
            <span className="material-symbols-outlined">avg_time</span>
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Rata-rata Keterlambatan</p>
            <h4 className="text-2xl font-bold">12 Menit</h4>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 flex items-center gap-4 shadow-sm">
          <div className="size-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
            <span className="material-symbols-outlined">trending_down</span>
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Tren Keterlambatan</p>
            <h4 className="text-2xl font-bold text-emerald-600">-5.2%</h4>
          </div>
        </div>
      </div>
    </>
  );
}
