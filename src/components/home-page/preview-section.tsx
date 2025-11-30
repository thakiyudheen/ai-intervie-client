"use client";

import { Network, Zap, CheckCircle2, Brain, Clock, Users, BarChart3, Play, Star, Target } from "lucide-react";
import { useState } from "react";
import { BaseButton } from "../common/base-button";
import { AppRouteConstants } from "@/navigation";
import { useRouter } from "next/navigation";

export const PreviewSection = () => {
  const router = useRouter()
  const [, setIsHovered] = useState(false);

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

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Main Card */}
        <div 
          className="relative bg-white rounded-xl border border-gray-200 p-8 transition-all duration-300 group"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          
          <div className="relative z-10">

            {/* Header Section */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center">
                    <Network size={20} className="text-white" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                    <Zap size={10} className="text-white" />
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-xl font-semibold text-gray-900">
                      {sessionData.title}
                    </h3>
                    <div className="px-2 py-1 bg-green-500 text-white rounded-full text-xs font-medium flex items-center gap-1">
                      <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                      {sessionData.status}
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm">
                    {sessionData.subtitle}
                  </p>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {stats.map((stat, index) => (
                <div 
                  key={index}
                  className="bg-gray-50 rounded-lg p-4 border border-gray-100 transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center">
                      <stat.icon size={16} className="text-gray-600" />
                    </div>
                    <div>
                      <div className="text-base font-semibold text-gray-900">{stat.value}</div>
                      <div className="text-gray-500 text-xs">{stat.label}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Questions Section */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-6">
                <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                  <Target size={16} className="text-gray-600" />
                  Sample Questions
                </h4>
                <span className="text-gray-500 text-xs bg-gray-100 px-2 py-1 rounded">
                  Adaptive AI
                </span>
              </div>

              <div className="space-y-3">
                {questions.map((question, index) => (
                  <div
                    key={index}
                    className="group bg-white border border-gray-200 p-4 rounded-lg transition-all duration-200"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-gray-600 rounded flex items-center justify-center mt-0.5">
                        <CheckCircle2 size={12} className="text-white" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <p className="text-gray-700 text-sm font-medium mb-2">
                          {question.text}
                        </p>
                        
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                            {question.type}
                          </span>
                          <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs flex items-center gap-1">
                            <Clock size={10} />
                            {question.time}
                          </span>
                          <span className={`px-2 py-1 rounded text-xs ${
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
            <div className="flex items-center justify-between pt-6 border-t border-gray-200">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Brain size={14} className="text-gray-500" />
                  <span className="text-gray-600 text-sm">{sessionData.model}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-green-600 text-sm font-medium">{sessionData.accuracy} Accuracy</span>
                </div>
              </div>

              <BaseButton onClick={()=> router.push(AppRouteConstants.sessoin)} className="px-5 py-2.5 bg-gray-900 hover:bg-gray-800 text-white rounded-lg font-medium transition-colors duration-200 flex items-center gap-2">
                <Play size={14} />
                Start Interview Session
              </BaseButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};