"use client";

import { useState } from "react";

const MOCK_STUDENTS = [
  { nim: "2141720001", nama: "Ahmad Fauzi", kelas: "TI-2A", total_late: 8, flagged: true },
  { nim: "2141720012", nama: "Rizky Pratama", kelas: "TI-1B", total_late: 5, flagged: true },
  { nim: "2141720033", nama: "Farhan Rizki", kelas: "TI-1A", total_late: 4, flagged: true },
  { nim: "2141720045", nama: "Siti Aminah", kelas: "TI-2A", total_late: 3, flagged: false },
  { nim: "2141720067", nama: "Mega Wati", kelas: "TI-2B", total_late: 2, flagged: false },
  { nim: "2141720088", nama: "Diana Putri", kelas: "TI-2A", total_late: 1, flagged: false },
  { nim: "2141720099", nama: "Budi Santoso", kelas: "XI-IPA-1", total_late: 0, flagged: false },
  { nim: "2141720100", nama: "Rina Sari", kelas: "XI-IPS-2", total_late: 6, flagged: true },
];

export default function StudentsPage() {
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-slate-900">Data Siswa</h2>
          <p className="text-slate-500 mt-1">Manajemen master data siswa dan monitoring keterlambatan.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-lg text-sm font-bold hover:bg-slate-50 transition-colors shadow-sm cursor-pointer">
            <span className="material-symbols-outlined text-lg">upload</span>
            Import CSV
          </button>
          <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-lg text-sm font-bold hover:bg-slate-50 transition-colors shadow-sm cursor-pointer">
            <span className="material-symbols-outlined text-lg">download</span>
            Export
          </button>
          <button
            onClick={() => setShowAddModal(!showAddModal)}
            className="flex items-center gap-2 bg-[#1c74e9] px-4 py-2 rounded-lg text-sm font-bold text-white hover:bg-[#1c74e9]/90 transition-colors shadow-lg shadow-[#1c74e9]/20 cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">person_add</span>
            Tambah Siswa
          </button>
        </div>
      </div>

      {/* Add Student Form (Inline) */}
      {showAddModal && (
        <div className="bg-white p-6 rounded-xl border border-[#1c74e9]/20 mb-6 shadow-sm animate-fade-in-up">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-[#1c74e9]">person_add</span>
            Tambah Siswa Baru
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">NIM</label>
              <input
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#1c74e9] focus:outline-none text-sm"
                placeholder="Masukkan NIM..."
                type="text"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Nama Lengkap</label>
              <input
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#1c74e9] focus:outline-none text-sm"
                placeholder="Masukkan nama..."
                type="text"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Kelas</label>
              <select className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#1c74e9] focus:outline-none text-sm appearance-none cursor-pointer">
                <option>Pilih Kelas</option>
                <option>TI-1A</option>
                <option>TI-1B</option>
                <option>TI-2A</option>
                <option>TI-2B</option>
                <option>XI-IPA-1</option>
                <option>XI-IPS-2</option>
              </select>
            </div>
          </div>
          <div className="flex items-center gap-3 mt-4">
            <button className="bg-[#1c74e9] text-white px-6 py-2 rounded-lg text-sm font-bold hover:bg-[#1c74e9]/90 transition-colors cursor-pointer">
              Simpan
            </button>
            <button
              onClick={() => setShowAddModal(false)}
              className="bg-slate-100 text-slate-600 px-6 py-2 rounded-lg text-sm font-bold hover:bg-slate-200 transition-colors cursor-pointer"
            >
              Batal
            </button>
          </div>
        </div>
      )}

      {/* Search & Filter */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 mb-6 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative md:col-span-2">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400">search</span>
            <input
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-lg focus:ring-2 focus:ring-[#1c74e9] focus:outline-none text-sm"
              placeholder="Cari berdasarkan NIM atau Nama..."
              type="text"
            />
          </div>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400">class</span>
            <select className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-lg focus:ring-2 focus:ring-[#1c74e9] focus:outline-none text-sm appearance-none cursor-pointer">
              <option>Semua Kelas</option>
              <option>TI-1A</option>
              <option>TI-1B</option>
              <option>TI-2A</option>
              <option>TI-2B</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">NIM</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Nama Siswa</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Kelas</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Total Terlambat</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_STUDENTS.map((student) => (
                <tr key={student.nim} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-mono text-slate-500">{student.nim}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded-full bg-[#1c74e9]/20 flex items-center justify-center text-[#1c74e9] font-bold text-xs">
                        {student.nama.split(" ").map(w => w[0]).join("").slice(0, 2)}
                      </div>
                      <span className="text-sm font-medium">{student.nama}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium">{student.kelas}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold
                      ${student.total_late >= 5 ? "bg-rose-100 text-rose-600" :
                        student.total_late >= 3 ? "bg-amber-100 text-amber-600" :
                        "bg-slate-100 text-slate-600"}`}
                    >
                      {student.total_late} Kali
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    {student.flagged ? (
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-50 text-red-600 rounded-md text-xs font-bold">
                        <span className="material-symbols-outlined text-sm">flag</span>
                        Flagged
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-50 text-green-600 rounded-md text-xs font-bold">
                        <span className="material-symbols-outlined text-sm">check_circle</span>
                        Normal
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 hover:bg-[#1c74e9]/10 rounded-lg transition-colors text-slate-400 hover:text-[#1c74e9] cursor-pointer" title="Edit">
                        <span className="material-symbols-outlined text-lg">edit</span>
                      </button>
                      <button className="p-1.5 hover:bg-red-50 rounded-lg transition-colors text-slate-400 hover:text-red-500 cursor-pointer" title="Hapus">
                        <span className="material-symbols-outlined text-lg">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between">
          <p className="text-sm text-slate-500">Menampilkan 1 sampai 8 dari 156 data</p>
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
    </>
  );
}
