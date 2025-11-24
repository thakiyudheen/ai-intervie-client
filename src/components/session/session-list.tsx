"use client";

import React, { useState } from "react";
import { Sparkles } from "lucide-react";
import { ISession } from "@/store/slices/interview";
import { DeleteSessionModal } from "./delete-session-modal";
import { SessionCard } from "./session-card";
import { SessionCardSkeleton } from "./session-page-skelton";

interface ISessionGrid {
  sessions: ISession[];
  loading: boolean;
}

export const SessionGrid: React.FC<ISessionGrid> = (props) => {
  const { sessions, loading } = props;

  const [selectedId, setSelectedId] = useState<string | null>(null);

  if (!sessions.length)
    return (
      <div className="text-center py-20 text-gray-600 flex flex-col items-center">
        <Sparkles size={34} className="text-black/60 mb-2" />
        <p className="font-medium">No sessions found</p>
        <p className="text-xs text-gray-500 mt-1">Create a session to begin</p>
      </div>
    );

  return (
    <>
      <div
        className="
          rounded-xl 
          border border-gray-200 
          bg-white 
          p-[.75rem] 
          hover:border-gray-300 
          transition-all duration-300 
          backdrop-blur-sm
          flex-col 
          space-y-[.75rem]
        "
      >
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <SessionCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          sessions.map((session) => (
            <SessionCard
              key={session._id}
              session={session}
              onDelete={(id) => setSelectedId(id)}
            />
          ))
        )}
      </div>

      <DeleteSessionModal
        open={!!selectedId}
        sessionId={selectedId ?? ""}
        onClose={() => setSelectedId(null)}
      />
    </>
  );
};
