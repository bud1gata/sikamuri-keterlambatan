"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";

export default function KioskPage() {
  const [nim, setNim] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const router = useRouter();

  const handleKeyPress = useCallback((key: string) => {
    if (nim.length < 10) {
      setNim((prev) => prev + key);
    }
  }, [nim]);

  const handleBackspace = useCallback(() => {
    setNim((prev) => prev.slice(0, -1));
  }, []);

  const handleClear = useCallback(() => {
    setNim("");
  }, []);

  const handleSearch = useCallback(() => {
    if (nim.length < 3) return;
    setIsSearching(true);
    // Simulate API call
    setTimeout(() => {
      setIsSearching(false);
      router.push(`/kiosk/reason?nim=${nim}`);
    }, 800);
  }, [nim, router]);

  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

  return (
    <div className="bg-[#f6f7f8] min-h-screen flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8 md:py-12">
        <div className="w-full max-w-2xl bg-white shadow-xl rounded-2xl p-8 md:p-12 border border-slate-200">
          {/* Header */}
          <header className="text-center mb-10">
            <div className="inline-flex items-center justify-center p-4 bg-[#1c74e9]/10 rounded-full mb-6">
              <span className="material-symbols-outlined text-[#1c74e9] text-5xl">school</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 mb-2">
              Sistem Keterlambatan Siswa
            </h1>
            <p className="text-xl text-slate-500 font-medium">
              Silakan masukkan Nomor Induk Murid (NIM) Anda
            </p>
          </header>

          <div className="space-y-8">
            {/* NIM Input Display */}
            <div className="relative group">
              <label className="block text-sm font-bold uppercase tracking-wider text-slate-400 mb-2 px-1">
                NIM (Nomor Induk Murid)
              </label>
              <div className="w-full h-24 flex items-center justify-center text-4xl md:text-5xl font-bold rounded-xl border-4 border-slate-200 bg-slate-50 transition-all focus-within:border-[#1c74e9]">
                {nim ? (
                  <span className="tracking-[0.3em]">{nim}</span>
                ) : (
                  <span className="text-slate-300 tracking-[0.3em]">0000000000</span>
                )}
              </div>
            </div>

            {/* Numpad */}
            <div className="grid grid-cols-3 gap-4 md:gap-6 max-w-md mx-auto">
              {keys.map((key) => (
                <button
                  key={key}
                  onClick={() => handleKeyPress(key)}
                  className="h-20 md:h-24 bg-white border-2 border-slate-200 rounded-xl flex items-center justify-center text-3xl font-bold hover:bg-slate-50 active:scale-95 transition-all shadow-sm cursor-pointer"
                >
                  {key}
                </button>
              ))}
              {/* Clear */}
              <button
                onClick={handleClear}
                className="h-20 md:h-24 bg-slate-100 border-2 border-slate-200 rounded-xl flex items-center justify-center text-2xl font-bold text-red-500 hover:bg-red-50 active:scale-95 transition-all shadow-sm cursor-pointer"
              >
                <span className="material-symbols-outlined text-4xl">close</span>
              </button>
              {/* 0 */}
              <button
                onClick={() => handleKeyPress("0")}
                className="h-20 md:h-24 bg-white border-2 border-slate-200 rounded-xl flex items-center justify-center text-3xl font-bold hover:bg-slate-50 active:scale-95 transition-all shadow-sm cursor-pointer"
              >
                0
              </button>
              {/* Backspace */}
              <button
                onClick={handleBackspace}
                className="h-20 md:h-24 bg-slate-100 border-2 border-slate-200 rounded-xl flex items-center justify-center text-2xl font-bold text-slate-600 hover:bg-slate-50 active:scale-95 transition-all shadow-sm cursor-pointer"
              >
                <span className="material-symbols-outlined text-4xl">backspace</span>
              </button>
            </div>

            {/* Search Button */}
            <div className="pt-6">
              <button
                onClick={handleSearch}
                disabled={nim.length < 3 || isSearching}
                className="w-full bg-[#1c74e9] hover:bg-[#1c74e9]/90 disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-3xl font-black py-8 rounded-xl shadow-lg shadow-[#1c74e9]/25 transition-all active:scale-[0.98] flex items-center justify-center gap-4 cursor-pointer"
              >
                {isSearching ? (
                  <>
                    <span className="material-symbols-outlined text-4xl animate-spin">progress_activity</span>
                    MENCARI...
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-4xl">search</span>
                    CARI SISWA
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-slate-400">
          <p className="text-lg font-medium">Harap hubungi guru piket jika menemui kendala teknis.</p>
          <div className="mt-4 flex items-center justify-center gap-6">
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined text-xl">language</span>
              <span>Bahasa Indonesia</span>
            </span>
          </div>
        </footer>
      </div>

      {/* Background Pattern */}
      <div className="fixed inset-0 pointer-events-none -z-10 opacity-[0.03] overflow-hidden">
        <svg className="absolute top-0 right-0 w-1/2 h-1/2 translate-x-1/4 -translate-y-1/4" fill="currentColor" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" />
        </svg>
        <svg className="absolute bottom-0 left-0 w-1/3 h-1/3 -translate-x-1/4 translate-y-1/4 text-[#1c74e9]" fill="currentColor" viewBox="0 0 100 100">
          <rect height="80" rx="20" width="80" x="10" y="10" />
        </svg>
      </div>
    </div>
  );
}
