export interface IInterviewFeedback {
  communication: {
    score: number;
    feedback: string;
  };

  technical: {
    score: number;
    feedback: string;
  };

  strengths: string[];
  mistakes: string[];
  improvements: string[];

  finalRating: number;
  verdict: "Accepted" | "Rejected";

  summary: string;
}
