"use client";

import { ReactNode } from "react";

interface StoryRingProps {
  children: ReactNode;
  hasUnseenStory?: boolean;
  onClick?: () => void;
  size?: "sm" | "md" | "lg";
}

export default function StoryRing({
  children,
  hasUnseenStory = true,
  onClick,
  size = "lg",
}: StoryRingProps) {
  // Size classes for the outer gradient ring
  const sizeClasses = {
    sm: "p-[2px]",
    md: "p-[2.5px]",
    lg: "p-[3px]",
  };

  return (
    <button
      onClick={onClick}
      type="button"
      className={`group relative rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0095F6] active:scale-95 transition-transform ${
        hasUnseenStory
          ? `bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] ${sizeClasses[size]}`
          : `ring-1 ring-stone-300 dark:ring-stone-700 ${sizeClasses[size]}`
      }`}
      aria-label="Buka cerita Calaraya"
    >
      {/* Inner white / dark border ring like Instagram */}
      <div className="rounded-full bg-white dark:bg-stone-950 p-[2px] transition-colors">
        {children}
      </div>

      {/* Subtle pulse animation for active story indicator */}
      {hasUnseenStory && (
        <span
          className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] opacity-0 group-hover:opacity-30 transition-opacity blur-sm pointer-events-none"
          aria-hidden="true"
        />
      )}
    </button>
  );
}
