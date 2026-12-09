"use client";

import Image from "next/image";
import { Send, Heart } from "lucide-react";
import { CONTACT_PERSON } from "@/data/data";
import ThemeToggle from "../shared/ThemeToggle";

interface TopBarProps {
  onHeartClick?: () => void;
}

export default function TopBar({ onHeartClick }: TopBarProps) {
  const waUrl = `https://wa.me/${CONTACT_PERSON}?text=${encodeURIComponent(
    "Halo Calaraya, saya ingin bertanya tentang jasa pembuatan Undangan Digital / Website."
  )}`;

  return (
    <header className="sticky top-0 z-40 lg:hidden w-full bg-white/90 dark:bg-stone-950/90 backdrop-blur-md border-b border-stone-200/80 dark:border-stone-800/80 transition-colors">
      <div className="flex items-center justify-between h-13 px-4 max-w-lg mx-auto">
        {/* Brand Wordmark & Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 group text-left cursor-pointer active:scale-98 transition-transform"
          aria-label="Calaraya Home"
        >
          <div className="relative w-7 h-7 rounded-full overflow-hidden ring-1.5 ring-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] p-[1px] bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888]">
            <div className="relative w-full h-full rounded-full overflow-hidden bg-white dark:bg-stone-900">
              <Image
                src="https://res.cloudinary.com/dk16ng09n/image/upload/v1766687461/personal/web-porto/ChatGPT_Image_Dec_26_2025_01_29_22_AM_os33rl.webp"
                alt="Calaraya Logo"
                fill
                sizes="28px"
                className="object-cover"
                priority
              />
            </div>
          </div>
          <span className="font-playfair text-xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
            Calaraya
          </span>
        </button>

        {/* Right action icons */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Heart / Reviews notification icon */}
          <button
            onClick={() => {
              if (onHeartClick) {
                onHeartClick();
              } else {
                const el = document.getElementById("testimoni");
                el?.scrollIntoView({ behavior: "smooth" });
              }
            }}
            type="button"
            className="relative p-2 text-stone-800 dark:text-stone-200 hover:text-[#FF3040] dark:hover:text-[#FF3040] rounded-full active:scale-90 transition-all cursor-pointer"
            aria-label="Lihat ulasan pelanggan"
            title="Ulasan Klien"
          >
            <Heart className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#FF3040] rounded-full animate-pulse" />
          </button>

          {/* Paper Plane / WhatsApp DM icon */}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-stone-800 dark:text-stone-200 hover:text-[#0095F6] dark:hover:text-[#0095F6] rounded-full active:scale-90 transition-all cursor-pointer relative"
            aria-label="Kirim pesan WhatsApp ke Calaraya"
            title="Chat via WhatsApp"
          >
            <Send className="w-5 h-5 -rotate-12" />
          </a>
        </div>
      </div>
    </header>
  );
}
