"use client";

import { Cpu, Network, Brain, Sparkles } from "lucide-react";

export const ProcessSection = () => {
  const steps = [
    {
      step: "1",
      title: "Data Processing",
      description:
        "AI analyzes role requirements and processes historical interview data.",
      icon: <Cpu size={24} />,
    },
    {
      step: "2",
      title: "Neural Generation",
      description: "Deep learning models generate optimized interview questions.",
      icon: <Network size={24} />,
    },
    {
      step: "3",
      title: "Smart Evaluation",
      description: "Machine learning evaluates responses and provides insights.",
      icon: <Brain size={24} />,
    },
  ];

  return (
    <section id="how-it-works" className="py-20  bg-white">
      <div className="max-w-4xl mx-auto">

        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white rounded-full border border-gray-200 mb-4 shadow-sm">
            <Sparkles size={14} className="text-gray-600" />
            <span className="text-xs font-medium text-gray-600">AI Workflow</span>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mb-4">How Our AI Works</h2>
          <p className="text-gray-600">Intelligent process powered by machine learning</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <div key={i} className="text-center group">

              <div className="w-12 h-12 mx-auto bg-gray-800 rounded-lg text-white flex items-center justify-center mb-4 group-hover:scale-110 transition">
                {s.icon}
              </div>

              <div className="w-6 h-6 mx-auto bg-gray-300 rounded-full flex items-center justify-center text-xs font-medium mb-3 -mt-8 relative z-10">
                {s.step}
              </div>

              <h4 className="font-semibold text-gray-900 mb-2">{s.title}</h4>
              <p className="text-gray-600 text-sm">{s.description}</p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
