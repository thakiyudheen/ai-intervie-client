"use client";

import Link from "next/link";
import {
  Brain,
  LineChart,
  ArrowRight,
  CheckCircle2,
  Star,
  Zap,
  Cpu,
  Network,
  Bot,
  Sparkles,
  CircuitBoard,
  Binary,
  Check,
} from "lucide-react";

interface PricingCardProps {
  plan: string;
  price: string;
  description: string;
  features: string[];
  popular?: boolean;
}

function PricingCard({
  plan,
  price,
  description,
  features,
  popular = false,
}: PricingCardProps) {
  return (
    <div
      className={`bg-white border rounded-xl p-6 hover:shadow-lg transition-all duration-200 ${
        popular
          ? "border-gray-800 shadow-lg ring-2 ring-gray-800"
          : "border-gray-200"
      }`}
    >
      {popular && (
        <div className="inline-flex items-center gap-1 px-3 py-1 bg-gray-800 text-white rounded-full text-xs font-medium mb-4">
          <Star size={12} className="fill-white" />
          Most Popular
        </div>
      )}

      <h3 className="text-xl font-bold text-gray-900 mb-2">{plan}</h3>
      <div className="mb-4">
        <span className="text-3xl font-bold text-gray-900">₹{price}</span>
        <span className="text-gray-600 text-sm">/month</span>
      </div>
      <p className="text-gray-600 text-sm mb-6">{description}</p>

      <ul className="space-y-3 mb-6">
        {features.map((feature, index) => (
          <li
            key={index}
            className="flex items-center gap-3 text-sm text-gray-700"
          >
            <Check size={16} className="text-green-500 flex-shrink-0" />
            {feature}
          </li>
        ))}
      </ul>

      <Link
        href="/login"
        className={`w-full py-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
          popular
            ? "bg-gray-800 text-white hover:bg-gray-700"
            : "bg-gray-100 text-gray-800 hover:bg-gray-200"
        }`}
      >
        Get Started
        <ArrowRight size={16} />
      </Link>
    </div>
  );
}

// AI Feature Card Component
interface AIFeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  capabilities: string[];
}

function AIFeatureCard({
  icon,
  title,
  description,
  capabilities,
}: AIFeatureCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-all duration-200 group">
      <div className="w-10 h-10 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
        <div className="text-white">{icon}</div>
      </div>

      <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm mb-4">{description}</p>

      <ul className="space-y-2">
        {capabilities.map((capability, index) => (
          <li
            key={index}
            className="flex items-center gap-2 text-xs text-gray-500"
          >
            <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
            {capability}
          </li>
        ))}
      </ul>
    </div>
  );
}

interface AIProcessStepProps {
  step: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

function AIProcessStep({ step, title, description, icon }: AIProcessStepProps) {
  return (
    <div className="text-center group">
      <div className="w-12 h-12 mx-auto bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg text-white flex items-center justify-center font-medium mb-4 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <div className="w-6 h-6 mx-auto bg-gray-300 rounded-full flex items-center justify-center text-xs font-medium mb-3 -mt-8 relative z-10">
        {step}
      </div>
      <h4 className="font-semibold text-gray-900 mb-2">{title}</h4>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
}

export default function LandingPage() {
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
      features: [
        "500 AI-generated questions per month",
        "Advanced candidate evaluation",
        "Priority email support",
        "Custom templates",
        "20 interview sessions",
        "Team collaboration",
        "Export reports",
      ],
      popular: true,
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
    <main className="min-h-screen bg-white">
      <section className="pt-5 pb-20 px-6 bg-gradient-to-br from-gray-50 to-gray-100">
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
                href="/login"
                className="px-8 py-3 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-lg font-medium hover:from-gray-700 hover:to-gray-800 transition-all duration-200 flex items-center gap-2 shadow-sm hover:shadow-md"
              >
                <CircuitBoard size={18} />
                Start AI Trial
                <ArrowRight size={18} />
              </Link>

              <a
                href="#pricing"
                className="px-8 py-3 bg-white text-gray-700 rounded-lg font-medium border border-gray-300 hover:border-gray-400 transition-all duration-200 shadow-sm hover:shadow-md flex items-center gap-2"
              >
                <Binary size={18} />
                View Pricing
              </a>
            </div>

            {/* AI Capabilities */}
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

      {/* AI Preview Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border border-gray-200 p-8 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg flex items-center justify-center">
                  <Network size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    AI Session: Senior Full Stack Engineer
                  </h3>
                  <p className="text-sm text-gray-500">
                    Neural Network Generated Questions
                  </p>
                </div>
              </div>
              <div className="px-2 py-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-full text-xs font-medium flex items-center gap-1">
                <Zap size={12} />
                AI Active
              </div>
            </div>

            <div className="space-y-4">
              {[
                "Explain how neural networks optimize React component rendering patterns",
                "Describe the AI architecture for real-time API performance monitoring",
                "How would you implement machine learning for code quality assessment?",
              ].map((question, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 group hover:bg-white/50 p-3 rounded-lg transition-all duration-200"
                >
                  <div className="w-5 h-5 bg-gradient-to-br from-gray-600 to-gray-800 rounded flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform">
                    <CheckCircle2 size={12} className="text-white" />
                  </div>
                  <p className="text-gray-700 text-sm">{question}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <Brain size={12} className="text-gray-500" />
                <span className="text-gray-500">Deep Learning Model v2.4</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-green-600 font-medium">
                  98.3% Accuracy
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Features Section */}
      <section
        id="features"
        className="py-20 px-6 bg-gradient-to-b from-gray-50 to-white"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white rounded-full border border-gray-200 mb-4 shadow-sm">
              <CircuitBoard size={14} className="text-gray-600" />
              <span className="text-xs font-medium text-gray-600">
                AI Capabilities
              </span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Advanced AI Features
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Powered by machine learning algorithms and neural networks
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AIFeatureCard
              icon={<Brain size={20} />}
              title="Neural Question Generation"
              description="Our AI generates context-aware technical questions using advanced NLP models."
              capabilities={[
                "Natural Language Processing",
                "Context Understanding",
                "Dynamic Adaptation",
              ]}
            />

            <AIFeatureCard
              icon={<LineChart size={20} />}
              title="Intelligent Evaluation"
              description="Machine learning algorithms assess candidate responses with precision scoring."
              capabilities={[
                "Pattern Recognition",
                "Sentiment Analysis",
                "Skill Mapping",
              ]}
            />

            <AIFeatureCard
              icon={<Network size={20} />}
              title="Adaptive Learning"
              description="AI continuously improves question quality based on interview outcomes."
              capabilities={[
                "Reinforcement Learning",
                "Feedback Integration",
                "Model Retraining",
              ]}
            />

            <AIFeatureCard
              icon={<Binary size={20} />}
              title="Code Analysis AI"
              description="Advanced algorithms evaluate technical solutions and code quality."
              capabilities={[
                "Syntax Analysis",
                "Logic Evaluation",
                "Best Practices Check",
              ]}
            />

            <AIFeatureCard
              icon={<CircuitBoard size={20} />}
              title="Real-time Processing"
              description="Instant AI processing with sub-second response times."
              capabilities={[
                "Parallel Processing",
                "Optimized Inference",
                "Low Latency",
              ]}
            />

            <AIFeatureCard
              icon={<Bot size={20} />}
              title="Smart Recommendations"
              description="AI provides data-driven hiring recommendations and insights."
              capabilities={[
                "Predictive Analytics",
                "Trend Analysis",
                "Risk Assessment",
              ]}
            />
          </div>
        </div>
      </section>

      {/* AI Process */}
      <section id="how-it-works" className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white rounded-full border border-gray-200 mb-4 shadow-sm">
              <Sparkles size={14} className="text-gray-600" />
              <span className="text-xs font-medium text-gray-600">
                AI Workflow
              </span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              How Our AI Works
            </h2>
            <p className="text-gray-600">
              Intelligent process powered by machine learning
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <AIProcessStep
              step="1"
              title="Data Processing"
              description="AI analyzes role requirements and processes historical interview data."
              icon={<Cpu size={24} />}
            />

            <AIProcessStep
              step="2"
              title="Neural Generation"
              description="Deep learning models generate optimized interview questions."
              icon={<Network size={24} />}
            />

            <AIProcessStep
              step="3"
              title="Smart Evaluation"
              description="Machine learning evaluates responses and provides insights."
              icon={<Brain size={24} />}
            />
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white rounded-full border border-gray-200 mb-4 shadow-sm">
              <Star size={14} className="text-gray-600" />
              <span className="text-xs font-medium text-gray-600">
                Simple Pricing
              </span>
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
            {pricingPlans.map((plan, index) => (
              <PricingCard
                key={index}
                plan={plan.plan}
                price={plan.price}
                description={plan.description}
                features={plan.features}
                popular={plan.popular}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 bg-gradient-to-r from-gray-800 to-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-full border border-white/20 mb-4">
            <CircuitBoard size={14} className="text-white" />
            <span className="text-xs font-medium text-white">
              Ready to Experience AI
            </span>
          </div>
          <h2 className="text-3xl font-bold mb-4">
            Start Your AI-Powered Hiring Journey
          </h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Join forward-thinking companies using advanced AI to transform their
            technical hiring process.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/login"
              className="px-8 py-3 bg-white text-gray-900 rounded-lg font-medium hover:bg-gray-100 transition-all duration-200 flex items-center gap-2 shadow-sm hover:shadow-md"
            >
              <Bot size={18} />
              Launch AI Platform
              <ArrowRight size={18} />
            </Link>

            <a
              href="#pricing"
              className="px-8 py-3 bg-gray-700 text-white rounded-lg font-medium border border-gray-600 hover:border-gray-500 transition-all duration-200 shadow-sm hover:shadow-md flex items-center gap-2"
            >
              <Cpu size={18} />
              View Plans
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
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
                <li>
                  <a
                    href="#features"
                    className="hover:text-white transition-colors"
                  >
                    AI Capabilities
                  </a>
                </li>
                <li>
                  <a
                    href="#how-it-works"
                    className="hover:text-white transition-colors"
                  >
                    AI Process
                  </a>
                </li>
                <li>
                  <a
                    href="#pricing"
                    className="hover:text-white transition-colors"
                  >
                    Pricing
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium mb-3 text-sm">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    AI Research
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    ML Team
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Contact AI Team
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium mb-3 text-sm">Developers</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    AI API
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    ML Models
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Documentation
                  </a>
                </li>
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
    </main>
  );
}
