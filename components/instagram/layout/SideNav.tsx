"use client";

import Image from "next/image";
import {
  Home,
  Grid3X3,
  Film,
  MessageSquareHeart,
  BadgePercent,
  HelpCircle,
  Send,
} from "lucide-react";
import { CONTACT_PERSON } from "@/data/data";
import ThemeToggle from "../shared/ThemeToggle";

interface SideNavProps {
  activeTab: "grid" | "reels" | "tagged";
  onTabChange: (tab: "grid" | "reels" | "tagged") => void;
  onSectionClick?: (sectionId: string) => void;
}

export default function SideNav({
  activeTab,
  onTabChange,
  onSectionClick,
}: SideNavProps) {
  const waUrl = `https://wa.me/${CONTACT_PERSON}?text=${encodeURIComponent(
    "Halo Calaraya, saya ingin bertanya tentang jasa pembuatan Undangan Digital / Website."
  )}`;

  const scrollTo = (id: string) => {
    if (onSectionClick) {
      onSectionClick(id);
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  return (
    <aside
      className="hidden lg:flex flex-col fixed top-0 left-0 bottom-0 z-40 bg-white dark:bg-stone-950 border-r border-stone-200 dark:border-stone-800 transition-all duration-300 w-[76px] xl:w-[244px] px-3 xl:px-5 py-6 justify-between select-none"
      aria-label="Navigasi Desktop"
    >
      <div className="flex flex-col gap-8">
        {/* Logo / Brand Wordmark */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-3 group text-left cursor-pointer px-2"
          aria-label="Calaraya Home"
        >
          <div className="relative w-9 h-9 rounded-full overflow-hidden p-[1.5px] bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] shrink-0 group-hover:scale-105 transition-transform">
            <div className="relative w-full h-full rounded-full overflow-hidden bg-white dark:bg-stone-950">
              <Image
                src="https://res.cloudinary.com/dk16ng09n/image/upload/v1766687461/personal/web-porto/ChatGPT_Image_Dec_26_2025_01_29_22_AM_os33rl.webp"
                alt="Calaraya Logo"
                fill
                sizes="36px"
                className="object-cover"
                priority
              />
            </div>
          </div>
          <span className="hidden xl:inline font-playfair text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-100 group-hover:text-[#0095F6] transition-colors">
            Calaraya
          </span>
        </button>

        {/* Navigation Items */}
        <nav className="flex flex-col gap-1.5" aria-label="Menu Desktop">
          {/* 1. Beranda */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            type="button"
            className="flex items-center gap-4 px-3 py-3 rounded-xl text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-900 hover:text-stone-900 dark:hover:text-stone-100 transition-colors cursor-pointer group"
          >
            <Home className="w-6 h-6 shrink-0 stroke-[1.8] group-hover:scale-105 transition-transform" />
            <span className="hidden xl:inline text-[15px] font-medium tracking-tight">
              Beranda
            </span>
          </button>

          {/* 2. Koleksi (Grid Tab) */}
          <button
            onClick={() => {
              onTabChange("grid");
              scrollTo("tabs-section");
            }}
            type="button"
            className={`flex items-center gap-4 px-3 py-3 rounded-xl transition-colors cursor-pointer group ${
              activeTab === "grid"
                ? "bg-stone-100 dark:bg-stone-900 text-stone-900 dark:text-stone-100 font-bold"
                : "text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-900"
            }`}
          >
            <Grid3X3
              className={`w-6 h-6 shrink-0 group-hover:scale-105 transition-transform ${
                activeTab === "grid" ? "stroke-[2.5] text-[#0095F6]" : "stroke-[1.8]"
              }`}
            />
            <span className="hidden xl:inline text-[15px] tracking-tight">
              Koleksi Tema
            </span>
          </button>

          {/* 3. Portofolio (Reels Tab) */}
          <button
            onClick={() => {
              onTabChange("reels");
              scrollTo("tabs-section");
            }}
            type="button"
            className={`flex items-center gap-4 px-3 py-3 rounded-xl transition-colors cursor-pointer group ${
              activeTab === "reels"
                ? "bg-stone-100 dark:bg-stone-900 text-stone-900 dark:text-stone-100 font-bold"
                : "text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-900"
            }`}
          >
            <Film
              className={`w-6 h-6 shrink-0 group-hover:scale-105 transition-transform ${
                activeTab === "reels" ? "stroke-[2.5] text-[#0095F6]" : "stroke-[1.8]"
              }`}
            />
            <span className="hidden xl:inline text-[15px] tracking-tight">
              Portofolio Reels
            </span>
          </button>

          {/* 4. Testimoni (Tagged Tab) */}
          <button
            onClick={() => {
              onTabChange("tagged");
              scrollTo("tabs-section");
            }}
            type="button"
            className={`flex items-center gap-4 px-3 py-3 rounded-xl transition-colors cursor-pointer group ${
              activeTab === "tagged"
                ? "bg-stone-100 dark:bg-stone-900 text-stone-900 dark:text-stone-100 font-bold"
                : "text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-900"
            }`}
          >
            <MessageSquareHeart
              className={`w-6 h-6 shrink-0 group-hover:scale-105 transition-transform ${
                activeTab === "tagged" ? "stroke-[2.5] text-[#0095F6]" : "stroke-[1.8]"
              }`}
            />
            <span className="hidden xl:inline text-[15px] tracking-tight">
              Ulasan Klien
            </span>
          </button>

          {/* 5. Paket Harga */}
          <button
            onClick={() => scrollTo("harga-section")}
            type="button"
            className="flex items-center gap-4 px-3 py-3 rounded-xl text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-900 hover:text-stone-900 dark:hover:text-stone-100 transition-colors cursor-pointer group"
          >
            <BadgePercent className="w-6 h-6 shrink-0 stroke-[1.8] group-hover:scale-105 transition-transform" />
            <span className="hidden xl:inline text-[15px] font-medium tracking-tight">
              Paket Harga
            </span>
          </button>

          {/* 6. FAQ (DM Chat) */}
          <button
            onClick={() => scrollTo("faq-section")}
            type="button"
            className="flex items-center gap-4 px-3 py-3 rounded-xl text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-900 hover:text-stone-900 dark:hover:text-stone-100 transition-colors cursor-pointer group"
          >
            <HelpCircle className="w-6 h-6 shrink-0 stroke-[1.8] group-hover:scale-105 transition-transform" />
            <span className="hidden xl:inline text-[15px] font-medium tracking-tight">
              Tanya Jawab (FAQ)
            </span>
          </button>

          {/* 7. WhatsApp Direct */}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 px-3 py-3 rounded-xl text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-900 hover:text-[#0095F6] dark:hover:text-[#0095F6] transition-colors cursor-pointer group"
          >
            <Send className="w-6 h-6 shrink-0 stroke-[1.8] group-hover:scale-105 transition-transform -rotate-12" />
            <span className="hidden xl:inline text-[15px] font-medium tracking-tight">
              Kirim Pesan
            </span>
          </a>
        </nav>
      </div>

      {/* Bottom Area: CTA Button & Theme Toggle */}
      <div className="flex flex-col gap-4">
        {/* WhatsApp Consultation Button */}
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] text-white font-semibold text-[14px] shadow-sm active:scale-98 transition-all cursor-pointer"
          title="Konsultasi via WhatsApp"
        >
          <Send className="w-4 h-4 shrink-0 -rotate-12" />
          <span className="hidden xl:inline">Konsultasi Gratis</span>
        </a>

        {/* Theme Toggle & Footer note */}
        <div className="flex items-center justify-between px-2 pt-2 border-t border-stone-200 dark:border-stone-800">
          <div className="hidden xl:block text-[11px] text-stone-400">
            © 2026 Calaraya
          </div>
          <ThemeToggle />
        </div>
      </div>
    </aside>
  );
}
