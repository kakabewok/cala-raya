"use client";

import { Home, Grid3X3, Film, Plus, HelpCircle } from "lucide-react";
import { CONTACT_PERSON } from "@/data/data";

interface BottomNavProps {
  activeTab: "grid" | "reels" | "tagged";
  onTabChange: (tab: "grid" | "reels" | "tagged") => void;
  onHomeClick?: () => void;
  onInfoClick?: () => void;
}

export default function BottomNav({
  activeTab,
  onTabChange,
  onHomeClick,
  onInfoClick,
}: BottomNavProps) {
  const waUrl = `https://wa.me/${CONTACT_PERSON}?text=${encodeURIComponent(
    "Halo Calaraya, aku mau konsul projek Undangan Digital atau Website."
  )}`;

  const handleHome = () => {
    if (onHomeClick) {
      onHomeClick();
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleInfo = () => {
    if (onInfoClick) {
      onInfoClick();
    } else {
      const el = document.getElementById("harga-section") || document.getElementById("faq-section");
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white/95 dark:bg-stone-950/95 backdrop-blur-md border-t border-stone-200/80 dark:border-stone-800/80 pb-safe transition-colors shadow-lg"
      aria-label="Navigasi Utama Mobile"
    >
      <div className="flex items-center justify-around h-13 max-w-lg mx-auto px-2">
        {/* 1. Home / Profile */}
        <button
          onClick={handleHome}
          type="button"
          className="flex flex-col items-center justify-center w-12 h-12 rounded-xl text-stone-700 dark:text-stone-300 hover:text-[#B8943E] dark:hover:text-[#B8943E] active:scale-90 transition-transform cursor-pointer"
          aria-label="Beranda Profil"
        >
          <Home className="w-6 h-6 stroke-[1.8]" />
        </button>

        {/* 2. Grid (Koleksi) */}
        <button
          onClick={() => onTabChange("grid")}
          type="button"
          className={`flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all cursor-pointer active:scale-90 ${activeTab === "grid"
            ? "text-stone-900 dark:text-stone-100 font-semibold"
            : "text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100"
            }`}
          aria-label="Koleksi Tema"
        >
          <Grid3X3
            className={`w-6 h-6 ${activeTab === "grid" ? "stroke-[2.5]" : "stroke-[1.8]"
              }`}
          />
        </button>

        {/* 3. Center CTA "+" (Pesan / Konsultasi with Instagram Signature Gradient) */}
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative -top-2 flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white shadow-lg shadow-[#dc2743]/30 active:scale-90 hover:scale-105 transition-all cursor-pointer ring-3 ring-white dark:ring-stone-950"
          aria-label="Pesan atau Konsultasi via WhatsApp"
          title="Pesan / Konsultasi"
        >
          <Plus className="w-6 h-6 stroke-[2.5]" />
        </a>

        {/* 4. Reels (Portfolio) */}
        <button
          onClick={() => onTabChange("reels")}
          type="button"
          className={`flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all cursor-pointer active:scale-90 ${activeTab === "reels"
            ? "text-stone-900 dark:text-stone-100 font-semibold"
            : "text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100"
            }`}
          aria-label="Portofolio Reels"
        >
          <Film
            className={`w-6 h-6 ${activeTab === "reels" ? "stroke-[2.5]" : "stroke-[1.8]"
              }`}
          />
        </button>

        {/* 5. Info / FAQ */}
        <button
          onClick={handleInfo}
          type="button"
          className="flex flex-col items-center justify-center w-12 h-12 rounded-xl text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 active:scale-90 transition-transform cursor-pointer"
          aria-label="Harga & FAQ"
        >
          <HelpCircle className="w-6 h-6 stroke-[1.8]" />
        </button>
      </div>
    </nav>
  );
}
