import React from "react";
import {
  Bot,
  User,
  Mic,
  MicOff,
  Timer,
  Download,
  Circle,
  Sparkles,
  Zap,
  Radio,
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/hook";
import { buildInterviewPrompt } from "../utils/get-interview-prompt";
import { useVapiInterview } from "../hooks/use-interview";
import { BaseButton } from "../common/base-button";
import { updateSession } from "@/store/actions/update-session";
import { useParams, useRouter } from "next/navigation";
import { AppRouteConstants } from "@/navigation";
import { useWebcam } from "../hooks/use-webcam";
import { useScreenRecording } from "../hooks/use-screen-recording";
import { useAudioVisualizer } from "../hooks/use-audio-visualizer";
import { useInterviewTimer } from "../hooks/use-interview-timer";

export const InterviewPanel = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const { sessionId } = useParams<{ sessionId: string }>();
  const { user } = useAppSelector((s) => s.user);
  const { questions } = useAppSelector((s) => s.interview);

  const prompt = buildInterviewPrompt(
    user?.data.firstName ?? "Candidate",
    questions.data.map((el) => el)
  );

  const { listening, startSpeaking, stopSpeaking, loading, conversation } =
    useVapiInterview({ prompt });
  const { recording, recordedURL, toggleRecording, stopRecording } =
    useScreenRecording();
  const { videoRef, cleanup } = useWebcam();
  const levels = useAudioVisualizer(listening);
  const { formattedTime } = useInterviewTimer(listening, 300, () => {
    stopSpeaking();
    stopRecording();
  });

  const handleViewFeedback = async () => {
    await dispatch(updateSession({ sessionId, conversation }));
    cleanup();
    router.push(AppRouteConstants.viewFeedback(sessionId));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-50 to-gray-100">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000,transparent)]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 relative">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-6 sm:mb-8 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-11 sm:h-11 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl flex items-center justify-center shadow-md">
              <Sparkles size={18} className="text-white sm:w-5 sm:h-5" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-gray-900">
                AI Interview Session
              </h1>
              <p className="text-xs sm:text-sm text-gray-600">
                Real-time neural analysis
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <div className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-white rounded-lg border border-gray-200 shadow-sm">
              <Timer size={14} className="text-gray-600 sm:w-4 sm:h-4" />
              <span className="text-xs sm:text-sm font-mono font-semibold text-gray-900">
                {formattedTime}
              </span>
            </div>
            =
            {recording && (
              <div className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-red-50 rounded-lg border border-red-300 shadow-sm">
                <Circle
                  size={8}
                  className="text-red-500 fill-red-500 animate-pulse"
                />
                <span className="text-xs sm:text-sm font-semibold text-red-700">
                  Recording
                </span>
              </div>
            )}
            <button
              onClick={toggleRecording}
              className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold border transition-all shadow-sm
               ${
                 recording
                   ? "border-red-300 bg-red-50 text-red-700 hover:bg-red-100"
                   : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
               }`}
            >
              {recording ? "Stop" : "Record"}
            </button>
            {recordedURL && (
              <a
                href={recordedURL}
                download="interview-session.webm"
                className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-lg text-xs sm:text-sm font-semibold hover:from-gray-700 hover:to-gray-800 transition-all shadow-md"
              >
                <Download size={14} className="sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Save</span>
              </a>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6">
          <div className="relative aspect-video bg-black rounded-xl sm:rounded-2xl overflow-hidden border border-gray-300 shadow-lg">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover scale-x-[-1]"
            />
            <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 flex items-center gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 bg-white/95 backdrop-blur rounded-lg border border-gray-200 shadow-md">
              <User size={14} className="text-gray-700 sm:w-4 sm:h-4" />
              <span className="text-xs sm:text-sm text-gray-900 font-semibold">
                You
              </span>
            </div>

            {listening && (
              <div className="absolute top-3 right-3 sm:top-4 sm:right-4 flex items-center gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 bg-green-500/90 backdrop-blur rounded-lg shadow-lg">
                <Radio
                  size={12}
                  className="text-white animate-pulse sm:w-3.5 sm:h-3.5"
                />
                <span className="text-xs text-white font-semibold">
                  Listening
                </span>
              </div>
            )}
          </div>

          <div className="relative aspect-video bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl sm:rounded-2xl border border-gray-700 shadow-lg flex flex-col items-center justify-center overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
            </div>

            <div className="relative z-10 flex flex-col items-center px-4">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-gray-700 to-gray-800 rounded-xl sm:rounded-2xl flex items-center justify-center mb-3 sm:mb-4 border border-gray-600 shadow-xl">
                <Bot size={32} className="text-gray-300 sm:w-10 sm:h-10" />
              </div>
              <p className="text-gray-300 text-xs sm:text-sm font-semibold mb-4 sm:mb-6">
                AI Interviewer
              </p>

              <div className="flex items-end gap-0.5 sm:gap-1 h-12 sm:h-16">
                {levels.map((h, i) => (
                  <div
                    key={i}
                    className="w-0.5 sm:w-1 bg-gradient-to-t from-gray-500 to-gray-300 rounded-full transition-all duration-75"
                    style={{ height: `${h}px` }}
                  />
                ))}
              </div>
            </div>

            <div className="absolute top-3 right-3 sm:top-4 sm:right-4 flex items-center gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 bg-white/10 backdrop-blur rounded-lg border border-white/20">
              <div
                className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${
                  listening ? "bg-green-400 animate-pulse" : "bg-gray-500"
                }`}
              ></div>
              <span className="text-xs text-white font-medium">
                {listening ? "Active" : "Idle"}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
          <BaseButton
            onClick={listening ? stopSpeaking : startSpeaking}
            className={`w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold flex items-center justify-center gap-3 transition-all shadow-lg hover:shadow-xl
             ${
               listening || loading
                 ? "bg-gradient-to-r from-gray-800 to-gray-900 text-white hover:from-gray-700 hover:to-gray-800"
                 : "bg-white text-gray-900 hover:bg-gray-50 border-2 border-gray-900"
             }
            `}
            loading={loading}
          >
            {listening ? (
              <MicOff size={18} className="sm:w-5 sm:h-5" />
            ) : (
              <Mic size={18} className="sm:w-5 sm:h-5" />
            )}
            <span className="text-sm sm:text-base">
              {loading
                ? "Starting..."
                : listening
                ? "Stop Speaking"
                : "Start Speaking"}
            </span>
          </BaseButton>

          <BaseButton
            onClick={handleViewFeedback}
            className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold flex items-center justify-center gap-3 bg-white text-gray-900 hover:bg-gray-50 border-2 border-gray-300 transition-all shadow-md"
          >
            <Zap size={18} className="sm:w-5 sm:h-5" />
            <span className="text-sm sm:text-base">Get Feedback</span>
          </BaseButton>
        </div>

        <div className="mt-4 sm:mt-6 text-center px-4">
          <p className="text-xs sm:text-sm text-gray-600">
            {listening ? (
              <span className="flex items-center justify-center gap-2">
                <Circle
                  size={8}
                  className="fill-green-500 text-green-500 animate-pulse"
                />
                AI is actively listening and processing your responses
              </span>
            ) : (
              "Click 'Start Speaking' to begin the interview"
            )}
          </p>
        </div>
      </div>
    </div>
  );
};
