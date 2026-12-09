"use client";

import { useState } from "react";
import Image from "next/image";
import { Star, Heart, X, MessageSquareQuote } from "lucide-react";
import { reviews } from "@/data/data";

export default function CommentThread() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [likedReviews, setLikedReviews] = useState<Record<number, boolean>>({});

  const toggleReviewLike = (index: number) => {
    setLikedReviews((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  // Convert client name to Instagram-style handle
  const getHandle = (name: string) => {
    return name
      .toLowerCase()
      .replace(/&/g, "_")
      .replace(/\s+/g, "_")
      .replace(/[^a-z0-9_]/g, "");
  };

  // Get initials for avatar
  const getInitials = (name: string) => {
    const parts = name.split(/[\s&]+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <div
      id="testimoni-section"
      className="w-full flex flex-col gap-8 py-4 select-none"
      role="region"
      aria-label="Ulasan Pelanggan"
    >
      {/* 1. Comment Thread Section */}
      <div className="w-full bg-white dark:bg-stone-900 rounded-2xl border border-stone-200/80 dark:border-stone-800 p-4 sm:p-6 shadow-sm">
        <div className="flex items-center gap-2 pb-4 mb-4 border-b border-stone-200/80 dark:border-stone-800">
          <MessageSquareQuote className="w-5 h-5 text-[#0095F6]" />
          <h3 className="font-playfair text-lg font-bold text-stone-900 dark:text-stone-100">
            Komentar &amp; Ulasan Klien ({reviews.length})
          </h3>
        </div>

        <div className="space-y-4">
          {reviews.map((rev, i) => {
            const handle = getHandle(rev.name);
            const initials = getInitials(rev.name);
            const isLiked = !!likedReviews[i];

            return (
              <div
                key={i}
                className="flex items-start gap-3 text-xs sm:text-sm group"
              >
                {/* Avatar Circle with initials */}
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#f09433]/20 via-[#dc2743]/20 to-[#bc1888]/20 text-[#E1306C] font-bold text-xs flex items-center justify-center shrink-0 ring-1 ring-[#dc2743]/30">
                  {initials}
                </div>

                {/* Comment body */}
                <div className="flex-1">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="font-bold text-stone-900 dark:text-stone-100">
                      {handle}
                    </span>
                    <span className="text-[11px] text-stone-400">
                      {rev.product} · {rev.type}
                    </span>
                  </div>

                  {/* Rating stars */}
                  <div className="flex items-center gap-0.5 my-1">
                    {Array.from({ length: rev.rating }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-3 h-3 fill-[#F59E0B] text-[#F59E0B]"
                      />
                    ))}
                  </div>

                  {/* Quote text */}
                  <p className="text-stone-700 dark:text-stone-300 leading-relaxed mt-0.5">
                    &ldquo;{rev.comment}&rdquo;
                  </p>

                  {/* Footer actions */}
                  <div className="flex items-center gap-4 mt-1.5 text-[11px] text-stone-500 dark:text-stone-400">
                    <button
                      onClick={() => toggleReviewLike(i)}
                      type="button"
                      className="hover:text-stone-900 dark:hover:text-stone-100 font-semibold cursor-pointer"
                    >
                      {isLiked ? "Disukai" : "Suka"}
                    </button>
                    <button
                      onClick={() => setSelectedImage(rev.reviewImage)}
                      type="button"
                      className="hover:text-[#0095F6] font-semibold cursor-pointer"
                    >
                      Lihat Screenshot Chat
                    </button>
                  </div>
                </div>

                {/* Tiny like heart on right */}
                <button
                  onClick={() => toggleReviewLike(i)}
                  type="button"
                  className="p-1 text-stone-400 hover:text-[#FF3040] cursor-pointer active:scale-75 transition-transform"
                  aria-label="Suka komentar"
                >
                  <Heart
                    className={`w-3.5 h-3.5 ${isLiked ? "text-[#FF3040] fill-[#FF3040]" : ""
                      }`}
                  />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Tagged Posts (Chat Screenshot Grid) */}
      <div className="w-full">
        <h4 className="font-playfair text-base font-bold text-stone-900 dark:text-stone-100 mb-3 px-1">
          Bukti Chat Klien
        </h4>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3">
          {reviews.map((rev, i) => (
            <div
              key={i}
              onClick={() => setSelectedImage(rev.reviewImage)}
              className="relative aspect-[3/4] rounded-xl overflow-hidden bg-stone-100 dark:bg-stone-800 border border-stone-200/80 dark:border-stone-800 group cursor-pointer shadow-sm hover:shadow-md transition-all active:scale-98"
            >
              <Image
                src={rev.reviewImage}
                alt={`Testimoni ${rev.name}`}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 250px"
                className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              <div className="absolute bottom-2 left-2 right-2 text-white">
                <span className="text-[11px] font-bold block truncate drop-shadow-sm">
                  {rev.name}
                </span>
                <span className="text-[9px] text-white block font-semibold">
                  {rev.type}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Screenshot Zoom Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-lg w-full max-h-[85vh] bg-stone-900 rounded-2xl overflow-hidden shadow-2xl flex flex-col items-center p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              type="button"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors cursor-pointer"
              aria-label="Tutup pratinjau"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative w-full h-[70vh] rounded-xl overflow-hidden">
              <Image
                src={selectedImage}
                alt="Screenshot Review"
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
