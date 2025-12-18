export interface Interview {
  id: string;
  userId?: string;
  role: string;
  type: "Technical" | "Behavioral" | "Mixed";
  techstack: string[];
  level: "Junior" | "Mid-level" | "Senior" | "Lead";
  questions: string[];
  finalized: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface InterviewFeedback {
  id: string;
  interviewId: string;
  totalScore: number;
  categoryScores: CategoryScore[];
  strengths: string[];
  areasForImprovement: string[];
  finalAssessment: string;
  createdAt: string;
}

export interface CategoryScore {
  name: string;
  score: number;
  comment: string;
}

export interface InterviewFormData {
  role: string;
  type: "Technical" | "Behavioral" | "Mixed";
  techstack: string;
  level: "Junior" | "Mid-level" | "Senior" | "Lead";
  amount: number;
}