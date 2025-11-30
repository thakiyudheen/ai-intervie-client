"use client";

import { Network, Zap, CheckCircle2, Brain, Clock, Users, BarChart3, Play, Star, Target } from "lucide-react";
import { useState } from "react";
import { BaseButton } from "../common/base-button";
import { AppRouteConstants } from "@/navigation";
import { useRouter } from "next/navigation";

export const PreviewSection = () => {
  const router = useRouter()
  const [, setIsHovered] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const sessionData = {
    title: "Senior Full Stack Engineer",
    subtitle: "Neural Network Generated Questions",
    status: "AI Active",
    model: "Deep Learning Model v2.4",
    accuracy: "98.3%",
    duration: "45 min",
    level: "Senior Level",
    questions: 8,
    rating: 4.8
  };

  const questions = [
    {
      text: "Explain how neural networks optimize React component rendering patterns",
      type: "Technical",
      time: "5 min",
      difficulty: "Hard"
    },
    {
      text: "Describe the AI architecture for real-time API performance monitoring",
      type: "System Design", 
      time: "7 min",
      difficulty: "Medium"
    },
  ];

  const stats = [
    { icon: Clock, label: "Duration", value: sessionData.duration },
    { icon: Users, label: "Level", value: sessionData.level },
    { icon: BarChart3, label: "Questions", value: sessionData.questions },
    { icon: Star, label: "Rating", value: sessionData.rating }
  ];

  const handleStartSession = async () => {
    setIsLoading(true);
    try {
      // Simulate some loading time for the session preparation
      await new Promise(resolve => setTimeout(resolve, 1500));
      router.push(AppRouteConstants.sessoin);
    } catch (error) {
      console.error('Failed to start session:', error);
      setIsLoading(false);
    }
  };

  return (
    <section className="py-4 sm:py-8 md:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Card */}
        <div 
          className="relative bg-white rounded-xl border border-gray-200 p-4 sm:p-6 md:p-8 transition-all duration-300 group"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="relative z-10">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 sm:mb-6 md:mb-8 gap-3">
              <div className="flex items-start sm:items-center gap-3">
                <div className="relative flex-shrink-0">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-gray-900 rounded-lg flex items-center justify-center">
                    <Network size={18} className="text-white sm:w-4 sm:h-4 md:w-5 md:h-5" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                    <Zap size={8} className="text-white" />
                  </div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 md:gap-3 mb-1">
                    <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900 truncate">
                      {sessionData.title}
                    </h3>
                    <div className="px-2 py-1 bg-green-500 text-white rounded-full text-xs font-medium flex items-center gap-1 w-fit">
                      <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                      {sessionData.status}
                    </div>
                  </div>
                  <p className="text-gray-600 text-xs sm:text-sm truncate">
                    {sessionData.subtitle}
                  </p>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-2 sm:gap-3 md:gap-4 mb-4 sm:mb-6 md:mb-8">
              {stats.map((stat, index) => (
                <div 
                  key={index}
                  className="bg-gray-50 rounded-lg p-2 sm:p-3 md:p-4 border border-gray-100 transition-all duration-300"
                >
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 bg-gray-100 rounded flex items-center justify-center flex-shrink-0">
                      <stat.icon size={12} className="text-gray-600 sm:w-3 sm:h-3 md:w-4 md:h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm md:text-base font-semibold text-gray-900 truncate">
                        {stat.value}
                      </div>
                      <div className="text-gray-500 text-xs truncate">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Questions Section */}
            <div className="mb-4 sm:mb-6 md:mb-8">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 sm:mb-4 md:mb-6 gap-2">
                <h4 className="font-semibold text-gray-900 flex items-center gap-2 text-sm sm:text-base md:text-lg">
                  <Target size={14} className="text-gray-600 flex-shrink-0 sm:w-4 sm:h-4" />
                  Sample Questions
                </h4>
                <span className="text-gray-500 text-xs bg-gray-100 px-2 py-1 rounded w-fit">
                  Adaptive AI
                </span>
              </div>

              <div className="space-y-2 sm:space-y-3">
                {questions.map((question, index) => (
                  <div
                    key={index}
                    className="bg-white border border-gray-200 p-3 sm:p-4 rounded-lg transition-all duration-200"
                  >
                    <div className="flex items-start gap-2 sm:gap-3">
                      <div className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 bg-gray-600 rounded flex items-center justify-center mt-0.5 flex-shrink-0">
                        <CheckCircle2 size={10} className="text-white sm:w-3 sm:h-3" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <p className="text-gray-700 text-xs sm:text-sm font-medium mb-2 line-clamp-2">
                          {question.text}
                        </p>
                        
                        <div className="flex flex-wrap gap-1 sm:gap-2">
                          <span className="px-1.5 py-0.5 sm:px-2 sm:py-1 bg-gray-100 text-gray-700 rounded text-xs">
                            {question.type}
                          </span>
                          <span className="px-1.5 py-0.5 sm:px-2 sm:py-1 bg-gray-100 text-gray-700 rounded text-xs flex items-center gap-1">
                            <Clock size={8} className="sm:w-3 sm:h-3" />
                            {question.time}
                          </span>
                          <span className={`px-1.5 py-0.5 sm:px-2 sm:py-1 rounded text-xs ${
                            question.difficulty === 'Hard' 
                              ? 'bg-red-100 text-red-700' 
                              : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {question.difficulty}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pt-3 sm:pt-4 md:pt-6 border-t border-gray-200 gap-3">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 md:gap-4">
                <div className="flex items-center gap-1 sm:gap-2">
                  <Brain size={12} className="text-gray-500 flex-shrink-0 sm:w-3 sm:h-3" />
                  <span className="text-gray-600 text-xs sm:text-sm truncate">
                    {sessionData.model}
                  </span>
                </div>
                
                <div className="flex items-center gap-1 sm:gap-2">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full animate-pulse flex-shrink-0" />
                  <span className="text-green-600 text-xs sm:text-sm font-medium">
                    {sessionData.accuracy} Accuracy
                  </span>
                </div>
              </div>

              <BaseButton 
                onClick={handleStartSession}
                loading={isLoading}
                className="px-3 py-2 sm:px-4 sm:py-2.5 md:px-5 bg-gray-900 hover:bg-gray-800 text-white rounded-lg font-medium transition-colors duration-200 flex items-center justify-center gap-1 sm:gap-2 w-full sm:w-auto text-xs sm:text-sm"
              >
                {!isLoading && <Play size={12} className="sm:w-3 sm:h-3" />}
                {isLoading ? "Starting..." : "Start Session"}
              </BaseButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};