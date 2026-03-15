"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";

function SuccessContent() {
  const [countdown, setCountdown] = useState(5);
  const router = useRouter();
  const searchParams = useSearchParams();

  const nim = searchParams.get("nim") || "0012345678";
  const reason = searchParams.get("reason") || "Bangun Kesiangan";

  const now = new Date();
  const dateStr = now.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const timeStr = now.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          router.push("/kiosk");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [router]);

  return (
    <div className="bg-[#f6f7f8] min-h-screen flex flex-col items-center justify-center px-4 py-12">
      {/* Success Animation */}
      <div className="animate-scale-in mb-8">
        <div className="size-32 rounded-full bg-green-100 flex items-center justify-center">
          <svg className="size-20" viewBox="0 0 52 52">
            <circle className="fill-none stroke-green-500 stroke-[3]" cx="26" cy="26" r="24" />
            <path
              className="fill-none stroke-green-500 stroke-[4] animate-check-draw"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M14 27l7 7 16-16"
            />
          </svg>
        </div>
      </div>

      <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-2 text-center animate-fade-in-up">
        Data Berhasil Disimpan!
      </h1>
      <p className="text-xl text-slate-500 font-medium mb-10 text-center animate-fade-in-up">
        Slip izin masuk kelas sedang dicetak...
      </p>

      {/* Slip Preview */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden animate-fade-in-up">
        <div className="bg-[#1c74e9] p-6 text-center">
          <span className="material-symbols-outlined text-white text-4xl mb-2">description</span>
          <h2 className="text-white text-xl font-bold">SURAT IZIN MASUK KELAS</h2>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex justify-between items-center py-3 border-b border-dashed border-slate-200">
            <span className="text-slate-500 font-medium text-sm">NIM</span>
            <span className="font-bold text-lg">{nim}</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-dashed border-slate-200">
            <span className="text-slate-500 font-medium text-sm">Nama</span>
            <span className="font-bold text-lg">Budi Santoso</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-dashed border-slate-200">
            <span className="text-slate-500 font-medium text-sm">Waktu</span>
            <span className="font-bold">{dateStr} | {timeStr} WIB</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-dashed border-slate-200">
            <span className="text-slate-500 font-medium text-sm">Alasan</span>
            <span className="font-bold text-[#1c74e9]">{reason}</span>
          </div>
        </div>
        <div className="bg-slate-50 px-6 py-4 text-center">
          <p className="text-sm text-slate-500 font-medium">
            ⚠️ Harap serahkan slip ini ke Guru Pengajar.
          </p>
        </div>
      </div>

      {/* Countdown */}
      <div className="mt-10 text-center animate-fade-in-up">
        <div className="inline-flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-sm border border-slate-200">
          <span className="material-symbols-outlined text-[#1c74e9] animate-spin">progress_activity</span>
          <span className="text-slate-600 font-medium">
            Kembali ke halaman utama dalam <strong className="text-[#1c74e9]">{countdown}</strong> detik
          </span>
        </div>
        <div className="mt-4">
          <button
            onClick={() => router.push("/kiosk")}
            className="text-[#1c74e9] font-bold hover:underline cursor-pointer"
          >
            Kembali sekarang →
          </button>
        </div>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#f6f7f8] flex items-center justify-center">
        <span className="material-symbols-outlined text-[#1c74e9] text-5xl animate-spin">progress_activity</span>
      </div>
    }>
      <SuccessContent />
    </Suspense>
  );
}
