"use client";

import React, { ReactNode } from "react";
import { Briefcase, Layers, Target, ClipboardList, Trash2 } from "lucide-react";
import { ISession } from "@/store/slices/interview";
import { useRouter } from "next/navigation";
import { AppRouteConstants } from "@/navigation";

type StatProps = {
  label: string;
  value: string | number;
  icon: ReactNode;
};

type SessionCardProps = {
  session: ISession;
  onDelete: (id: string) => void;
};

export const SessionCard: React.FC<SessionCardProps> = (props) => {
  const   {session, onDelete}=props;
  const router = useRouter()
  return (
    <div
      className="
        bg-white border border-gray-200 rounded-lg p-3 
        hover:bg-gray-50 transition
      "
      onClick={()=>router.push(AppRouteConstants.viewQuestions(session._id))}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3
            className="
              text-sm font-semibold text-gray-900 flex items-center gap-2 
              truncate sm:whitespace-normal
            "
          >
            <Briefcase size={15} className="text-gray-700 shrink-0" />
            <span className="truncate">{session.role}</span>
          </h3>

          <p className="text-[11px] text-gray-500 mt-1">
            {session.createdAt
              ? new Date(session.createdAt).toLocaleDateString()
              : ""}
          </p>
        </div>

        <button
          onClick={() => session._id && onDelete(session._id)}
          className="
            p-1.5 rounded-md hover:bg-red-50 transition shrink-0
          "
        >
          <Trash2 size={16} className="text-red-500" />
        </button>
      </div>

      {/* Stats */}
      <div
        className="
          mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2
        "
      >
        <Stat
          label="Experience"
          value={`${session.experience} yrs`}
          icon={<Layers size={13} />}
        />

        <Stat
          label="Questions"
          value={session.noOfQuestions}
          icon={<ClipboardList size={13} />}
        />

        <Stat
          label="Topics"
          value={session.topicsToFocus}
          icon={<Target size={13} />}
        />
      </div>
    </div>
  );
};

const Stat: React.FC<StatProps> = ({ label, value, icon }) => (
  <div
    className="
      bg-white border border-gray-200 rounded-lg 
      p-2.5 flex flex-col
    "
  >
    <p className="text-[11px] text-gray-500">{label}</p>

    <p
      className="
        font-medium text-gray-900 flex items-center gap-1 mt-1 text-sm 
        truncate
      "
    >
      {icon}
      <span className="truncate">{value}</span>
    </p>
  </div>
);
