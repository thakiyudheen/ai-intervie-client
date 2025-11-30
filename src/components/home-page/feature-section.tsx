"use client";

import { Brain, LineChart, Network, Binary, CircuitBoard, Bot } from "lucide-react";

export const FeaturesSection = () => {
  const features = [
    {
      icon: <Brain size={20} />,
      title: "Neural Question Generation",
      description:
        "Our AI generates context-aware technical questions using advanced NLP models.",
      capabilities: ["Natural Language Processing", "Context Understanding", "Dynamic Adaptation"],
    },
    {
      icon: <LineChart size={20} />,
      title: "Intelligent Evaluation",
      description:
        "Machine learning algorithms assess candidate responses with precision scoring.",
      capabilities: ["Pattern Recognition", "Sentiment Analysis", "Skill Mapping"],
    },
    {
      icon: <Network size={20} />,
      title: "Adaptive Learning",
      description: "AI continuously improves question quality based on interview outcomes.",
      capabilities: ["Reinforcement Learning", "Feedback Integration", "Model Retraining"],
    },
    {
      icon: <Binary size={20} />,
      title: "Code Analysis AI",
      description: "Advanced algorithms evaluate technical solutions and code quality.",
      capabilities: ["Syntax Analysis", "Logic Evaluation", "Best Practices Check"],
    },
    {
      icon: <CircuitBoard size={20} />,
      title: "Real-time Processing",
      description: "Instant AI processing with sub-second response times.",
      capabilities: ["Parallel Processing", "Optimized Inference", "Low Latency"],
    },
    {
      icon: <Bot size={20} />,
      title: "Smart Recommendations",
      description: "AI provides data-driven hiring recommendations and insights.",
      capabilities: ["Predictive Analytics", "Trend Analysis", "Risk Assessment"],
    },
  ];

  return (
    <section id="features" className="py-20  bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white rounded-full border border-gray-200 mb-4 shadow-sm">
            <CircuitBoard size={14} className="text-gray-600" />
            <span className="text-xs font-medium text-gray-600">AI Capabilities</span>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mb-4">Advanced AI Features</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Powered by machine learning algorithms and neural networks
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition group"
            >
              <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center mb-4 text-white group-hover:scale-110 transition">
                {f.icon}
              </div>

              <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{f.description}</p>

              <ul className="space-y-2">
                {f.capabilities.map((cap, j) => (
                  <li key={j} className="flex items-center gap-2 text-xs text-gray-500">
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
                    {cap}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
