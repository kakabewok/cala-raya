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
  Star,
  Check,
} from "lucide-react";
import { allThemes, CONTACT_PERSON } from "@/data/data";
import ActionBar from "../shared/ActionBar";

interface PostModalProps {
  selectedIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function PostModal({
  selectedIndex,
  onClose,
  onNavigate,
}: PostModalProps) {
  const isOpen = selectedIndex !== null;
  const theme = selectedIndex !== null ? allThemes[selectedIndex] : null;

  const handlePrev = useCallback(() => {
    if (selectedIndex !== null) {
      const prev = (selectedIndex - 1 + allThemes.length) % allThemes.length;
      onNavigate(prev);
    }
  }, [selectedIndex, onNavigate]);

  const handleNext = useCallback(() => {
    if (selectedIndex !== null) {
      const next = (selectedIndex + 1) % allThemes.length;
      onNavigate(next);
    }
  }, [selectedIndex, onNavigate]);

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
    // Lock body scroll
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

  // Update hash when opening or changing theme
  useEffect(() => {
    if (theme) {
      const slug = theme.name.toLowerCase().replace(/\s+/g, "-");
      window.history.replaceState(null, "", `#tema-${slug}`);
    } else {
      if (window.location.hash.startsWith("#tema-")) {
        window.history.replaceState(null, "", window.location.pathname);
      }
    }
  }, [theme]);

  if (!isOpen || !theme) return null;

  const waOrderUrl = `https://wa.me/${CONTACT_PERSON}?text=${encodeURIComponent(
    `Halo admin, aku tertarik dengan tema ${theme.name}. Boleh dibantu proses pembuatannya?`
  )}`;

  const isNetflix = theme.name.toLowerCase().includes("netflix");

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-theme-title"
    >
      {/* Close button (top right desktop) */}
      <button
        onClick={onClose}
        type="button"
        className="hidden md:flex absolute top-4 right-4 z-50 p-2 text-white/80 hover:text-white rounded-full bg-white/10 hover:bg-white/20 transition-all cursor-pointer"
        aria-label="Tutup modal"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Prev arrow (desktop) */}
      <button
        onClick={handlePrev}
        type="button"
        className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-50 p-2 text-white/80 hover:text-white rounded-full bg-white/10 hover:bg-white/20 transition-all cursor-pointer"
        aria-label="Tema sebelumnya"
      >
        <ChevronLeft className="w-7 h-7" />
      </button>

      {/* Next arrow (desktop) */}
      <button
        onClick={handleNext}
        type="button"
        className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-50 p-2 text-white/80 hover:text-white rounded-full bg-white/10 hover:bg-white/20 transition-all cursor-pointer"
        aria-label="Tema selanjutnya"
      >
        <ChevronRight className="w-7 h-7" />
      </button>

      {/* Modal Dialog Content Container */}
      <div
        className="relative w-full h-full md:h-auto md:max-h-[90vh] md:max-w-4xl bg-white dark:bg-stone-900 md:rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Top Navigation Header */}
        <div className="flex md:hidden items-center justify-between px-4 h-13 border-b border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 shrink-0">
          <button
            onClick={onClose}
            type="button"
            className="flex items-center gap-2 text-stone-800 dark:text-stone-200 active:scale-95 cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
            <span className="font-semibold text-sm">Kembali</span>
          </button>

          <span className="font-semibold text-sm text-stone-900 dark:text-stone-100">
            Detail Tema
          </span>

          <div className="w-12 text-right text-xs font-semibold text-[#0095F6]">
            {selectedIndex + 1}/{allThemes.length}
          </div>
        </div>

        {/* Left Side: Preview Image (60% desktop) */}
        <div className="relative w-full md:w-[58%] h-[40vh] sm:h-[48vh] md:h-auto min-h-[300px] md:min-h-[560px] bg-stone-950 flex items-center justify-center overflow-hidden shrink-0">
          <Image
            src={theme.image}
            alt={theme.name}
            fill
            sizes="(max-width: 768px) 100vw, 550px"
            priority
            className="object-cover object-top"
          />

          {/* Featured Badge */}
          {isNetflix && (
            <div className="absolute top-4 left-4 bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] px-3 py-1 rounded-full flex items-center gap-1.5 shadow-md text-white">
              <Star className="w-3.5 h-3.5 fill-white text-white" />
              <span className="text-[10px] font-bold uppercase tracking-wider">
                Paling Diminati
              </span>
            </div>
          )}

          {/* Quick Demo Overlay Pill */}
          <a
            href={theme.previewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-4 right-4 bg-black/70 hover:bg-black/90 backdrop-blur-md text-white px-3.5 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 shadow-lg active:scale-95 transition-all"
          >
            <span>Buka Demo</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Right Side: Details Pane (42% desktop) */}
        <div className="flex-1 flex flex-col justify-between p-4 sm:p-6 bg-white dark:bg-stone-900 overflow-y-auto">
          {/* Header row in details */}
          <div className="flex flex-col gap-4">
            {/* Creator / Brand info */}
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
                    Undangan Digital · Wedding
                  </span>
                </div>
              </div>

              {/* Price badge */}
              <div className="text-right">
                <span className="text-xs text-stone-400 block uppercase font-medium">
                  Harga
                </span>
                <span className="font-bold text-[#0095F6] text-base">
                  {theme.price}
                </span>
              </div>
            </div>

            {/* Theme Title & Caption */}
            <div>
              <h2
                id="modal-theme-title"
                className="font-playfair text-2xl font-bold text-stone-900 dark:text-stone-100 mb-1"
              >
                Tema: {theme.name}
              </h2>
              <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                Desain eksklusif dengan tipografi elegan, responsif di HP, dan
                lengkap dengan sistem kelola tamu.
              </p>
            </div>

            {/* Features Chips (Caption) */}
            <div>
              <p className="text-xs font-semibold text-stone-500 dark:text-stone-400 uppercase tracking-wider mb-2">
                Fitur Tema Termasuk:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {theme.features.map((feature, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 text-xs font-medium border border-stone-200/60 dark:border-stone-700/60"
                  >
                    <Check className="w-3 h-3 text-[#0095F6]" />
                    <span>{feature}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Benefits summary list */}
            <div className="text-xs text-stone-500 dark:text-stone-400 space-y-1 bg-stone-50 dark:bg-stone-800/50 p-3 rounded-xl border border-stone-100 dark:border-stone-800">
              <p>⚡ Proses cepat 1 hari kerja</p>
              <p>🔄 Unlimited revisi hingga sesuai keinginan</p>
              <p>♾️ Masa aktif undangan selamanya</p>
              <p>👥 Tanpa batasan jumlah tamu</p>
            </div>
          </div>

          {/* Action Row & CTAs (Sticky bottom) */}
          <div className="pt-4 mt-4 border-t border-stone-200 dark:border-stone-800 flex flex-col gap-3">
            {/* Social Action Bar */}
            <ActionBar
              shareUrl={typeof window !== "undefined" ? window.location.href : ""}
              shareTitle={`Tema Undangan Calaraya: ${theme.name}`}
            />

            {/* Primary Order Button */}
            <div className="flex gap-2">
              <a
                href={waOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-md shadow-[#0095F6]/20 active:scale-98 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4 -rotate-12" />
                <span>Pesan Sekarang</span>
              </a>

              <a
                href={theme.previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 text-sm font-semibold flex items-center justify-center gap-1.5 active:scale-98 transition-all cursor-pointer"
                title="Buka demo di tab baru"
              >
                <ExternalLink className="w-4 h-4" />
                <span className="hidden sm:inline">Demo</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
