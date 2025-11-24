// "use client";

// import React, { useEffect } from "react";
// import { useAppDispatch, useAppSelector } from "@/hook";
// import { RootState } from "@/store";
// import { fetchSessions } from "@/store/actions/get-sessions";
// import { CreateSessionPanel } from "./create-session";
// import { SessionGrid } from "./session-list";
// import { Bot, Zap } from "lucide-react";
// import { shallowEqual } from "react-redux";

// export const SessionPage: React.FC = () => {
//   const dispatch = useAppDispatch();
//   const { sessions, loading } = useAppSelector(
//     (s: RootState) => s.interview,
//     shallowEqual
//   );

//   useEffect(() => {
//     dispatch(fetchSessions());

//   }, [dispatch]);

//   return (
//     <main className="min-h-screen bg-gray-50">
//       <header className="w-full bg-gradient-to-br from-black to-gray-900 border-b border-gray-800 py-8 px-6 shadow-[0_3px_20px_rgba(0,0,0,0.25)]">
//         <div className="max-w-6xl mx-auto flex items-center gap-4">
//           <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-md border border-white/20">
//             <Bot size={22} className="text-white" />
//           </div>

//           <div>
//             <h1 className="text-2xl font-semibold text-white">
//               Interview Sessions
//             </h1>
//             <p className="text-gray-300 text-sm mt-[2px]">
//               AI-powered sessions crafted to boost your performance
//             </p>
//           </div>

//           <span className="ml-auto text-[11px] px-3 py-1.5 rounded-lg bg-white/10 text-white border border-white/20 backdrop-blur-md flex items-center gap-1">
//             <Zap size={12} /> AI Powered
//           </span>
//         </div>
//       </header>

//       {/* CONTENT */}
//       <div
//         className="
//           max-w-6xl mx-auto px-6 mt-8 
//           grid grid-cols-1 lg:grid-cols-[360px_1fr] 
//           gap-6
//         "
//       >
//         {/* LEFT PANEL (Independent height) */}
//         <div className="flex flex-col self-start h-fit">
//           <aside className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm h-fit">
//             <div className="mb-3">
//               <h2 className="text-[15px] font-semibold text-gray-900">
//                 Create New
//               </h2>
//               <p className="text-xs text-gray-500 mt-[1px]">
//                 Start a fresh AI mock interview
//               </p>
//             </div>

//             <div className="h-[1px] bg-gray-200 my-3" />

//             <CreateSessionPanel />
//           </aside>
//         </div>

//         {/* RIGHT PANEL (Scrollable list) */}
//         <section className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
//           <div className="flex items-center justify-between mb-4">
//             <div>
//               <h2 className="text-[15px] font-semibold text-gray-900">
//                 Active Sessions
//               </h2>
//               <p className="text-xs text-gray-500 mt-[1px]">
//                 Continue or revisit previous attempts
//               </p>
//             </div>
//             <span className="text-[11px] px-2 py-1 border border-gray-300 rounded-full text-gray-700">
//               {sessions.length} Active
//             </span>
//           </div>

//           <SessionGrid sessions={sessions} loading={loading} />
//         </section>
//       </div>
//     </main>
//   );
// };


"use client";

import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/hook";
import { RootState } from "@/store";
import { fetchSessions } from "@/store/actions/get-sessions";
import { CreateSessionPanel } from "./create-session";
import { SessionGrid } from "./session-list";
import { Bot, Zap } from "lucide-react";
import { shallowEqual } from "react-redux";

export const SessionPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { sessions, loading } = useAppSelector(
    (s: RootState) => s.interview,
    shallowEqual
  );

  useEffect(() => {
    dispatch(fetchSessions());
  }, [dispatch]);

  return (
    <main className="bg-gray-50 min-h-screen">

      {/* HEADER */}
      <header className="w-full bg-gradient-to-br from-black to-gray-900 border-b border-gray-800 py-8 px-6 shadow-[0_3px_20px_rgba(0,0,0,0.25)]">
        <div className="max-w-6xl mx-auto flex items-center gap-4">
          
          <div className="w-12 h-12 bg-white/10 rounded-xl border border-white/20 backdrop-blur-md flex items-center justify-center">
            <Bot size={22} className="text-white" />
          </div>

          <div className="min-w-0">
            <h1 className="text-2xl font-semibold text-white">Interview Sessions</h1>
            <p className="text-gray-300 text-sm mt-[2px] truncate">
              AI-powered sessions crafted to boost your performance
            </p>
          </div>

          <span className="ml-auto text-[11px] px-3 py-1.5 rounded-lg bg-white/10 text-white border border-white/20 backdrop-blur-md flex items-center gap-1">
            <Zap size={12} /> AI Powered
          </span>
        </div>
      </header>

      
      <div className="max-w-6xl mx-auto px-6 mt-8 grid grid-cols-1 lg:grid-cols-[350px_1fr] gap-[.75rem]">

        <aside className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm h-fit">
          <div className="mb-3">
            <h2 className="text-[15px] font-semibold text-gray-900">Create New</h2>
            <p className="text-xs text-gray-500 mt-[1px]">
              Start a fresh AI mock interview
            </p>
          </div>

          <div className="h-px bg-gray-200 my-3" />

          <CreateSessionPanel />
        </aside>

        <section className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-[15px] font-semibold text-gray-900">Active Sessions</h2>
              <p className="text-xs text-gray-500 mt-[1px]">
                Continue or revisit previous attempts
              </p>
            </div>

            <span className="text-[11px] px-2 py-1 border border-gray-300 rounded-full text-gray-700">
              {sessions.length} Active
            </span>
          </div>

          <SessionGrid sessions={sessions} loading={loading} />
        </section>
      </div>
    </main>
  );
};
