"use client";

import { useEffect, useCallback } from "react";
import Image from "next/image";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Send,
  BadgeCheck,
  Film,
  Sparkles,
} from "lucide-react";
import { CONTACT_PERSON } from "@/data/data";
import { PortfolioReel } from "@/types/instagram";
import ActionBar from "../shared/ActionBar";

interface ReelModalProps {
  reels: PortfolioReel[];
  selectedIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function ReelModal({
  reels,
  selectedIndex,
  onClose,
  onNavigate,
}: ReelModalProps) {
  const isOpen = selectedIndex !== null;
  const reel = selectedIndex !== null ? reels[selectedIndex] : null;

  const handlePrev = useCallback(() => {
    if (selectedIndex !== null) {
      const prev = (selectedIndex - 1 + reels.length) % reels.length;
      onNavigate(prev);
    }
  }, [selectedIndex, reels.length, onNavigate]);

  const handleNext = useCallback(() => {
    if (selectedIndex !== null) {
      const next = (selectedIndex + 1) % reels.length;
      onNavigate(next);
    }
  }, [selectedIndex, reels.length, onNavigate]);

  // Handle ESC and keyboard arrow keys
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const scrollY = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.overflow = "";
      window.scrollTo(0, scrollY);
    };
  }, [isOpen, onClose, handlePrev, handleNext]);

  if (!isOpen || !reel) return null;

  const isWebsite = reel.product === "Website";
  const waOrderUrl = `https://wa.me/${CONTACT_PERSON}?text=${encodeURIComponent(
    `Halo admin Calaraya, aku mau liat "${reel.title}" (${reel.type}). Boleh tanya tanya soal pembuatan web ini?`
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 select-none"
      role="dialog"
      aria-modal="true"
      aria-label={`Detail Reel: ${reel.title}`}
    >
      {/* Close button (desktop) */}
      <button
        onClick={onClose}
        type="button"
        className="hidden md:flex absolute top-4 right-4 z-50 p-2 text-white/80 hover:text-white rounded-full bg-white/10 hover:bg-white/20 transition-all cursor-pointer"
        aria-label="Tutup pratinjau"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Prev arrow (desktop) */}
      <button
        onClick={handlePrev}
        type="button"
        className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-50 p-2 text-white/80 hover:text-white rounded-full bg-white/10 hover:bg-white/20 transition-all cursor-pointer"
        aria-label="Karya sebelumnya"
      >
        <ChevronLeft className="w-7 h-7" />
      </button>

      {/* Next arrow (desktop) */}
      <button
        onClick={handleNext}
        type="button"
        className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-50 p-2 text-white/80 hover:text-white rounded-full bg-white/10 hover:bg-white/20 transition-all cursor-pointer"
        aria-label="Karya selanjutnya"
      >
        <ChevronRight className="w-7 h-7" />
      </button>

      {/* Modal Dialog Content Container */}
      <div
        className="relative w-full h-full md:h-auto md:max-h-[90vh] md:max-w-4xl bg-white dark:bg-stone-900 md:rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Top Header */}
        <div className="flex md:hidden items-center justify-between px-4 h-13 border-b border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 shrink-0">
          <button
            onClick={onClose}
            type="button"
            className="flex items-center gap-2 text-stone-800 dark:text-stone-200 active:scale-95 cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
            <span className="font-semibold text-sm">Kembali</span>
          </button>

          <span className="font-semibold text-sm text-stone-900 dark:text-stone-100 flex items-center gap-1.5">
            <Film className="w-4 h-4 text-[#0095F6]" />
            <span>Portofolio Reel</span>
          </span>

          <div className="w-12 text-right text-xs font-semibold text-[#0095F6]">
            {selectedIndex + 1}/{reels.length}
          </div>
        </div>

        {/* Left Side: Preview Image (60% desktop) */}
        <div className="relative w-full md:w-[58%] h-[40vh] sm:h-[48vh] md:h-auto min-h-[300px] md:min-h-[560px] bg-stone-950 flex items-center justify-center overflow-hidden shrink-0">
          <Image
            src={reel.image}
            alt={reel.title}
            fill
            sizes="(max-width: 768px) 100vw, 550px"
            priority
            className="object-cover object-top"
          />

          {/* Type Badge */}
          {/* <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1.5 shadow-md border border-white/10 text-white">
            <Film className="w-3.5 h-3.5 text-[#0095F6]" />
            <span className="text-[10px] font-bold uppercase tracking-wider">
              {reel.type}
            </span>
          </div> */}

          {/* Quick External Link */}
          <a
            href={reel.url}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-4 right-4 bg-black/70 hover:bg-black/90 backdrop-blur-md text-white px-3.5 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 shadow-lg active:scale-95 transition-all"
          >
            <span>{isWebsite ? "Kunjungi Web" : "Buka Undangan"}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Right Side: Details Pane */}
        <div className="flex-1 flex flex-col justify-between p-4 sm:p-6 bg-white dark:bg-stone-900 overflow-y-auto">
          <div className="flex flex-col gap-4">
            {/* Header info */}
            <div className="flex items-center justify-between pb-3 border-b border-stone-200 dark:border-stone-800">
              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9 rounded-full overflow-hidden p-[1px] bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888]">
                  <div className="relative w-full h-full rounded-full overflow-hidden bg-white dark:bg-stone-900">
                    <Image
                      src="https://res.cloudinary.com/dk16ng09n/image/upload/v1766687461/personal/web-porto/ChatGPT_Image_Dec_26_2025_01_29_22_AM_os33rl.webp"
                      alt="Calaraya Logo"
                      fill
                      sizes="36px"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1">
                    <span className="font-semibold text-sm text-stone-900 dark:text-stone-100">
                      calarayaproject
                    </span>
                    <BadgeCheck className="w-3.5 h-3.5 text-[#0095F6] fill-[#0095F6]" />
                  </div>
                  <span className="text-xs text-stone-500 dark:text-stone-400">
                    {reel.product}
                  </span>
                </div>
              </div>

              <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-[#0095F6]/10 text-[#0095F6] border border-[#0095F6]/20">
                {reel.type}
              </span>
            </div>

            {/* Reel Title */}
            <div>
              <h2 className="font-playfair text-2xl font-bold text-stone-900 dark:text-stone-100 mb-1">
                {reel.title}
              </h2>
              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                Project yang telah diselesaikan oleh tim Calaraya.
              </p>
            </div>

            {/* Features description (if website) */}
            {reel.description && (
              <div>
                <p className="text-xs font-semibold text-stone-500 dark:text-stone-400 uppercase tracking-wider mb-2">
                  Fitur Project:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {reel.description.split(" - ").map((f, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 text-xs font-medium border border-stone-200/60 dark:border-stone-700/60"
                    >
                      {/* <Sparkles className="w-3 h-3 text-[#0095F6]" /> */}
                      <span>{f.trim()}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Quality badge note */}
            <div className="text-xs text-stone-500 dark:text-stone-400 space-y-1 bg-stone-50 dark:bg-stone-800/50 p-3 rounded-xl border border-stone-100 dark:border-stone-800">
              <p>* Tampilan responsif optimal di semua tipe smartphone</p>
              <p>* Kecepatan akses tinggi &amp; ramah kuota pengunjung</p>
              <p>* Dilengkapi sertifikat keamanan SSL &amp; domain resmi</p>
            </div>
          </div>

          {/* Action Row & CTAs */}
          <div className="pt-4 mt-4 border-t border-stone-200 dark:border-stone-800 flex flex-col gap-3">
            <ActionBar
              shareUrl={reel.url}
              shareTitle={`Portofolio Calaraya: ${reel.title}`}
            />

            <div className="flex gap-2">
              <a
                href={reel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-md shadow-[#0095F6]/20 active:scale-98 transition-all cursor-pointer"
              >
                <span>{isWebsite ? "Kunjungi Website" : "Buka Undangan"}</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <a
                href={waOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 text-sm font-semibold flex items-center justify-center gap-1.5 active:scale-98 transition-all cursor-pointer"
                title="Pesan konsep seperti ini via WhatsApp"
              >
                <Send className="w-4 h-4 -rotate-12" />
                <span className="hidden sm:inline">Kirim Pesan</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
