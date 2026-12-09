"use client";

import { Grid3X3, Film, MessageSquareHeart } from "lucide-react";

interface ProfileTabsProps {
  activeTab: "grid" | "reels" | "tagged";
  onTabChange: (tab: "grid" | "reels" | "tagged") => void;
}

export default function ProfileTabs({
  activeTab,
  onTabChange,
}: ProfileTabsProps) {
  const tabs = [
    {
      id: "grid" as const,
      label: "TEMA",
      icon: Grid3X3,
    },
    {
      id: "reels" as const,
      label: "REELS",
      icon: Film,
    },
    {
      id: "tagged" as const,
      label: "ULASAN",
      icon: MessageSquareHeart,
    },
  ];

  return (
    <div
      id="tabs-section"
      className="sticky top-13 lg:top-0 z-30 w-full bg-stone-50/95 dark:bg-stone-950/95 backdrop-blur-md border-t border-stone-200/80 dark:border-stone-800/80 transition-colors"
      role="tablist"
      aria-label="Kategori Konten"
    >
      <div className="flex items-center justify-center max-w-md mx-auto">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              aria-controls={`${tab.id}-panel`}
              id={`${tab.id}-tab`}
              onClick={() => onTabChange(tab.id)}
              className={`flex-1 relative flex items-center justify-center gap-2 py-3.5 text-xs font-semibold tracking-wider transition-colors cursor-pointer select-none active:scale-95 ${
                isActive
                  ? "text-stone-900 dark:text-stone-100 font-bold"
                  : "text-stone-400 dark:text-stone-500 hover:text-stone-800 dark:hover:text-stone-200"
              }`}
            >
              {/* Active top border bar with Instagram Gradient */}
              {isActive && (
                <span
                  className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] animate-in fade-in duration-200"
                  aria-hidden="true"
                />
              )}

              <Icon
                className={`w-4 h-4 ${
                  isActive ? "stroke-[2.5]" : "stroke-[1.8]"
                }`}
              />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
