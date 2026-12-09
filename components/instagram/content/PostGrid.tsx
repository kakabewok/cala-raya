"use client";

import { useState } from "react";
import Image from "next/image";
import { Star, Layers, Sparkles } from "lucide-react";
import { allThemes } from "@/data/data";
import LikeAnimation from "../shared/LikeAnimation";

interface PostGridProps {
  onSelectTheme: (index: number) => void;
}

export default function PostGrid({ onSelectTheme }: PostGridProps) {
  const [likePopIndex, setLikePopIndex] = useState<number | null>(null);

  // Double tap handler for mobile
  let lastTap = 0;
  const handleTouchEnd = (index: number) => {
    const currentTime = new Date().getTime();
    const tapLength = currentTime - lastTap;
    if (tapLength < 300 && tapLength > 0) {
      triggerLike(index);
    }
    lastTap = currentTime;
  };

  const triggerLike = (index: number) => {
    setLikePopIndex(index);
    setTimeout(() => setLikePopIndex(null), 900);
  };

  return (
    <div
      className="w-full grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 py-2"
      role="region"
      aria-label="Koleksi Tema Undangan"
    >
      {allThemes.map((theme, i) => {
        const isFeatured = theme.name.toLowerCase().includes("netflix");
        const hasManyFeatures = theme.features.length > 5;

        return (
          <div
            key={theme.name}
            onClick={() => onSelectTheme(i)}
            onDoubleClick={(e) => {
              e.stopPropagation();
              triggerLike(i);
            }}
            onTouchEnd={() => handleTouchEnd(i)}
            className="group relative aspect-[4/5] bg-stone-100 dark:bg-stone-800 rounded-xl overflow-hidden cursor-pointer select-none active:scale-[0.98] transition-transform border border-stone-200/60 dark:border-stone-800 shadow-xs hover:shadow-md"
          >
            {/* Theme preview image */}
            <Image
              src={theme.image}
              alt={theme.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 310px"
              className="object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
              loading="lazy"
            />

            {/* Corner Indicators */}
            {isFeatured ? (
              <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] text-white flex items-center gap-1 shadow-sm z-10">
                <Star className="w-3 h-3 fill-white text-white" />
                <span className="text-[9px] font-bold uppercase tracking-wider">
                  Top
                </span>
              </div>
            ) : hasManyFeatures ? (
              <div className="absolute top-2 right-2 p-1.5 rounded-md bg-black/50 backdrop-blur-sm text-white/90 z-10">
                <Layers className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </div>
            ) : null}

            {/* Mobile Bottom Info Overlay */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/85 via-stone-950/40 to-transparent p-2.5 sm:hidden flex flex-col justify-end text-white">
              <span className="font-playfair text-xs font-bold leading-tight truncate">
                {theme.name}
              </span>
              <span className="text-[10px] text-white/90 font-semibold">
                {theme.price}
              </span>
            </div>

            {/* Desktop Hover Overlay (Instagram-style) */}
            <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity duration-200 hidden sm:flex flex-col items-center justify-center p-3 text-white text-center">
              <span className="font-playfair text-lg sm:text-xl font-bold tracking-wide drop-shadow-md">
                {theme.name}
              </span>
              <span className="text-xs font-semibold text-white/90 mt-1">
                {theme.price}
              </span>
              <div className="flex items-center gap-1 mt-2 text-[11px] text-white/90 font-medium bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full">
                <Sparkles className="w-3 h-3 text-[#E1306C]" />
                <span>{theme.features.length} Fitur</span>
              </div>
            </div>

            {/* Double Tap Heart Pop Animation */}
            <LikeAnimation show={likePopIndex === i} />
          </div>
        );
      })}
    </div>
  );
}
