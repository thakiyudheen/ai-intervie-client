"use client";
import React from "react";

interface SkeletonLoaderProps {
  lines?: number;
}

export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({ lines = 5 }) => {
  return (
    <div className="space-y-3 animate-pulse">
      {Array.from({ length: lines }).map((_, idx) => (
        <div
          key={idx}
          className={`h-[.5rem] bg-gray-300 rounded ${getRandomWidthClass(idx)}`}
        />
      ))}
    </div>
  );
};

const getRandomWidthClass = (index: number) => {
  const widths = ["w-1/2", "w-3/4", "w-full", "w-5/6", "w-2/3"];
  return widths[index % widths.length];
};

