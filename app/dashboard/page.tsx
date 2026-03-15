const STATS = [
  {
    label: "Terlambat Hari Ini",
    value: "12 Siswa",
    icon: "schedule",
    iconBg: "bg-[#1c74e9]/10",
    iconColor: "text-[#1c74e9]",
    badge: "+2% today",
    badgeBg: "bg-emerald-50 text-emerald-500",
  },
  {
    label: "Trend vs Kemarin",
    value: "+5% Increase",
    icon: "trending_up",
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-500",
    badge: "-3.2% vs avg",
    badgeBg: "bg-rose-50 text-rose-500",
  },
  {
    label: "Siswa dengan 3+ Flags",
    value: "8 Siswa",
    icon: "flag",
    iconBg: "bg-rose-500/10",
    iconColor: "text-rose-500",
    badge: "+1 new",
    badgeBg: "bg-emerald-50 text-emerald-500",
  },
];

const TOP_STUDENTS = [
  { initials: "AB", name: "Aditya Bagus", class: "XII-IPA-1", freq: 12, freqBg: "bg-rose-100 text-rose-600", avg: "15 Menit" },
  { initials: "CD", name: "Citra Dewi", class: "XI-IPS-2", freq: 9, freqBg: "bg-amber-100 text-amber-600", avg: "8 Menit" },
  { initials: "FP", name: "Fajar Putra", class: "X-IPA-4", freq: 7, freqBg: "bg-amber-100 text-amber-600", avg: "22 Menit" },
  { initials: "GK", name: "Gilang Kurnia", class: "XII-IPA-2", freq: 6, freqBg: "bg-blue-100 text-blue-600", avg: "5 Menit" },
  { initials: "LM", name: "Lina Marlina", class: "XI-IPA-3", freq: 5, freqBg: "bg-blue-100 text-blue-600", avg: "10 Menit" },
];

export default function DashboardPage() {
  return (
    <>
      {/* Welcome */}
      <div className="mb-8">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Dashboard Overview</h1>
        <p className="text-slate-500 mt-1 font-medium">Tahun Akademik 2025/2026 • Selamat datang, Guru.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {STATS.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2 ${stat.iconBg} ${stat.iconColor} rounded-lg`}>
                <span className="material-symbols-outlined">{stat.icon}</span>
              </div>
              <span className={`${stat.badgeBg} px-2 py-1 rounded text-xs font-bold`}>
                {stat.badge}
              </span>
            </div>
            <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">{stat.label}</p>
            <p className="text-3xl font-bold mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Top Students Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">Top 5 Siswa Terlambat Bulan Ini</h3>
          <button className="text-[#1c74e9] text-sm font-semibold hover:underline cursor-pointer">Lihat Semua</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Nama Siswa</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Kelas</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Frekuensi</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Rata-rata Delay</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {TOP_STUDENTS.map((student) => (
                <tr key={student.initials} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded-full bg-[#1c74e9]/20 flex items-center justify-center text-[#1c74e9] font-bold text-xs">
                        {student.initials}
                      </div>
                      <span className="font-semibold text-sm">{student.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium">{student.class}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`${student.freqBg} px-3 py-1 rounded-full text-xs font-bold`}>
                      {student.freq} Kali
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{student.avg}</td>
                  <td className="px-6 py-4">
                    <button className="p-1 hover:bg-slate-200 rounded transition-colors text-slate-400 cursor-pointer">
                      <span className="material-symbols-outlined">more_horiz</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
