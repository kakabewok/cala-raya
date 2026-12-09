"use client";

import { useState } from "react";
import Image from "next/image";
import {
  BadgeCheck,
  Send,
  Instagram as InstagramIcon,
  Mail,
  Share2,
  Check,
  MapPin,
} from "lucide-react";
import StoryRing from "./StoryRing";
import {
  CONTACT_PERSON,
  contact,
  socialMedia,
  allThemes,
  portfolios,
  reviews,
} from "@/data/data";
import { FaWhatsapp } from "react-icons/fa";

interface ProfileHeaderProps {
  onStoryClick: () => void;
  onTabChange: (tab: "grid" | "reels" | "tagged") => void;
}

export default function ProfileHeader({
  onStoryClick,
  onTabChange,
}: ProfileHeaderProps) {
  const [copied, setCopied] = useState(false);

  const waUrl = `https://wa.me/${CONTACT_PERSON}?text=${encodeURIComponent(
    "Halo Min, aku tertarik bikin Undangan Digital / Website. Boleh tanya-tanya dulu?"
  )}`;

  const igUrl =
    socialMedia.find((s) => s.href.includes("instagram"))?.href ||
    "https://www.instagram.com/calarayaproject";

  const handleShare = async () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(window.location.origin);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      } catch {
        // Fallback
      }
    }
  };

  return (
    <section
      className="w-full pb-6 border-b border-stone-200/80 dark:border-stone-800/80 select-none"
      aria-label="Profil Calaraya"
    >
      {/* Top Profile Row (Avatar + Stats / Buttons) */}
      <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-12">
        {/* Avatar with Story Ring */}
        <div className="flex items-center gap-5 md:justify-center w-full md:w-auto">
          <div className="relative shrink-0">
            <StoryRing onClick={onStoryClick} size="lg">
              <div className="relative w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 rounded-full overflow-hidden bg-stone-100 dark:bg-stone-800">
                <Image
                  src="https://res.cloudinary.com/dk16ng09n/image/upload/v1766687461/personal/web-porto/ChatGPT_Image_Dec_26_2025_01_29_22_AM_os33rl.webp"
                  alt="Calaraya Profile Picture"
                  fill
                  sizes="(max-width: 640px) 80px, (max-width: 768px) 112px, 144px"
                  priority
                  className="object-cover"
                />
              </div>
            </StoryRing>

            {/* Tap to view story badge hint on mobile */}
            <span className="md:hidden absolute -bottom-1 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] text-white text-[9px] font-semibold px-2 py-0.5 rounded-full shadow-sm whitespace-nowrap">
              Lihat Cerita
            </span>
          </div>

          {/* Mobile Right: Handle & Action Buttons in compact layout */}
          <div className="flex flex-col flex-1 gap-2 md:hidden">
            <div className="flex items-center gap-1.5 flex-wrap">
              <h1 className="font-semibold text-lg text-stone-900 dark:text-stone-100 tracking-tight">
                calarayaproject
              </h1>
              <BadgeCheck className="w-4 h-4 text-[#0095F6] fill-[#0095F6]" />
            </div>

            <div className="flex items-center gap-2 mt-1">
              <a
                href={igUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-1.5 px-3 bg-[#0095F6] hover:bg-[#1877F2] text-white text-xs font-semibold rounded-lg text-center transition-colors flex items-center justify-center gap-1 shadow-xs"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
                <span>Follow</span>
              </a>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-1.5 px-3 bg-[#EFEFEF] dark:bg-[#262626] hover:bg-[#DBDBDB] dark:hover:bg-[#363636] text-stone-900 dark:text-stone-100 text-xs font-semibold rounded-lg text-center transition-colors flex items-center justify-center gap-1"
              >
                <Send className="w-3.5 h-3.5 -rotate-12" />
                <span>Message</span>
              </a>

              <button
                onClick={handleShare}
                type="button"
                className="p-1.5 bg-[#EFEFEF] dark:bg-[#262626] text-stone-700 dark:text-stone-300 rounded-lg active:scale-95 transition-transform"
                aria-label="Bagikan profil"
                title="Bagikan profil"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Share2 className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Desktop / Tablet Details Column */}
        <div className="flex flex-col flex-1 gap-4 w-full">
          {/* Row 1: Username & Buttons (Desktop) */}
          <div className="hidden md:flex items-center gap-4 flex-wrap">
            <h1 className="font-semibold text-xl text-stone-900 dark:text-stone-100 tracking-tight">
              calarayaproject
            </h1>
            <BadgeCheck className="w-5 h-5 text-[#0095F6] fill-[#0095F6]" />

            <div className="flex items-center gap-2 ml-2">
              <a
                href={igUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-1.5 px-4 bg-[#0095F6] hover:bg-[#1877F2] text-white text-sm font-semibold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>Follow</span>
              </a>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-1.5 px-4 bg-[#EFEFEF] dark:bg-[#262626] hover:bg-[#DBDBDB] dark:hover:bg-[#363636] text-stone-900 dark:text-stone-100 text-sm font-semibold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Send className="w-4 h-4 -rotate-12" />
                <span>Message</span>
              </a>

              <button
                onClick={handleShare}
                type="button"
                className="p-2 bg-[#EFEFEF] dark:bg-[#262626] hover:bg-[#DBDBDB] dark:hover:bg-[#363636] text-stone-700 dark:text-stone-300 rounded-lg active:scale-95 transition-all cursor-pointer"
                aria-label="Bagikan profil"
                title="Salin tautan profil"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Share2 className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Row 2: Stats Row (Posts / Portofolio / Ulasan) */}
          {/* Verifiable Real Numbers ONLY */}
          <div className="flex items-center justify-around md:justify-start gap-8 py-2 md:py-0 border-y md:border-y-0 border-stone-200/80 dark:border-stone-800/80">
            {/* 1. Themes Count */}
            <button
              onClick={() => onTabChange("grid")}
              className="flex md:gap-1.5 flex-col md:flex-row items-center cursor-pointer group"
            >
              <span className="font-bold text-stone-900 dark:text-stone-100 text-[15px]">
                {allThemes.length}
              </span>
              <span className="text-stone-500 dark:text-stone-400 text-[13px] md:text-[14px] group-hover:text-stone-800 dark:group-hover:text-stone-200">
                Tema
              </span>
            </button>

            {/* 2. Portfolio Items Count */}
            <button
              onClick={() => onTabChange("reels")}
              className="flex md:gap-1.5 flex-col md:flex-row items-center cursor-pointer group"
            >
              <span className="font-bold text-stone-900 dark:text-stone-100 text-[15px]">
                {portfolios.length}
              </span>
              <span className="text-stone-500 dark:text-stone-400 text-[13px] md:text-[14px] group-hover:text-stone-800 dark:group-hover:text-stone-200">
                Karya
              </span>
            </button>

            {/* 3. Reviews Count */}
            <button
              onClick={() => onTabChange("tagged")}
              className="flex md:gap-1.5 flex-col md:flex-row items-center cursor-pointer group"
            >
              <span className="font-bold text-stone-900 dark:text-stone-100 text-[15px]">
                {reviews.length}
              </span>
              <span className="text-stone-500 dark:text-stone-400 text-[13px] md:text-[14px] group-hover:text-stone-800 dark:group-hover:text-stone-200">
                Ulasan
              </span>
            </button>
          </div>

          {/* Row 3: Bio Block */}
          <div className="flex flex-col gap-1 text-[13px] sm:text-[14px] leading-relaxed">
            <h2 className="font-bold text-stone-900 dark:text-stone-100">
              Calaraya | Undangan Digital & Website
            </h2>
            <p className="text-stone-500 dark:text-stone-400 font-medium text-xs">
              Digital Creator · Web Designer
            </p>

            <div className="mt-1 space-y-0.5 text-stone-800 dark:text-stone-200">
              <p>Undangan digital mulai 100k (1 hari jadi)</p>
              <p>Jasa pembuatan website, landing page &amp; sistem bisnis</p>
              <p>Kustomisasi tanpa batas untuk momen tak terlupakan</p>
            </div>

            <div className="flex items-center gap-1.5 text-stone-500 dark:text-stone-400 text-xs mt-1">
              <MapPin className="w-3.5 h-3.5 shrink-0 text-[#0095F6]" />
              <span>{contact.address}</span>
            </div>

            {/* Link-in-Bio Style Row */}
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-stone-100 dark:bg-stone-800 hover:bg-[#0095F6]/10 text-stone-700 dark:text-stone-300 hover:text-[#0095F6] dark:hover:text-[#0095F6] text-xs font-medium transition-colors"
              >
                <FaWhatsapp className="w-4 h-4 text-[#0ca22a]" />
                <span className="text-[#00376B] dark:text-[#0095F6] font-semibold">wa.me/calaraya</span>
                {/* <ExternalLink className="w-2.5 h-2.5 opacity-60" /> */}
              </a>

              <a
                href={igUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-stone-100 dark:bg-stone-800 hover:bg-[#0095F6]/10 text-stone-700 dark:text-stone-300 hover:text-[#0095F6] dark:hover:text-[#0095F6] text-xs font-medium transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-[#E1306C]" />
                <span className="text-[#00376B] dark:text-[#0095F6] font-semibold">@calarayaproject</span>
                {/* <ExternalLink className="w-2.5 h-2.5 opacity-60" /> */}
              </a>

              <a
                href={`mailto:${contact.email}`}
                className="text-[#00376B] inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-stone-100 dark:bg-stone-800 hover:bg-[#0095F6]/10 dark:text-[#0095F6] hover:text-[#0095F6] dark:hover:text-[#0095F6] text-xs font-semibold transition-colors"
              >
                <Mail className="w-4 h-4 text-[#0095F6]" />
                <span>{contact.email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
