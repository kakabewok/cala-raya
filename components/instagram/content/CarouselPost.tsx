"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Send,
  BadgeCheck,
  Check,
  Star,
} from "lucide-react";
import { CONTACT_PERSON, websiteServices } from "@/data/data";
import ActionBar from "../shared/ActionBar";

export default function CarouselPost() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const pricingSlides = [
    {
      id: "p-undangan",
      badge: "Paling Populer",
      title: "Undangan Digital",
      price: "Rp 100.000",
      priceSub: "/ nett",
      description:
        "Sudah termasuk tema premium, galeri foto, RSVP form, backsound musik, dan masa aktif selamanya.",
      features: [
        "Desain Premium & Elegan",
        "Form RSVP Tamu Online",
        "Galeri Foto & Video",
        "Custom Musik / Lagu",
        "Integrasi Google Maps",
        "Countdown Hitung Mundur",
        "Unlimited Revisi Desain",
        "Masa Aktif Selamanya",
      ],
      ctaText: "Pesan Undangan Sekarang",
      waMessage:
        "Halo admin Calaraya, saya tertarik membuat Undangan Digital. Boleh dibantu prosesnya?",
    },
    ...websiteServices.map((ws) => ({
      id: `p-${ws.title.toLowerCase().replace(/\s+/g, "-")}`,
      badge: ws.popular ? "Paling Laris" : undefined,
      title: ws.title,
      price: ws.priceStart,
      priceSub: "",
      description: ws.description,
      features: ws.features,
      ctaText: `Konsultasi ${ws.title}`,
      waMessage: `Halo admin, saya tertarik dengan paket pembuatan ${ws.title}. Boleh konsultasi lebih lanjut?`,
    })),
  ];

  const totalSlides = pricingSlides.length;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const current = pricingSlides[currentSlide];
  const waUrl = `https://wa.me/${CONTACT_PERSON}?text=${encodeURIComponent(
    current.waMessage
  )}`;

  return (
    <article
      id="harga-section"
      className="w-full bg-white dark:bg-stone-900 rounded-2xl border border-stone-200/80 dark:border-stone-800 shadow-sm overflow-hidden select-none my-6"
      aria-label="Paket Harga Calaraya"
    >
      {/* Post Header */}
      <div className="flex items-center justify-between p-3.5 sm:p-4 border-b border-stone-200/80 dark:border-stone-800">
        <div className="flex items-center gap-3">
          <div className="relative w-8 h-8 rounded-full overflow-hidden p-[1px] bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888]">
            <div className="relative w-full h-full rounded-full overflow-hidden bg-white dark:bg-stone-900">
              <Image
                src="https://res.cloudinary.com/dk16ng09n/image/upload/v1766687461/personal/web-porto/ChatGPT_Image_Dec_26_2025_01_29_22_AM_os33rl.webp"
                alt="Calaraya Logo"
                fill
                sizes="32px"
                className="object-cover"
              />
            </div>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="font-semibold text-xs sm:text-sm text-stone-900 dark:text-stone-100">
                calarayaproject
              </span>
              <BadgeCheck className="w-3.5 h-3.5 text-[#0095F6] fill-[#0095F6]" />
            </div>
            <span className="text-[11px] text-stone-500 dark:text-stone-400">
              Daftar Paket &amp; Investasi
            </span>
          </div>
        </div>

        {/* Slide Counter Badge (e.g. 1/4) */}
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300">
          {currentSlide + 1}/{totalSlides}
        </span>
      </div>

      {/* Carousel Slide Area */}
      <div className="relative w-full min-h-[360px] sm:min-h-[400px] p-6 sm:p-8 flex flex-col justify-between bg-stone-50 dark:bg-stone-950/50">
        {/* Navigation Arrow buttons */}
        <button
          onClick={prevSlide}
          type="button"
          className="absolute left-2 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/80 dark:bg-stone-800/80 hover:bg-white dark:hover:bg-stone-800 shadow-md text-stone-700 dark:text-stone-300 transition-all cursor-pointer"
          aria-label="Slide sebelumnya"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={nextSlide}
          type="button"
          className="absolute right-2 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/80 dark:bg-stone-800/80 hover:bg-white dark:hover:bg-stone-800 shadow-md text-stone-700 dark:text-stone-300 transition-all cursor-pointer"
          aria-label="Slide selanjutnya"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Slide Card Content */}
        <div className="flex flex-col items-center text-center max-w-md mx-auto w-full my-auto px-4">
          {/* Badge */}
          {current.badge && (
            <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] text-white text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
              <Star className="w-3 h-3 fill-white text-white" />
              <span>{current.badge}</span>
            </div>
          )}

          <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100 mb-2">
            {current.title}
          </h3>

          <div className="flex items-baseline gap-1 mb-3">
            <span className="text-2xl sm:text-4xl font-bold text-[#0095F6]">
              {current.price}
            </span>
            {current.priceSub && (
              <span className="text-stone-500 text-xs sm:text-sm">
                {current.priceSub}
              </span>
            )}
          </div>

          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mb-6 max-w-sm">
            {current.description}
          </p>

          {/* Features list */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2 text-left mb-6">
            {current.features.map((feat, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 text-xs text-stone-700 dark:text-stone-300 bg-white dark:bg-stone-900 p-2 rounded-lg border border-stone-200/60 dark:border-stone-800"
              >
                <Check className="w-3.5 h-3.5 text-[#0095F6] shrink-0" />
                <span className="truncate">{feat}</span>
              </div>
            ))}
          </div>

          {/* Action CTA Button */}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-3 rounded-xl bg-[#0095F6] hover:bg-[#1877F2] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-[#0095F6]/20 active:scale-98 transition-all cursor-pointer"
          >
            <Send className="w-4 h-4 -rotate-12" />
            <span>{current.ctaText} (WhatsApp)</span>
          </a>
        </div>
      </div>

      {/* Post Footer: Action Bar, Dots, and Caption */}
      <div className="p-4 border-t border-stone-200/80 dark:border-stone-800 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <ActionBar
            shareUrl={typeof window !== "undefined" ? window.location.href : ""}
            shareTitle={`Paket Calaraya: ${current.title}`}
          />

          {/* Carousel Dots */}
          <div className="flex items-center gap-1.5">
            {pricingSlides.map((_, dotIdx) => (
              <button
                key={dotIdx}
                onClick={() => setCurrentSlide(dotIdx)}
                type="button"
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  dotIdx === currentSlide
                    ? "w-5 bg-[#0095F6]"
                    : "w-1.5 bg-stone-300 dark:bg-stone-700 hover:bg-stone-400"
                }`}
                aria-label={`Ke slide ${dotIdx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Caption */}
        <div className="text-xs text-stone-800 dark:text-stone-200">
          <span className="font-semibold">calarayaproject</span>{" "}
          <span>
            Geser untuk melihat semua pilihan paket undangan &amp; pembuatan
            website. Konsultasi dan revisi fleksibel bersama tim kami ✨
          </span>
        </div>
      </div>
    </article>
  );
}
