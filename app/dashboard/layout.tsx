"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: "dashboard" },
  { href: "/dashboard/logs", label: "Data Keterlambatan", icon: "schedule" },
  { href: "/dashboard/students", label: "Data Siswa", icon: "group" },
  { href: "/dashboard/settings", label: "Pengaturan", icon: "settings" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-[#f6f7f8]">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-slate-200 flex flex-col fixed h-full z-20">
        {/* Logo */}
        <div className="p-6 flex items-center gap-3">
          <div className="bg-[#1c74e9] p-2.5 rounded-xl text-white">
            <span className="material-symbols-outlined text-2xl">school</span>
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900">SIKAMURI</h2>
            <p className="text-xs text-slate-400 font-medium">Keterlambatan Murid</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 mt-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors
                  ${isActive
                    ? "bg-[#1c74e9]/10 text-[#1c74e9] font-semibold"
                    : "text-slate-600 hover:bg-slate-100"
                  }`}
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                <span className="text-sm">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* User Profile */}
        <div className="p-6 border-t border-slate-200">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-full bg-[#1c74e9]/20 flex items-center justify-center text-[#1c74e9] font-bold text-sm">
              BS
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold truncate">Budi Santoso, S.Pd.</p>
              <p className="text-xs text-slate-500 truncate">Guru Piket</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-72 flex flex-col min-h-screen">
        {/* Top Navbar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative w-full max-w-md">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl">
                search
              </span>
              <input
                className="w-full bg-slate-100 border-none rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-[#1c74e9] focus:outline-none text-sm"
                placeholder="Cari data siswa..."
                type="text"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg relative cursor-pointer">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg cursor-pointer">
              <span className="material-symbols-outlined">calendar_today</span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 p-8">{children}</div>
      </main>
    </div>
  );
}
