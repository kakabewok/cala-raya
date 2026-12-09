"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { Film, Play, Mail, Globe, Eye } from "lucide-react";
import { portfolios } from "@/data/data";
import { PortfolioReel } from "@/types/instagram";
import LikeAnimation from "../shared/LikeAnimation";
import ReelModal from "./ReelModal";

export default function ReelsFeed() {
  const [activeCategory, setActiveCategory] = useState<
    "Undangan Digital" | "Website"
  >("Undangan Digital");
  const [visibleCount, setVisibleCount] = useState(9);
  const [selectedReelIndex, setSelectedReelIndex] = useState<number | null>(null);
  const [likePopId, setLikePopId] = useState<string | null>(null);

  // Cast portfolios data to PortfolioReel items
  const allReels: PortfolioReel[] = useMemo(() => {
    return portfolios.map((p, idx) => ({
      id: `reel-${idx}`,
      title: p.title,
      description: p.description,
      product: p.product as "Undangan Digital" | "Website",
      type: p.type,
      image: p.image,
      url: p.url,
    }));
  }, []);

  const filteredReels = useMemo(() => {
    return allReels.filter((item) => item.product === activeCategory);
  }, [allReels, activeCategory]);

  const displayedReels = filteredReels.slice(0, visibleCount);

  // Double tap handler for mobile
  let lastTap = 0;
  const handleTouchEnd = (id: string) => {
    const currentTime = new Date().getTime();
    const tapLength = currentTime - lastTap;
    if (tapLength < 300 && tapLength > 0) {
      triggerLike(id);
    }
    lastTap = currentTime;
  };

  const triggerLike = (id: string) => {
    setLikePopId(id);
    setTimeout(() => setLikePopId(null), 900);
  };

  return (
    <div
      className="w-full flex flex-col py-2 select-none"
      id="portfolio-section"
      role="region"
      aria-label="Portofolio Reels"
    >
      {/* Category Filter Pills */}
      <div className="flex items-center justify-center gap-2 mb-4 bg-stone-100 dark:bg-stone-800 p-1 rounded-xl w-fit mx-auto">
        <button
          onClick={() => {
            setActiveCategory("Undangan Digital");
            setVisibleCount(8);
          }}
          type="button"
          className={`flex items-center gap-2 px-3 sm:px-4 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${activeCategory === "Undangan Digital"
            ? "bg-[#0095F6] text-white shadow-xs"
            : "text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100"
            }`}
        >
          <Mail className="w-3.5 h-3.5" />
          <span>Undangan ({allReels.filter((r) => r.product === "Undangan Digital").length})</span>
        </button>

        <button
          onClick={() => {
            setActiveCategory("Website");
            setVisibleCount(8);
          }}
          type="button"
          className={`flex items-center gap-2 px-3 sm:px-4 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${activeCategory === "Website"
            ? "bg-[#0095F6] text-white shadow-xs"
            : "text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100"
            }`}
        >
          <Globe className="w-3.5 h-3.5" />
          <span>Website ({allReels.filter((r) => r.product === "Website").length})</span>
        </button>
      </div>

      {/* Reels Grid (2 Columns on Mobile, 3 Columns on Tablet/Desktop) */}
      <div className="w-full grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 py-1">
        {displayedReels.map((reel, idx) => (
          <div
            key={reel.id}
            onClick={() => setSelectedReelIndex(idx)}
            onDoubleClick={(e) => {
              e.stopPropagation();
              triggerLike(reel.id);
            }}
            onTouchEnd={() => handleTouchEnd(reel.id)}
            className="group relative aspect-[4/5] bg-stone-100 dark:bg-stone-800 rounded-xl overflow-hidden cursor-pointer select-none active:scale-[0.98] transition-transform border border-stone-200/60 dark:border-stone-800 shadow-xs hover:shadow-md"
          >
            {/* Reel thumbnail */}
            <Image
              src={reel.image}
              alt={reel.title}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 310px"
              className="object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
              loading="lazy"
            />

            {/* Top Corner Reel Badge */}
            <div className="absolute top-2 right-2 p-1.5 rounded-md bg-black/60 backdrop-blur-sm text-white flex items-center gap-1 z-10">
              <Film className="w-3.5 h-3.5 text-white" />
            </div>

            {/* Mobile Bottom Info Overlay */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/90 via-stone-950/40 to-transparent p-2.5 sm:hidden flex flex-col justify-end text-white">
              <span className="font-playfair text-xs font-bold leading-tight truncate">
                {reel.title}
              </span>
              <span className="text-[10px] text-white/80 font-medium truncate">
                {reel.type}
              </span>
            </div>

            {/* Desktop Hover Overlay (Instagram Reels Style) */}
            <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity duration-200 hidden sm:flex flex-col items-center justify-center p-3 text-white text-center">
              <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                <Play className="w-5 h-5 text-white fill-white ml-0.5" />
              </div>
              <span className="font-playfair text-lg font-bold tracking-wide drop-shadow-md line-clamp-1">
                {reel.title}
              </span>
              <span className="text-xs font-semibold text-white/90 mt-0.5">
                {reel.type}
              </span>
              <span className="mt-2 text-[10px] font-semibold bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full text-white/90">
                Lihat Detail Reel
              </span>
            </div>

            {/* Double Tap Heart Pop Animation */}
            <LikeAnimation show={likePopId === reel.id} />
          </div>
        ))}
      </div>

      {/* Load More Button */}
      {visibleCount < filteredReels.length && (
        <div className="flex justify-center mt-6">
          <button
            onClick={() =>
              setVisibleCount((prev) => Math.min(prev + 8, filteredReels.length))
            }
            type="button"
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 text-xs font-semibold shadow-sm active:scale-95 transition-all cursor-pointer"
          >
            <Eye className="w-4 h-4 text-[#0095F6]" />
            <span>
              Lihat Lebih Banyak ({filteredReels.length - visibleCount})
            </span>
          </button>
        </div>
      )}

      {/* Reel Detail Modal */}
      <ReelModal
        reels={filteredReels}
        selectedIndex={selectedReelIndex}
        onClose={() => setSelectedReelIndex(null)}
        onNavigate={setSelectedReelIndex}
      />
    </div>
  );
}
