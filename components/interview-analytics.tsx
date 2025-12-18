"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Target, Clock, Award } from "lucide-react";
import { InterviewFeedback } from "@/types";

interface InterviewAnalyticsProps {
  feedback: InterviewFeedback;
}

export function InterviewAnalytics({ feedback }: InterviewAnalyticsProps) {
  const averageScore = Math.round(
    feedback.categoryScores.reduce((sum, category) => sum + category.score, 0) / 
    feedback.categoryScores.length
  );

  const topCategory = feedback.categoryScores.reduce((prev, current) => 
    prev.score > current.score ? prev : current
  );

  const lowestCategory = feedback.categoryScores.reduce((prev, current) => 
    prev.score < current.score ? prev : current
  );

  const getPerformanceLevel = (score: number) => {
    if (score >= 90) return { label: "Excellent", color: "bg-green-500", textColor: "text-green-400" };
    if (score >= 80) return { label: "Good", color: "bg-blue-500", textColor: "text-blue-400" };
    if (score >= 70) return { label: "Average", color: "bg-yellow-500", textColor: "text-yellow-400" };
    if (score >= 60) return { label: "Below Average", color: "bg-orange-500", textColor: "text-orange-400" };
    return { label: "Needs Improvement", color: "bg-red-500", textColor: "text-red-400" };
  };

  const performance = getPerformanceLevel(feedback.totalScore);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {/* Overall Score */}
      <Card className="card-gradient">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Overall Score</p>
              <p className="text-2xl font-bold text-white">{feedback.totalScore}/100</p>
              <Badge variant="outline" className={`mt-2 ${performance.textColor} border-current`}>
                {performance.label}
              </Badge>
            </div>
            <div className="relative">
              <div className="w-16 h-16 rounded-full border-4 border-slate-700 flex items-center justify-center">
                <div 
                  className={`w-12 h-12 rounded-full ${performance.color} flex items-center justify-center`}
                >
                  <Award className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Average Score */}
      <Card className="card-gradient">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Category Average</p>
              <p className="text-2xl font-bold text-white">{averageScore}/100</p>
              <p className="text-xs text-slate-500 mt-1">Across all categories</p>
            </div>
            <Target className="h-8 w-8 text-blue-400" />
          </div>
        </CardContent>
      </Card>

      {/* Top Performance */}
      <Card className="card-gradient">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Top Performance</p>
              <p className="text-lg font-semibold text-white truncate">{topCategory.name}</p>
              <p className="text-sm text-green-400">{topCategory.score}/100</p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-400" />
          </div>
        </CardContent>
      </Card>

      {/* Improvement Area */}
      <Card className="card-gradient">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Focus Area</p>
              <p className="text-lg font-semibold text-white truncate">{lowestCategory.name}</p>
              <p className="text-sm text-yellow-400">{lowestCategory.score}/100</p>
            </div>
            <TrendingDown className="h-8 w-8 text-yellow-400" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}