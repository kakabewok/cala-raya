"use client";

import { useState } from "react";
import { Heart, MessageCircle, Send, Bookmark, Check } from "lucide-react";

interface ActionBarProps {
  initialLiked?: boolean;
  initialLikeCount?: number;
  shareUrl?: string;
  shareTitle?: string;
  onCommentClick?: () => void;
  className?: string;
}

export default function ActionBar({
  initialLiked = false,
  initialLikeCount = 128,
  shareUrl,
  shareTitle,
  onCommentClick,
  className = "",
}: ActionBarProps) {
  const [liked, setLiked] = useState(initialLiked);
  const [likeCount, setLikeCount] = useState(initialLikeCount);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  const toggleLike = () => {
    if (liked) {
      setLiked(false);
      setLikeCount((prev) => Math.max(0, prev - 1));
    } else {
      setLiked(true);
      setLikeCount((prev) => prev + 1);
    }
  };

  const handleShare = async () => {
    const url = shareUrl || (typeof window !== "undefined" ? window.location.href : "");
    if (typeof navigator !== "undefined") {
      if (navigator.share) {
        try {
          await navigator.share({
            title: shareTitle || "Calaraya Project",
            url,
          });
          return;
        } catch {
          // User cancelled or share failed, fallback to copy
        }
      }
      if (navigator.clipboard) {
        try {
          await navigator.clipboard.writeText(url);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          // Fallback
        }
      }
    }
  };

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {/* Icon buttons row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Like button */}
          <button
            onClick={toggleLike}
            type="button"
            className="text-stone-800 dark:text-stone-200 active:scale-75 transition-transform cursor-pointer"
            aria-label={liked ? "Batal menyukai" : "Sukai"}
          >
            <Heart
              className={`w-6 h-6 transition-colors ${
                liked
                  ? "text-[#FF3040] fill-[#FF3040]"
                  : "hover:text-stone-500 dark:hover:text-stone-400"
              }`}
            />
          </button>

          {/* Comment button */}
          <button
            onClick={onCommentClick}
            type="button"
            className="text-stone-800 dark:text-stone-200 hover:text-stone-500 dark:hover:text-stone-400 active:scale-75 transition-transform cursor-pointer"
            aria-label="Komentar"
          >
            <MessageCircle className="w-6 h-6" />
          </button>

          {/* Share button */}
          <button
            onClick={handleShare}
            type="button"
            className="text-stone-800 dark:text-stone-200 hover:text-stone-500 dark:hover:text-stone-400 active:scale-75 transition-transform cursor-pointer relative"
            aria-label="Bagikan"
            title={copied ? "Tautan tersalin!" : "Salin tautan"}
          >
            {copied ? (
              <Check className="w-6 h-6 text-emerald-500 animate-in fade-in" />
            ) : (
              <Send className="w-6 h-6 -rotate-12" />
            )}
          </button>
        </div>

        {/* Bookmark button */}
        <button
          onClick={() => setSaved(!saved)}
          type="button"
          className="text-stone-800 dark:text-stone-200 active:scale-75 transition-transform cursor-pointer"
          aria-label={saved ? "Hapus dari simpanan" : "Simpan"}
        >
          <Bookmark
            className={`w-6 h-6 transition-colors ${
              saved
                ? "text-stone-900 dark:text-stone-100 fill-stone-900 dark:fill-stone-100"
                : "hover:text-stone-500 dark:hover:text-stone-400"
            }`}
          />
        </button>
      </div>

      {/* Likes text */}
      <div className="text-xs font-semibold text-stone-900 dark:text-stone-100">
        <span>{likeCount.toLocaleString("id-ID")} menyukai</span>
      </div>
    </div>
  );
}
