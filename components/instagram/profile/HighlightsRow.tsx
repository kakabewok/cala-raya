"use client";

import Image from "next/image";
import {
  Sparkles,
  Grid3X3,
  Film,
  MessageSquareHeart,
  BadgePercent,
  HelpCircle,
} from "lucide-react";
import { highlightsData } from "@/data/highlights";
import { HighlightItem } from "@/types/instagram";

interface HighlightsRowProps {
  onOpenStory: (storyType: "fitur" | "harga") => void;
  onTabChange: (tab: "grid" | "reels" | "tagged") => void;
}

export default function HighlightsRow({
  onOpenStory,
  onTabChange,
}: HighlightsRowProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Sparkles":
        return <Sparkles className="w-5 h-5 text-[#E1306C]" />;
      case "Grid":
        return <Grid3X3 className="w-5 h-5 text-[#0095F6]" />;
      case "Film":
        return <Film className="w-5 h-5 text-[#bc1888]" />;
      case "MessageCircleHeart":
        return <MessageSquareHeart className="w-5 h-5 text-[#FF3040]" />;
      case "BadgePercent":
        return <BadgePercent className="w-5 h-5 text-[#f09433]" />;
      case "HelpCircle":
        return <HelpCircle className="w-5 h-5 text-[#0095F6]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#0095F6]" />;
    }
  };

  const handleHighlightClick = (item: HighlightItem) => {
    if (item.actionType === "story") {
      onOpenStory(item.target as "fitur" | "harga");
    } else if (item.actionType === "tab") {
      onTabChange(item.target as "grid" | "reels" | "tagged");
      const el = document.getElementById("tabs-section");
      el?.scrollIntoView({ behavior: "smooth" });
    } else if (item.actionType === "scroll") {
      const el = document.getElementById(item.target);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      className="w-full py-4 sm:py-6 overflow-x-auto scrollbar-hide select-none"
      aria-label="Sorotan Cerita"
    >
      <div className="flex items-center gap-4 sm:gap-6 px-1 min-w-max">
        {highlightsData.map((item) => (
          <button
            key={item.id}
            onClick={() => handleHighlightClick(item)}
            type="button"
            className="flex flex-col items-center gap-1.5 group cursor-pointer active:scale-95 transition-transform focus:outline-none"
          >
            {/* Outer ring */}
            <div className="p-[2px] rounded-full ring-1 ring-stone-300 dark:ring-stone-700 group-hover:ring-[#B8943E] transition-all">
              <div className="p-[2px] rounded-full bg-white dark:bg-stone-950">
                <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden bg-stone-100 dark:bg-stone-800 flex items-center justify-center">
                  {item.coverImage ? (
                    <Image
                      src={item.coverImage}
                      alt={item.title}
                      fill
                      sizes="64px"
                      className="object-cover group-hover:scale-105 transition-transform"
                    />
                  ) : (
                    getIcon(item.iconName)
                  )}

                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-stone-900/10 dark:bg-stone-100/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            </div>

            {/* Title label */}
            <span className="text-[11px] sm:text-xs font-medium text-stone-700 dark:text-stone-300 group-hover:text-stone-900 dark:group-hover:text-stone-100 tracking-tight max-w-[64px] truncate text-center">
              {item.title}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
