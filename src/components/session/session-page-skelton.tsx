"use client";

import React from "react";
import { Shimmer } from "../common/shrimmer";

export const HeaderSkeleton = () => (
  <div className="flex items-center gap-4 py-6">
    <Shimmer className="w-12 h-12 rounded-xl" rounded="xl" />
    <div className="space-y-2">
      <Shimmer className="h-4 w-40" />
      <Shimmer className="h-3 w-56" />
    </div>
  </div>
);

export const CreateSessionSkeleton = () => (
  <div className="bg-white border border-gray-200 rounded-xl p-4 space-y-4">
    <Shimmer className="h-4 w-32" />
    <Shimmer className="h-[1px] w-full" />

    <div className="space-y-3">
      <Shimmer className="h-10 w-full rounded-lg" />
      <Shimmer className="h-10 w-full rounded-lg" />
      <Shimmer className="h-10 w-full rounded-lg" />
      <Shimmer className="h-10 w-full rounded-lg" />
      <Shimmer className="h-10 w-full rounded-lg" />
    </div>
  </div>
);

export const SessionCardSkeleton = () => (
  <div className="bg-white border border-gray-200 rounded-lg p-3 space-y-3">
    <div className="flex justify-between">
      <Shimmer className="h-4 w-24" />
      <Shimmer className="h-4 w-4 rounded-full" rounded="full" />
    </div>

    <div className="grid grid-cols-3 gap-2">
      <Shimmer className="h-10 w-full rounded-lg" />
      <Shimmer className="h-10 w-full rounded-lg" />
      <Shimmer className="h-10 w-full rounded-lg" />
    </div>
  </div>
);

export const SessionGridSkeleton = () => (
  <div className="space-y-3">
    {Array.from({ length: 4 }).map((_, i) => (
      <SessionCardSkeleton key={i} />
    ))}
  </div>
);

export const SessionPageSkeleton = () => (
  <div className="max-w-6xl mx-auto mt-8 px-6 grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-6">

    <CreateSessionSkeleton />

    <SessionGridSkeleton />
  </div>
);
