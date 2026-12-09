"use client";

import Image from "next/image";
import { Send, BadgeCheck, Sparkles } from "lucide-react";
import { CONTACT_PERSON } from "@/data/data";

export default function ClosingCard() {
  const waUrl = `https://wa.me/${CONTACT_PERSON}?text=${encodeURIComponent(
    "Halo, saya ingin bertanya tentang jasa pembuatan Undangan Digital/Website. Boleh dibantu?"
  )}`;

  return (
    <div
      className="w-full my-8 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-stone-900 to-stone-950 text-white shadow-xl relative overflow-hidden select-none"
      role="region"
      aria-label="Ajakan Konsultasi Calaraya"
    >
      {/* Decorative ambient Instagram glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#0095F6]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#bc1888]/15 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center max-w-lg mx-auto">
        {/* Avatar with brand ring */}
        <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden p-[2px] bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] mb-4 shadow-lg">
          <div className="relative w-full h-full rounded-full overflow-hidden bg-stone-900">
            <Image
              src="https://res.cloudinary.com/dk16ng09n/image/upload/v1766687461/personal/web-porto/ChatGPT_Image_Dec_26_2025_01_29_22_AM_os33rl.webp"
              alt="Calaraya Logo"
              fill
              sizes="80px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="flex items-center gap-1.5 mb-2">
          <span className="font-semibold text-sm text-stone-200">
            calarayaproject
          </span>
          <BadgeCheck className="w-4 h-4 text-[#0095F6] fill-[#0095F6]" />
        </div>

        <h3 className="font-playfair text-2xl sm:text-3xl font-bold mb-3 leading-snug">
          Siap Mewujudkan Momen Spesialmu?
        </h3>

        <p className="text-xs sm:text-sm text-stone-300 leading-relaxed mb-6 max-w-md">
          Diskusikan konsep undangan digital atau website impianmu bersama tim
          Calaraya. Desain premium, proses 1 hari, dan kustomisasi tanpa batas.
        </p>

        {/* Big WhatsApp CTA Button */}
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-xl shadow-[#0095F6]/30 active:scale-98 transition-all cursor-pointer"
        >
          <Send className="w-4 h-4 -rotate-12" />
          <span>Chat via WhatsApp Sekarang</span>
        </a>

        <div className="flex items-center gap-1.5 mt-4 text-[11px] text-stone-400">
          <Sparkles className="w-3.5 h-3.5 text-[#0095F6]" />
          <span>Konsultasi gratis &amp; tanpa komitmen</span>
        </div>
      </div>
    </div>
  );
}
