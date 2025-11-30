"use client";

import { Cpu } from "lucide-react";

export const FooterSection = () => {
  return (
    <footer className="py-12 px-6 bg-gray-800 text-white">
      <div className="max-w-6xl mx-auto">

        <div className="grid md:grid-cols-4 gap-8 mb-8">

          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-white rounded flex items-center justify-center">
                <Cpu size={14} className="text-gray-900" />
              </div>
              <span className="font-semibold">InterviewAI</span>
            </div>
            <p className="text-gray-400 text-sm">
              Advanced AI platform for intelligent technical interviews.
            </p>
          </div>

          <div>
            <h4 className="font-medium mb-3 text-sm">AI Features</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#features" className="hover:text-white">AI Capabilities</a></li>
              <li><a href="#how-it-works" className="hover:text-white">AI Process</a></li>
              <li><a href="#pricing" className="hover:text-white">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-3 text-sm">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white">AI Research</a></li>
              <li><a href="#" className="hover:text-white">ML Team</a></li>
              <li><a href="#" className="hover:text-white">Contact AI Team</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-3 text-sm">Developers</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white">AI API</a></li>
              <li><a href="#" className="hover:text-white">ML Models</a></li>
              <li><a href="#" className="hover:text-white">Documentation</a></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-700 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} InterviewAI. Advanced AI Technology.
          </p>
        </div>

      </div>
    </footer>
  );
};
