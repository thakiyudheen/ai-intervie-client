"use client";

import React from "react";
import { twMerge } from "tailwind-merge";

interface ShimmerProps {
  className?: string;
  rounded?: string; // "sm" | "md" | "lg" | "xl" | "full" we can choose specific options
}

export const Shimmer: React.FC<ShimmerProps> = ({
  className = "",
  rounded = "md",
}) => {
  return (
    <div
      className={twMerge(
        `relative overflow-hidden bg-gray-200/50 rounded-${rounded}`,
        className
      )}
    >
      <div
        className="
          absolute inset-0 -translate-x-full 
          bg-gradient-to-r 
          from-transparent via-white/60 to-transparent
          animate-[shimmer_1.4s_infinite]
        "
      />
    </div>
  );
};
