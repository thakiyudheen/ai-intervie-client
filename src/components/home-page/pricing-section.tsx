"use client";

import { Star, Check, ArrowRight } from "lucide-react";
import Link from "next/link";
import { AppRouteConstants } from "@/navigation";

export const PricingSection = () => {
  const pricingPlans = [
    {
      plan: "Basic",
      price: "150",
      description: "Perfect for individual interviewers and small teams",
      features: [
        "100 AI-generated questions per month",
        "Basic candidate evaluation",
        "Email support",
        "Standard templates",
        "5 interview sessions",
      ],
    },
    {
      plan: "Professional",
      price: "250",
      description: "Ideal for growing teams and frequent hiring",
      popular: true,
      features: [
        "500 AI-generated questions per month",
        "Advanced candidate evaluation",
        "Priority email support",
        "Custom templates",
        "20 interview sessions",
        "Team collaboration",
        "Export reports",
      ],
    },
    {
      plan: "Enterprise",
      price: "500",
      description: "For large organizations with advanced needs",
      features: [
        "Unlimited AI questions",
        "Premium candidate evaluation",
        "24/7 phone support",
        "Advanced analytics",
        "Unlimited sessions",
        "Custom AI model training",
        "API access",
        "Dedicated account manager",
      ],
    },
  ];

  return (
    <section id="pricing" className="py-20  bg-gray-50">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white rounded-full border border-gray-200 mb-4 shadow-sm">
            <Star size={14} className="text-gray-600" />
            <span className="text-xs font-medium text-gray-600">Simple Pricing</span>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Affordable AI Interview Solutions
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto">
            Choose the perfect plan for your hiring needs. All plans include
            our advanced AI technology.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingPlans.map((p, i) => (
            <div
              key={i}
              className={`bg-white border rounded-xl p-6 hover:shadow-lg transition ${
                p.popular ? "border-gray-800 shadow-lg ring-2 ring-gray-800" : "border-gray-200"
              }`}
            >
              {p.popular && (
                <div className="inline-flex items-center gap-1 px-3 py-1 bg-gray-800 text-white rounded-full text-xs font-medium mb-4">
                  <Star size={12} className="fill-white" />
                  Most Popular
                </div>
              )}

              <h3 className="text-xl font-bold text-gray-900 mb-2">{p.plan}</h3>

              <div className="mb-4">
                <span className="text-3xl font-bold">₹{p.price}</span>
                <span className="text-gray-600 text-sm">/month</span>
              </div>

              <p className="text-gray-600 text-sm mb-6">{p.description}</p>

              <ul className="space-y-3 mb-6">
                {p.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-3 text-sm text-gray-700">
                    <Check size={16} className="text-green-500" />
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href={AppRouteConstants.LOGIN}
                className={`w-full py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition ${
                  p.popular
                    ? "bg-gray-800 text-white hover:bg-gray-700"
                    : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                }`}
              >
                Get Started
                <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
