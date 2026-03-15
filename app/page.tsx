import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f6f7f8] flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none -z-10 opacity-[0.03] overflow-hidden">
        <svg className="absolute top-0 right-0 w-[600px] h-[600px] translate-x-1/4 -translate-y-1/4" fill="currentColor" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" />
        </svg>
        <svg className="absolute bottom-0 left-0 w-[400px] h-[400px] -translate-x-1/4 translate-y-1/4 text-[#1c74e9]" fill="currentColor" viewBox="0 0 100 100">
          <rect height="80" rx="20" width="80" x="10" y="10" />
        </svg>
      </div>

      {/* Header */}
      <div className="text-center mb-16 animate-fade-in-up">
        <div className="inline-flex items-center justify-center p-5 bg-[#1c74e9]/10 rounded-2xl mb-8">
          <span className="material-symbols-outlined text-[#1c74e9] text-6xl">school</span>
        </div>
        <h1 className="text-5xl md:text-6xl font-black tracking-tight text-slate-900 mb-4">
          SIKAMURI
        </h1>
        <p className="text-xl text-slate-500 font-medium max-w-lg mx-auto">
          Sistem Keterlambatan Murid — Pencatatan & Monitoring Keterlambatan Siswa Secara Real-time
        </p>
      </div>

      {/* Mode Selection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl w-full">
        {/* Kiosk Mode */}
        <Link
          href="/kiosk"
          className="group relative bg-white rounded-2xl p-10 shadow-lg border-2 border-transparent hover:border-[#1c74e9] hover:shadow-2xl hover:shadow-[#1c74e9]/10 transition-all duration-300 text-left overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
            <span className="material-symbols-outlined text-[120px]">touch_app</span>
          </div>
          <div className="size-16 rounded-xl bg-[#1c74e9]/10 flex items-center justify-center text-[#1c74e9] mb-6 group-hover:bg-[#1c74e9] group-hover:text-white transition-all duration-300">
            <span className="material-symbols-outlined text-3xl">touch_app</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Mode Kiosk Siswa</h2>
          <p className="text-slate-500 font-medium">
            Input NIM, pilih alasan keterlambatan, dan cetak slip izin masuk kelas.
          </p>
          <div className="mt-6 flex items-center gap-2 text-[#1c74e9] font-bold text-sm">
            <span>Mulai Presensi</span>
            <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform duration-300">arrow_forward</span>
          </div>
        </Link>

        {/* Dashboard Mode */}
        <Link
          href="/login"
          className="group relative bg-white rounded-2xl p-10 shadow-lg border-2 border-transparent hover:border-[#1c74e9] hover:shadow-2xl hover:shadow-[#1c74e9]/10 transition-all duration-300 text-left overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
            <span className="material-symbols-outlined text-[120px]">monitoring</span>
          </div>
          <div className="size-16 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 mb-6 group-hover:bg-amber-500 group-hover:text-white transition-all duration-300">
            <span className="material-symbols-outlined text-3xl">monitoring</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Dashboard Guru</h2>
          <p className="text-slate-500 font-medium">
            Monitoring data keterlambatan, statistik, dan manajemen data siswa.
          </p>
          <div className="mt-6 flex items-center gap-2 text-amber-500 font-bold text-sm">
            <span>Login Dashboard</span>
            <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform duration-300">arrow_forward</span>
          </div>
        </Link>
      </div>

      {/* Footer */}
      <footer className="mt-16 text-center text-slate-400 text-sm">
        <p>© 2026 SIKAMURI — Sistem Keterlambatan Murid</p>
      </footer>
    </div>
  );
}
