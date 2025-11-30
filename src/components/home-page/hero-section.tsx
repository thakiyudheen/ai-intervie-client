"use client";

import Link from "next/link";
import { Sparkles, CircuitBoard, Binary, Star, Cpu } from "lucide-react";
import { AppRouteConstants } from "@/navigation";

export const HeroSection = () => {
  return (
    <section className="pt-5 pb-20 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-4xl mx-auto">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white rounded-full border border-gray-200 mb-6 shadow-sm">
            <Sparkles size={14} className="text-gray-600" />
            <span className="text-xs font-medium text-gray-600">
              AI-Powered Interview Intelligence
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Advanced AI for
            <span className="bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              {" "}
              Technical Interviews
            </span>
          </h1>

          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Our neural networks generate context-aware questions, evaluate
            responses with deep learning, and provide intelligent insights for
            better hiring decisions.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href={AppRouteConstants.sessoin}
              className="px-8 py-3 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-lg font-medium hover:from-gray-700 hover:to-gray-800 transition-all duration-200 flex items-center gap-2 shadow-sm hover:shadow-md"
            >
              <CircuitBoard size={18} />
              Start AI Trial
            </Link>

            <a
              href="#pricing"
              className="px-8 py-3 bg-white text-gray-700 rounded-lg font-medium border border-gray-300 hover:border-gray-400 transition-all duration-200 shadow-sm hover:shadow-md flex items-center gap-2"
            >
              <Binary size={18} />
              View Pricing
            </a>
          </div>

          <div className="flex items-center justify-center gap-8 mt-12">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 bg-gradient-to-br from-gray-600 to-gray-800 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-medium shadow-sm"
                  >
                    <Cpu size={12} />
                  </div>
                ))}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1 mb-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      size={14}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-sm text-gray-600 font-medium">
                  Powered by Neural Networks
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
