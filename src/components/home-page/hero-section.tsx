"use client";

import { BaseButton } from "../common/base-button";
import { BasePageContainer } from "../common/base-page-container";
import { FadeInUp } from "../common/motion/fade-up";

export const HeroSection = ({ onStart }: { onStart: () => void }) => {
  return (
    <BasePageContainer className="mt-4">
      <section className="flex flex-col-reverse lg:flex-row items-center justify-between gap-10 rounded-lg bg-gradient-to-r from-blue-50 to-white px-4 sm:px-6 lg:px-12 py-10 lg:py-16">
        
        {/* Text Content */}
        <FadeInUp>
          <div className="w-full max-w-2xl text-center lg:text-left">
            <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 bg-purple-400 text-white font-medium rounded-full text-xs sm:text-sm">
              <span>⚡ AI Powered</span>
            </div>

            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Interviews with <br />
              <span className="text-blue-700">AI-Powered</span> Learning
            </h3>

            <p className="text-gray-700 text-sm sm:text-base mb-8 leading-relaxed">
              Get role-specific questions, expand answers when you need them,
              dive deeper into concepts, and organize everything your way. From
              preparation to mastery — your ultimate interview toolkit is here.
            </p>

            <BaseButton
              onClick={onStart}
              className="bg-black text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full hover:bg-gray-900 transition"
            >
              Get Started
            </BaseButton>
          </div>
        </FadeInUp>

        {/* Image */}
        <FadeInUp className="sm:order-1 lg:order-2">
          <div className="w-full max-w-sm sm:max-w-md lg:max-w-lg flex justify-center">
            <img
              src="/assets/support-staff.png"
              alt="Illustration"
              className="w-full h-auto object-contain drop-shadow-xl rounded-lg"
            />
          </div>
        </FadeInUp>
      </section>
    </BasePageContainer>
  );
};
