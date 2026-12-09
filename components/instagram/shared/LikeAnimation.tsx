"use client";

import { Heart } from "lucide-react";

interface LikeAnimationProps {
  show: boolean;
}

export default function LikeAnimation({ show }: LikeAnimationProps) {
  if (!show) return null;

  return (
    <div
      className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
      aria-hidden="true"
    >
      <Heart className="w-20 h-20 text-white fill-white drop-shadow-lg animate-heart-burst" />
    </div>
  );
}
