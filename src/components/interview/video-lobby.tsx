"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useAppDispatch, useAppSelector } from "@/hook";
import {
  Camera,
  Mic,
  Sparkles,
  Zap,
  Clock,
  Code,
  Briefcase,
  ArrowRight,
} from "lucide-react";
import { BaseButton } from "../common/base-button";
import { useParams, useRouter } from "next/navigation";
import { AppRouteConstants } from "@/navigation";
import { ISession } from "@/store/interfaces";
import { getInterviewSessions } from "@/store/actions/get-sessions";
import { getInterviewQuestions } from "@/store/actions/get-questions";

export const VideoLobby: React.FC = () => {
  const dispatch = useAppDispatch();

  const { sessionId } = useParams<{ sessionId: string }>();
  const { sessions, questions } = useAppSelector((s) => s.interview);

  const [session, setSession] = useState<ISession | null>(null);
  const [loading, setLoading] = useState(true);
  const [startLoading, setStartLoading] = useState(false);

  const hasFetched = useRef(false);

  const fetchQuestions = useCallback(async () => {
    if (hasFetched.current) return;
    hasFetched.current = true;

    await dispatch(getInterviewSessions());
    await dispatch(getInterviewQuestions({ sessionId })).unwrap();
  }, [dispatch, sessionId]);

  useEffect(() => {
    fetchQuestions();
  }, [fetchQuestions]);

  useEffect(() => {
    if (!sessions.data) return;
    const found = sessions.data.find((s) => s?._id === sessionId);

    setSession(found ?? null);
    setLoading(false);
  }, [sessions, sessionId]);

  const globalLoading = loading || questions.isLoading;

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-6 relative">

      {/* Background grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none"></div>

      {globalLoading ? <LobbySkeleton /> : (
        <LobbyContent
          session={session}
          sessionId={sessionId}
          startLoading={startLoading}
          setStartLoading={setStartLoading}
        />
      )}
    </main>
  );
};

const LobbySkeleton = () => (
  <div className="w-full max-w-5xl">
    <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-6 animate-pulse">
      <div className="h-6 w-48 bg-gray-200 rounded"></div>
      <div className="grid grid-cols-3 gap-4">
        {[1,2,3].map(i => (
          <div key={i} className="h-20 bg-gray-100 rounded-xl"></div>
        ))}
      </div>
      <div className="h-28 bg-gray-100 rounded-xl"></div>
      <div className="grid grid-cols-2 gap-4">
        <div className="h-20 bg-gray-100 rounded-xl"></div>
        <div className="h-20 bg-gray-100 rounded-xl"></div>
      </div>
      <div className="h-12 bg-gray-200 rounded-xl"></div>
    </div>
  </div>
);

/* -----------------------------------------------------------
   Actual UI Content
----------------------------------------------------------- */

const LobbyContent = ({ session, sessionId, startLoading, setStartLoading }) => {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);

  const [cameraReady, setCameraReady] = useState(false);
  const [micReady, setMicReady] = useState(false);

  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: true })
      .then((stream) => {
        if (videoRef.current) videoRef.current.srcObject = stream;
        setCameraReady(true);
        setTimeout(() => stream.getTracks().forEach(t => t.stop()), 100);
      })
      .catch(() => setCameraReady(false));

    navigator.mediaDevices.getUserMedia({ audio: true })
      .then((stream) => {
        setMicReady(true);
        stream.getTracks().forEach(t => t.stop());
      })
      .catch(() => setMicReady(false));
  }, []);

  const handleStart = () => {
    setStartLoading(true);
    setTimeout(() => {
      router.push(AppRouteConstants.viewInterviewPanel(sessionId));
    }, 600);
  };

  return (
    <div className="w-full max-w-5xl relative">
      <div className="bg-white border border-gray-200 rounded-2xl p-8 sm:p-10 space-y-8">

        {/* Header */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-900 text-white rounded-full text-xs font-medium">
            <Sparkles size={14} />
            Ready to Begin
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mt-4">
            Pre-Interview Check
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Review your details and ensure your camera/mic are working.
          </p>
        </div>

        {/* Session Info */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <InfoCard label="Experience" value={session?.experience} icon={<Briefcase size={18} />} />
          <InfoCard label="Role / Track" value={session?.role} icon={<Code size={18} />} />
          <InfoCard label="Questions" value={`${session?.noOfQuestions} total`} icon={<Clock size={18} />} />
        </div>

        {/* Tips */}
        <div className="bg-gray-100 border border-gray-200 rounded-xl p-5">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center">
              <Zap size={18} className="text-gray-700" />
            </div>
            <div className="space-y-2">
              <p className="text-sm font-semibold text-gray-900">Recommendations</p>
              <ul className="text-gray-700 text-sm grid grid-cols-1 sm:grid-cols-2 gap-2">
                <Tip>Quiet environment</Tip>
                <Tip>Stable internet</Tip>
                <Tip>Clear lighting</Tip>
                <Tip>Confidence & clarity</Tip>
              </ul>
            </div>
          </div>
        </div>

        {/* Device Status */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <DeviceCard icon={<Camera size={18} />} title="Camera" ready={cameraReady} />
          <DeviceCard icon={<Mic size={18} />} title="Microphone" ready={micReady} />
        </div>

        {/* Hidden camera element */}
        <video ref={videoRef} autoPlay muted className="hidden" />

        {/* Start Button */}
        <BaseButton
          fullWidth
          loading={startLoading}
          onClick={handleStart}
          className="bg-gray-900 text-white hover:bg-gray-800 py-3 rounded-xl font-semibold flex items-center justify-center gap-3"
        >
          Start Interview
          <ArrowRight size={18} />
        </BaseButton>

        <p className="text-xs text-center text-gray-500">
          You consent to recording for analysis.
        </p>
      </div>
    </div>
  );
};

/* -----------------------------------------------------------
   Sub Components
----------------------------------------------------------- */

const InfoCard = ({ label, value, icon }) => (
  <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
    <div className="flex items-start gap-3">
      <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center text-gray-700">
        {icon}
      </div>
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-sm font-bold text-gray-900">{value}</p>
      </div>
    </div>
  </div>
);

const DeviceCard = ({ icon, title, ready }) => (
  <div className="bg-gray-50 border border-gray-200 rounded-xl p-5">
    <div className="flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
        ready ? "bg-green-100" : "bg-red-100"
      }`}>
        <div className={ready ? "text-green-600" : "text-red-600"}>
          {icon}
        </div>
      </div>

      <div>
        <p className="text-sm font-semibold text-gray-900">{title}</p>
        <div className="flex items-center gap-2 mt-1">
          <div
            className={`w-2 h-2 rounded-full ${
              ready ? "bg-green-500 animate-pulse" : "bg-red-500"
            }`}
          ></div>
          <p className={`text-xs font-medium ${
            ready ? "text-green-600" : "text-red-600"
          }`}>
            {ready ? "Connected" : "Not Detected"}
          </p>
        </div>
      </div>
    </div>
  </div>
);

const Tip = ({ children }) => (
  <li className="flex items-center gap-2">
    <div className="w-1.5 h-1.5 bg-gray-500 rounded-full" />
    <span>{children}</span>
  </li>
);
