// "use client";

// import React, { useEffect } from "react";
// import { useAppDispatch, useAppSelector } from "@/hook";
// import { RootState } from "@/store";
// import { getInterviewSessions } from "@/store/actions/get-sessions";
// import { CreateSessionPanel } from "./create-session";
// import { SessionGrid } from "./session-list";
// import { Bot, Zap } from "lucide-react";
// import { shallowEqual } from "react-redux";

// export const SessionPage: React.FC = () => {
//   const dispatch = useAppDispatch();
//   const { sessions } = useAppSelector(
//     (s: RootState) => s.interview,
//     shallowEqual
//   );

//   useEffect(() => {
//     dispatch(getInterviewSessions());
//   }, [dispatch]);

//   return (
//     <main className="bg-gray-50 min-h-screen">
//       <header className="w-full bg-gradient-to-br from-black to-gray-900 border-b border-gray-800 py-8 px-6 shadow-[0_3px_20px_rgba(0,0,0,0.25)]">
//         <div className="max-w-7xl mx-auto flex items-center gap-4">
//           <div className="w-12 h-12 bg-white/10 rounded-xl border border-white/20 backdrop-blur-md flex items-center justify-center">
//             <Bot size={22} className="text-white" />
//           </div>

//           <div className="min-w-0">
//             <h1 className="text-2xl font-semibold text-white">
//               Interview Sessions
//             </h1>
//             <p className="text-gray-300 text-sm mt-[2px] truncate">
//               AI-powered sessions crafted to boost your performance
//             </p>
//           </div>

//           <span className="ml-auto text-[11px] px-3 py-1.5 rounded-lg bg-white/10 text-white border border-white/20 backdrop-blur-md flex items-center gap-1">
//             <Zap size={12} /> AI Powered
//           </span>
//         </div>
//       </header>

//       <div className="max-w-7xl mx-auto  mt-8 grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-[.75rem]">
//         <aside className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm h-fit">
//           <div className="mb-3">
//             <h2 className=" font-semibold text-gray-900">Create New</h2>
//             <p className="text-xs text-gray-500 mt-[1px]">
//               Start a fresh AI mock interview
//             </p>
//           </div>

//           <div className="h-px bg-gray-200 my-3" />

//           <CreateSessionPanel />
//         </aside>

//         <section className="bg-white border border-gray-200 rounded-xl  shadow-sm">
//           <div className="flex items-center justify-between  p-4">
//             <div>
//               <h2 className="font-semibold text-gray-900">Active Sessions</h2>
//               <p className="text-xs text-gray-500 mt-[1px]">
//                 Continue or revisit previous attempts
//               </p>
//             </div>

//             <span className="text-[11px] px-2 py-1 border border-gray-300 rounded-full text-gray-700">
//               {sessions.data.length} Active
//             </span>
//           </div>
//           <div className="h-px bg-gray-200 my-3" />
//           <SessionGrid sessions={sessions.data} loading={sessions.isLoading} />
//         </section>
//       </div>
//     </main>
//   );
// };



"use client";

import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/hook";
import { RootState } from "@/store";
import { getInterviewSessions } from "@/store/actions/get-sessions";
import { CreateSessionPanel } from "./create-session";
import { SessionGrid } from "./session-list";
import { Bot, Zap } from "lucide-react";
import { shallowEqual } from "react-redux";

export const SessionPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { sessions } = useAppSelector(
    (s: RootState) => s.interview,
    shallowEqual
  );

  useEffect(() => {
    dispatch(getInterviewSessions());
  }, [dispatch]);

  return (
    <main className="bg-gray-50 min-h-screen">
      {/* Header */}
      <header className="w-full rounded-lg bg-gray-900 border-b border-gray-700 py-6 sm:py-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-800 rounded-lg border border-gray-700 flex items-center justify-center">
                <Bot size={20} className="text-white" />
              </div>
              
              <div className="min-w-0">
                <h1 className="text-xl sm:text-2xl font-semibold text-white">
                  Interview Sessions
                </h1>
                <p className="text-gray-400 text-xs sm:text-sm mt-1">
                  AI-powered sessions crafted to boost your performance
                </p>
              </div>
            </div>

            <div className="sm:ml-auto">
              <span className="text-xs px-3 py-2 rounded-lg bg-gray-800 text-gray-300 border border-gray-700 flex items-center gap-2 w-fit">
                <Zap size={12} /> 
                AI Powered
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,380px)_1fr] gap-4 sm:gap-6">
          {/* Create Session Panel */}
          <aside className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6 h-fit">
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Create New Session</h2>
              <p className="text-sm text-gray-600 mt-1">
                Start a fresh AI mock interview
              </p>
            </div>

            <div className="h-px bg-gray-200 mb-4" />

            <CreateSessionPanel />
          </aside>

          {/* Active Sessions */}
          <section className="bg-white border border-gray-200 rounded-xl">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 sm:p-6">
              <div className="mb-3 sm:mb-0">
                <h2 className="text-lg font-semibold text-gray-900">Active Sessions</h2>
                <p className="text-sm text-gray-600 mt-1">
                  Continue or revisit previous attempts
                </p>
              </div>

              <span className="text-xs px-3 py-2 border border-gray-300 rounded-full text-gray-700 bg-gray-50 w-fit">
                {sessions.data.length} Active
              </span>
            </div>
            
            <div className="h-px bg-gray-200" />
            
            <SessionGrid sessions={sessions.data} loading={sessions.isLoading} />
          </section>
        </div>
      </div>
    </main>
  );
};