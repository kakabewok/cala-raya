"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, BadgeCheck, Send } from "lucide-react";
import { StorySlide } from "@/types/instagram";

interface StoryViewerProps {
  slides: StorySlide[];
  isOpen: boolean;
  onClose: () => void;
  storyTitle?: string;
}

export default function StoryViewer({
  slides,
  isOpen,
  onClose,
  storyTitle = "Calaraya Story",
}: StoryViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slideDuration = 5000; // 5 seconds per slide
  const progressInterval = 50; // update every 50ms

  // Reset when opened
  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(0);
      setProgress(0);
      setIsPaused(false);
    }
  }, [isOpen]);

  const handleNext = useCallback(() => {
    if (currentIndex < slides.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setProgress(0);
    } else {
      onClose();
    }
  }, [currentIndex, slides.length, onClose]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setProgress(0);
    } else {
      setProgress(0);
    }
  }, [currentIndex]);

  // Progress timer (pure state update only)
  useEffect(() => {
    if (!isOpen || isPaused) return;

    const timer = setInterval(() => {
      setProgress((prev) =>
        prev >= 100
          ? 100
          : Math.min(100, prev + (progressInterval / slideDuration) * 100)
      );
    }, progressInterval);

    return () => clearInterval(timer);
  }, [isOpen, isPaused, currentIndex]);

  // Advance to next slide outside state updater so React StrictMode never double-skips
  useEffect(() => {
    if (!isOpen || isPaused || progress < 100) return;
    handleNext();
  }, [isOpen, isPaused, progress, handleNext]);

  // Keyboard navigation & body scroll lock
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      } else if (e.key === " ") {
        e.preventDefault();
        setIsPaused((prev) => !prev);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const scrollY = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.overflow = "";
      window.scrollTo(0, scrollY);
    };
  }, [isOpen, onClose, handlePrev, handleNext]);

  // Touch swipe down to dismiss
  const touchStartY = useRef(0);
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    setIsPaused(false);
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;
    if (deltaY > 100) {
      // Swiped down
      onClose();
    }
  };

  if (!isOpen || slides.length === 0) return null;

  const currentSlide = slides[currentIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-lg animate-in fade-in duration-200 select-none"
      role="dialog"
      aria-modal="true"
      aria-label={storyTitle}
    >
      {/* Desktop Prev / Next outside buttons */}
      <button
        onClick={handlePrev}
        type="button"
        disabled={currentIndex === 0}
        className="hidden md:flex absolute left-8 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
        aria-label="Slide sebelumnya"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={handleNext}
        type="button"
        className="hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer"
        aria-label="Slide selanjutnya"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Story Screen Container (Phone aspect ratio) */}
      <div
        className="relative w-full h-full md:h-[90vh] md:max-w-md md:rounded-3xl overflow-hidden bg-stone-900 shadow-2xl flex flex-col justify-between"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onMouseDown={() => setIsPaused(true)}
        onMouseUp={() => setIsPaused(false)}
      >
        {/* Background visual (Image or gradient) */}
        {currentSlide.image ? (
          <div className="absolute inset-0">
            <Image
              src={currentSlide.image}
              alt={currentSlide.title}
              fill
              sizes="(max-width: 768px) 100vw, 450px"
              priority
              className="object-cover opacity-40 filter blur-[1px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/70 to-stone-950/80" />
          </div>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-b from-[#1c1228] via-stone-900 to-stone-950" />
        )}

        {/* Top Section: Progress Bars & Header */}
        <div className="relative z-30 p-4 pt-3 flex flex-col gap-3">
          {/* Segmented Progress Bars */}
          <div className="flex items-center gap-1.5 w-full">
            {slides.map((_, i) => {
              let segmentFill = 0;
              if (i < currentIndex) {
                segmentFill = 100;
              } else if (i === currentIndex) {
                segmentFill = progress;
              }

              return (
                <div
                  key={i}
                  className="flex-1 h-[2.5px] bg-white/25 rounded-full overflow-hidden"
                >
                  <div
                    className="h-full bg-white transition-all duration-75 ease-linear rounded-full"
                    style={{ width: `${segmentFill}%` }}
                  />
                </div>
              );
            })}
          </div>

          {/* User Info & Controls */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative w-8 h-8 rounded-full overflow-hidden ring-1 ring-white/50">
                <Image
                  src="https://res.cloudinary.com/dk16ng09n/image/upload/v1766687461/personal/web-porto/ChatGPT_Image_Dec_26_2025_01_29_22_AM_os33rl.webp"
                  alt="Calaraya Logo"
                  fill
                  sizes="32px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <span className="font-semibold text-xs text-white">
                    calarayaproject
                  </span>
                  <BadgeCheck className="w-3.5 h-3.5 text-[#0095F6] fill-[#0095F6]" />
                </div>
                {currentSlide.badge && (
                  <span className="text-[10px] text-white/70 font-medium">
                    {currentSlide.badge}
                  </span>
                )}
              </div>
            </div>

            <button
              onClick={onClose}
              type="button"
              className="p-1.5 rounded-full bg-black/40 text-white/80 hover:text-white transition-colors cursor-pointer"
              aria-label="Tutup cerita"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Middle Tap Navigation Zones (Invisible left 35% & right 65%) */}
        <div className="absolute inset-0 z-20 flex">
          <div
            className="w-[35%] h-full cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Previous slide zone"
          />
          <div
            className="w-[65%] h-full cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Next slide zone"
          />
        </div>

        {/* Center Content Slide */}
        <div className="relative z-30 px-6 py-8 flex flex-col justify-center items-center text-center my-auto">
          {currentSlide.subtitle && (
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#0095F6] mb-2 px-3 py-1 bg-white/10 rounded-full backdrop-blur-sm">
              {currentSlide.subtitle}
            </span>
          )}

          <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-white mb-4 leading-snug">
            {currentSlide.title}
          </h3>

          <p className="text-stone-300 text-sm sm:text-base leading-relaxed max-w-xs sm:max-w-sm">
            {currentSlide.description}
          </p>
        </div>

        {/* Bottom CTA Button */}
        <div className="relative z-30 p-5 pb-8 sm:pb-6 flex flex-col gap-2">
          {currentSlide.actionUrl && (
            <a
              href={currentSlide.actionUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="w-full py-3.5 px-6 rounded-2xl bg-[#0095F6] hover:bg-[#1877F2] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-xl shadow-[#0095F6]/25 active:scale-98 transition-all cursor-pointer"
            >
              <Send className="w-4 h-4 -rotate-12" />
              <span>{currentSlide.actionLabel || "Hubungi Kami via WhatsApp"}</span>
            </a>
          )}

          <p className="text-center text-[10px] text-white/50">
            Tahan layar untuk menjeda · Ketuk kanan untuk lanjut
          </p>
        </div>
      </div>
    </div>
  );
}
