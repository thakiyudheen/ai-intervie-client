import {
  CheckCircle,
  XCircle,
  Star,
  TrendingUp,
  AlertTriangle,
  Lightbulb,
  Sparkles,
  Brain,
  MessageSquare,
  ChevronRight,
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/hook";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { getInterviewFeedBack } from "@/store/actions/get-feedback";

export const FeedbackPanel: React.FC = () => {
  const { sessionId } = useParams<{ sessionId: string }>();
  const dispatch = useAppDispatch();
  const { feedback } = useAppSelector((s) => s.interview);

  useEffect(() => {
    dispatch(getInterviewFeedBack({ sessionId }));
  }, [sessionId]);

  if (feedback.isLoading) {
    return <LoadingState />;
  }

  if (!feedback.data) {
    return <EmptyState />;
  }

  const fb = feedback.data;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100/70">

      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000,transparent)]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 relative">
      
        <HeaderSection verdict={fb.verdict} rating={fb.finalRating} />
        
        <VerdictBanner verdict={fb.verdict} />
        
        {/* Performance Summary */}
        <SummaryCard summary={fb.summary} />
        
        {/* Metrics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-8">
          <MetricCard
            title="Communication"
            score={fb.communication.score}
            feedback={fb.communication.feedback}
            icon={MessageSquare}
            gradient="from-blue-500 to-cyan-500"
          />
          <MetricCard
            title="Technical"
            score={fb.technical.score}
            feedback={fb.technical.feedback}
            icon={Brain}
            gradient="from-purple-500 to-pink-500"
          />
        </div>

        {/* Insights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <InsightCard
            title="Strengths"
            items={fb.strengths}
            icon={TrendingUp}
            gradient="from-green-500 to-emerald-500"
          />
          <InsightCard
            title="Areas to Improve"
            items={fb.mistakes}
            icon={AlertTriangle}
            gradient="from-amber-500 to-orange-500"
          />
          <InsightCard
            title="Next Steps"
            items={fb.improvements}
            icon={Lightbulb}
            gradient="from-blue-500 to-indigo-500"
          />
        </div>

      </div>
    </div>
  );
};

// Sub-components for better organization
const LoadingState: React.FC = () => (
  <div className="min-h-screen bg-slate-50 flex items-center justify-center">
    <div className="flex flex-col items-center gap-3">
      <div className="relative">
        <div className="w-8 h-8 border-2 border-slate-200 rounded-full" />
        <div className="w-8 h-8 border-2 border-slate-700 border-t-transparent rounded-full animate-spin absolute top-0" />
      </div>
      <p className="text-slate-600 text-sm font-medium">Analyzing your interview...</p>
    </div>
  </div>
);

const EmptyState: React.FC = () => (
  <div className="min-h-screen bg-slate-50 flex items-center justify-center">
    <div className="text-center">
      <div className="w-12 h-12 bg-slate-200 rounded-lg flex items-center justify-center mx-auto mb-3">
        <AlertTriangle className="text-slate-500" size={20} />
      </div>
      <p className="text-slate-600 font-medium">No feedback available</p>
      <p className="text-slate-500 text-sm mt-1">Complete an interview to see your feedback</p>
    </div>
  </div>
);

const HeaderSection: React.FC<{ verdict: string; rating: number }> = ({  rating }) => (
  <div className="mb-8">
    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white rounded-full border border-slate-200 mb-4 shadow-xs">
      <Sparkles size={14} className="text-slate-600" />
      <span className="text-xs font-medium text-slate-600">AI Analysis</span>
    </div>
    
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2 tracking-tight">
          Interview Feedback
        </h1>
        <p className="text-slate-600 text-sm">Detailed performance evaluation and insights</p>
      </div>

      <div className="flex items-center gap-3 px-4 py-3 bg-white rounded-xl border border-slate-200 shadow-xs w-fit">
        <Star size={16} className="fill-amber-400 text-amber-400" />
        <div>
          <div className="text-xl font-bold text-slate-900 leading-none">{rating}</div>
          <div className="text-xs text-slate-500">Overall Score</div>
        </div>
      </div>
    </div>
  </div>
);

const VerdictBanner: React.FC<{ verdict: string }> = ({ verdict }) => {
  const isAccepted = verdict === "Accepted";
  
  return (
    <div className={`
      mb-8 px-5 py-4 rounded-xl border flex items-center justify-between gap-4
      ${isAccepted 
        ? "bg-gradient-to-r from-green-50/80 to-emerald-50/80 border-green-200" 
        : "bg-gradient-to-r from-red-50/80 to-rose-50/80 border-red-200"
      }
    `}>
      <div className="flex items-center gap-3">
        {isAccepted ? (
          <div className="w-9 h-9 bg-green-500 rounded-lg flex items-center justify-center shadow-sm">
            <CheckCircle size={18} className="text-white" />
          </div>
        ) : (
          <div className="w-9 h-9 bg-red-500 rounded-lg flex items-center justify-center shadow-sm">
            <XCircle size={18} className="text-white" />
          </div>
        )}
        <div>
          <div className={`text-lg font-bold ${isAccepted ? "text-green-900" : "text-red-900"}`}>
            {verdict}
          </div>
          <div className={`text-xs ${isAccepted ? "text-green-700" : "text-red-700"}`}>
            Final recommendation
          </div>
        </div>
      </div>
    </div>
  );
};

const SummaryCard: React.FC<{ summary: string }> = ({ summary }) => (
  <div className="mb-8 bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
    <div className="bg-slate-50 px-5 py-4 border-b border-slate-200">
      <h2 className="font-bold text-slate-900 text-sm">Performance Summary</h2>
    </div>
    <div className="px-5 py-5">
      <p className="text-slate-700 leading-relaxed text-sm">
        {summary}
      </p>
    </div>
  </div>
);

const MetricCard: React.FC<{
  title: string;
  score: number;
  feedback: string;
  icon: React.ElementType;
  gradient: string;
}> = ({ title, score, feedback, icon: Icon, gradient }) => (
  <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden hover:shadow-sm transition-shadow">
    <div className={`bg-gradient-to-br from-${gradient.split(' ')[0].replace('from-', '')}-50 to-${gradient.split(' ')[1].replace('to-', '')}-50 px-5 py-4 border-b border-slate-200`}>
      <div className="flex items-center gap-3">
        <div className={`w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-xs`}>
          <Icon className={`text-${gradient.split(' ')[0].replace('from-', '')}-600`} size={16} />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-slate-900 text-sm">{title}</h3>
        </div>
        <div className={`text-2xl font-bold bg-gradient-to-br ${gradient} bg-clip-text text-transparent`}>
          {score}
        </div>
      </div>
    </div>
    <div className="px-5 py-4">
      <p className="text-slate-600 text-sm leading-relaxed">
        {feedback}
      </p>
    </div>
  </div>
);

const InsightCard: React.FC<{
  title: string;
  items: string[];
  icon: React.ElementType;
  gradient: string;
}> = ({ title, items, icon: Icon, gradient }) => (
  <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
    <div className={`bg-gradient-to-br from-${gradient.split(' ')[0].replace('from-', '')}-50 to-${gradient.split(' ')[1].replace('to-', '')}-50 px-5 py-4 border-b border-slate-200`}>
      <div className="flex items-center gap-2">
        <Icon size={16} className={`text-${gradient.split(' ')[0].replace('from-', '')}-600`} />
        <h4 className="font-bold text-slate-900 text-sm">{title}</h4>
      </div>
    </div>
    <div className="px-5 py-4">
      <div className="space-y-2.5">
        {items.map((item, i) => (
          <div key={i} className="flex items-start gap-2">
            <ChevronRight size={12} className={`text-${gradient.split(' ')[0].replace('from-', '')}-500 mt-0.5 flex-shrink-0`} />
            <p className="text-slate-700 text-sm leading-relaxed">{item}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);