"use client";

import { useState, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";

const REASONS = [
  {
    id: "kesiangan",
    label: "Bangun Kesiangan",
    description: "Lupa menyetel alarm atau tidur terlalu larut.",
    icon: "alarm_off",
    colorBg: "bg-orange-100",
    colorText: "text-orange-600",
  },
  {
    id: "transportasi",
    label: "Transportasi",
    description: "Bus terlambat, angkutan umum mogok, atau macet.",
    icon: "directions_bus",
    colorBg: "bg-blue-100",
    colorText: "text-blue-600",
  },
  {
    id: "ban_bocor",
    label: "Ban Bocor",
    description: "Kendaraan pribadi mengalami kendala teknis.",
    icon: "build",
    colorBg: "bg-red-100",
    colorText: "text-red-600",
  },
  {
    id: "hujan",
    label: "Hujan",
    description: "Terhambat karena hujan deras atau banjir.",
    icon: "cloudy_snowing",
    colorBg: "bg-cyan-100",
    colorText: "text-cyan-600",
  },
  {
    id: "lainnya",
    label: "Lainnya",
    description: "Urusan mendesak atau alasan pribadi lainnya.",
    icon: "more_horiz",
    colorBg: "bg-[#1c74e9]",
    colorText: "text-white",
  },
];

// Mock student data
const MOCK_STUDENT = {
  nama: "Budi Santoso",
  kelas: "XI-IPA 1",
  nim: "0012345678",
};

function ReasonContent() {
  const [selectedReason, setSelectedReason] = useState<string | null>(null);
  const [customReason, setCustomReason] = useState("");
  const [isPrinting, setIsPrinting] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const nim = searchParams.get("nim") || MOCK_STUDENT.nim;

  const now = new Date();
  const timeStr = now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
  const lateMinutes = Math.max(0, (now.getHours() * 60 + now.getMinutes()) - (7 * 60 + 15));

  const handlePrint = useCallback(() => {
    if (!selectedReason) return;
    setIsPrinting(true);
    const reason = selectedReason === "lainnya" ? customReason || "Lainnya" : REASONS.find(r => r.id === selectedReason)?.label || "";
    setTimeout(() => {
      router.push(`/kiosk/success?nim=${nim}&reason=${encodeURIComponent(reason)}`);
    }, 1200);
  }, [selectedReason, customReason, nim, router]);

  return (
    <div className="bg-[#f6f7f8] min-h-screen">
      <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          {/* Top Navigation Bar */}
          <header className="flex items-center justify-between whitespace-nowrap border-b border-[#1c74e9]/10 bg-white px-6 md:px-20 py-4">
            <div className="flex items-center gap-4 text-[#1c74e9]">
              <div className="size-8 flex items-center justify-center bg-[#1c74e9]/10 rounded-lg">
                <span className="material-symbols-outlined text-[#1c74e9] text-2xl">school</span>
              </div>
              <h2 className="text-slate-900 text-xl font-bold leading-tight tracking-tight">Kiosk Presensi</h2>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden md:flex flex-col items-end">
                <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Status Mesin</span>
                <span className="text-sm font-bold text-green-600 flex items-center gap-1">
                  <span className="size-2 bg-green-600 rounded-full animate-pulse-dot" />
                  Online
                </span>
              </div>
              <button
                onClick={() => router.push("/kiosk")}
                className="flex items-center justify-center rounded-full size-12 bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined">arrow_back</span>
              </button>
            </div>
          </header>

          <main className="flex flex-1 justify-center py-8 px-4 md:px-10 lg:px-40">
            <div className="flex flex-col max-w-[1024px] flex-1">
              {/* Student Info Section */}
              <div className="flex flex-wrap justify-between items-end gap-4 p-6 bg-white rounded-xl shadow-sm border border-[#1c74e9]/5">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#1c74e9]">waving_hand</span>
                    <p className="text-slate-500 text-lg font-medium">Selamat Datang,</p>
                  </div>
                  <h1 className="text-slate-900 text-4xl md:text-5xl font-black leading-tight tracking-tight">
                    {MOCK_STUDENT.nama}
                  </h1>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="bg-[#1c74e9]/10 text-[#1c74e9] px-3 py-1 rounded-full text-sm font-bold tracking-wide">
                      {MOCK_STUDENT.kelas}
                    </span>
                    <span className="text-slate-400">•</span>
                    <span className="text-slate-500 text-sm font-medium">NIM: {nim}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-slate-400 text-sm font-medium uppercase tracking-widest">Waktu Kedatangan</p>
                  <p className="text-slate-900 text-3xl font-bold">{timeStr} WIB</p>
                  {lateMinutes > 0 && (
                    <p className="text-red-500 text-sm font-bold">+{lateMinutes} Menit Terlambat</p>
                  )}
                </div>
              </div>

              {/* Section Title */}
              <div className="px-4 pb-4 pt-10">
                <h2 className="text-slate-900 text-2xl font-bold leading-tight flex items-center gap-3">
                  <span className="material-symbols-outlined text-[#1c74e9]">assignment_late</span>
                  Pilih Alasan Keterlambatan
                </h2>
                <p className="text-slate-500 mt-1">
                  Silakan pilih salah satu alasan di bawah ini untuk mencetak slip izin masuk kelas.
                </p>
              </div>

              {/* Reasons Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
                {REASONS.map((reason) => {
                  const isSelected = selectedReason === reason.id;
                  return (
                    <button
                      key={reason.id}
                      onClick={() => setSelectedReason(reason.id)}
                      className={`group relative flex flex-col gap-4 rounded-xl border-2 p-6 shadow-md transition-all text-left overflow-hidden cursor-pointer
                        ${isSelected
                          ? "border-[#1c74e9] bg-[#1c74e9]/5"
                          : "border-transparent bg-white hover:border-[#1c74e9] hover:shadow-lg"
                        }`}
                    >
                      {isSelected && (
                        <div className="absolute top-0 right-0 p-2">
                          <span className="material-symbols-outlined text-[#1c74e9] text-2xl">check_circle</span>
                        </div>
                      )}
                      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <span className="material-symbols-outlined text-[80px]">{reason.icon}</span>
                      </div>
                      <div className={`size-14 rounded-lg ${reason.id === "lainnya" && isSelected ? "bg-[#1c74e9] text-white" : reason.colorBg + " " + reason.colorText} flex items-center justify-center`}>
                        <span className="material-symbols-outlined text-3xl">{reason.icon}</span>
                      </div>
                      <div>
                        <p className="text-slate-900 text-xl font-bold leading-tight">{reason.label}</p>
                        <p className="text-slate-500 text-sm mt-1">{reason.description}</p>
                      </div>
                    </button>
                  );
                })}

                {/* Custom Input (visible when "Lainnya" is selected) */}
                {selectedReason === "lainnya" && (
                  <div className="flex flex-col gap-2 p-1 animate-fade-in-up">
                    <label className="text-sm font-semibold text-slate-700">Tuliskan alasan Anda:</label>
                    <textarea
                      value={customReason}
                      onChange={(e) => setCustomReason(e.target.value)}
                      className="w-full rounded-lg border-[#1c74e9]/20 border-2 bg-white focus:border-[#1c74e9] focus:ring-[#1c74e9] text-sm p-3 h-28 focus:outline-none"
                      placeholder="Contoh: Mengantar orang tua ke dokter..."
                    />
                  </div>
                )}
              </div>

              {/* Action Footer */}
              <div className="flex flex-col md:flex-row items-center gap-4 px-4 py-10 mt-6 border-t border-[#1c74e9]/10">
                <button
                  onClick={handlePrint}
                  disabled={!selectedReason || isPrinting}
                  className="flex min-w-[200px] items-center justify-center rounded-xl h-16 px-8 bg-[#1c74e9] text-white hover:bg-[#1c74e9]/90 disabled:bg-slate-300 disabled:cursor-not-allowed transition-all shadow-lg shadow-[#1c74e9]/30 gap-3 text-lg font-bold tracking-wide flex-1 md:flex-none cursor-pointer"
                >
                  {isPrinting ? (
                    <>
                      <span className="material-symbols-outlined text-2xl animate-spin">progress_activity</span>
                      <span>Mencetak...</span>
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-2xl">print</span>
                      <span>Cetak Slip Izin</span>
                    </>
                  )}
                </button>
                <div className="md:ml-auto flex items-center gap-2 text-green-600 font-bold bg-green-50 px-4 py-2 rounded-lg">
                  <span className="material-symbols-outlined">check_circle</span>
                  <span>Printer Siap</span>
                </div>
              </div>

              {/* Quick Help */}
              <div className="px-4 pb-12">
                <div className="bg-[#1c74e9]/5 p-4 rounded-lg border border-[#1c74e9]/10 flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#1c74e9]">info</span>
                  <p className="text-sm text-slate-600">
                    <strong>Butuh bantuan?</strong> Silakan hubungi petugas piket di meja resepsionis jika Anda mengalami kesulitan dalam menggunakan mesin kiosk ini.
                  </p>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default function ReasonPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#f6f7f8] flex items-center justify-center">
        <span className="material-symbols-outlined text-[#1c74e9] text-5xl animate-spin">progress_activity</span>
      </div>
    }>
      <ReasonContent />
    </Suspense>
  );
}
