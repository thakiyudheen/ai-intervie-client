"use client";

import Link from "next/link";
import { Bot, Cpu, CircuitBoard, ArrowRight } from "lucide-react";

export const CTASection = () => {
  return (
    <section className="py-16  bg-gradient-to-r from-gray-800 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto text-center">

        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-full border border-white/20 mb-4">
          <CircuitBoard size={14} className="text-white" />
          <span className="text-xs font-medium text-white">Ready to Experience AI</span>
        </div>

        <h2 className="text-3xl font-bold mb-4">Start Your AI-Powered Hiring Journey</h2>

        <p className="text-gray-300 mb-8 max-w-xl mx-auto">
          Join forward-thinking companies using advanced AI to transform their
          technical hiring process.
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href="/login"
            className="px-8 py-3 bg-white text-gray-900 rounded-lg font-medium hover:bg-gray-100 flex items-center gap-2 shadow-sm"
          >
            <Bot size={18} />
            Launch AI Platform
            <ArrowRight size={18} />
          </Link>

          <a
            href="#pricing"
            className="px-8 py-3 bg-gray-700 text-white rounded-lg border border-gray-600 hover:border-gray-500 flex items-center gap-2 shadow-sm"
          >
            <Cpu size={18} />
            View Plans
          </a>
        </div>

      </div>
    </section>
  );
};
