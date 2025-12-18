"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Star, Calendar, TrendingUp, TrendingDown, BarChart3 } from "lucide-react";
import Link from "next/link";
import { InterviewFeedback } from "@/types";
import { formatDate } from "@/lib/utils";
import { InterviewAnalytics } from "@/components/interview-analytics";

// Mock feedback data - used as fallback
const mockFeedback: InterviewFeedback = {
  id: "1",
  interviewId: "1",
  totalScore: 82,
  categoryScores: [
    {
      name: "Communication Skills",
      score: 85,
      comment: "Clear articulation and good structure in responses. Could benefit from more concise explanations."
    },
    {
      name: "Technical Knowledge",
      score: 88,
      comment: "Strong understanding of React concepts and modern development practices. Good use of examples."
    },
    {
      name: "Problem-Solving",
      score: 80,
      comment: "Solid analytical approach to problems. Could improve by discussing alternative solutions."
    },
    {
      name: "Cultural & Role Fit",
      score: 78,
      comment: "Shows good alignment with frontend development role. Could demonstrate more passion for the field."
    },
    {
      name: "Confidence & Clarity",
      score: 79,
      comment: "Generally confident responses with clear explanations. Some hesitation on complex topics."
    }
  ],
  strengths: [
    "Strong technical knowledge of React and modern JavaScript",
    "Clear communication and well-structured responses",
    "Good understanding of best practices and performance optimization",
    "Ability to provide concrete examples from experience"
  ],
  areasForImprovement: [
    "Be more concise in explanations while maintaining clarity",
    "Show more enthusiasm and passion for the role",
    "Discuss alternative approaches to problem-solving",
    "Prepare more specific examples for behavioral questions"
  ],
  finalAssessment: "Overall strong performance demonstrating solid technical skills and good communication abilities. The candidate shows a good understanding of frontend development concepts and can articulate their thoughts clearly. With some improvements in conciseness and showing more enthusiasm, this would be an excellent interview performance.",
  createdAt: new Date().toISOString(),
};

export default function FeedbackPage() {
  const params = useParams();
  const [feedback, setFeedback] = useState<InterviewFeedback | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        // First, try to get feedback from sessionStorage (most recent)
        const storedFeedback = sessionStorage.getItem(`feedback_${params.id}`);
        if (storedFeedback) {
          console.log("Using stored feedback from sessionStorage");
          const feedbackData = JSON.parse(storedFeedback);
          setFeedback(feedbackData);
          setLoading(false);
          return;
        }

        // If not in sessionStorage, try the API
        console.log("Fetching feedback from API");
        const response = await fetch(`/api/interview/${params.id}/feedback`);
        if (response.ok) {
          const feedbackData = await response.json();
          console.log("Got feedback from API:", feedbackData);
          setFeedback(feedbackData);
        } else {
          console.log("No feedback found in API, using mock data");
          // Fallback to mock data if no real feedback found
          setFeedback(mockFeedback);
        }
      } catch (error) {
        console.error("Error fetching feedback:", error);
        setError("Failed to load feedback");
        setFeedback(mockFeedback);
      } finally {
        setLoading(false);
      }
    };

    fetchFeedback();
  }, [params.id]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <Card className="card-gradient">
            <CardContent className="py-12">
              <BarChart3 className="h-16 w-16 text-blue-400 mx-auto mb-4 animate-pulse" />
              <h2 className="text-2xl font-bold text-white mb-2">Analyzing Your Performance</h2>
              <p className="text-slate-300 mb-6">
                Our AI is carefully reviewing your responses and generating detailed feedback...
              </p>
              <div className="animate-pulse">
                <div className="h-2 bg-blue-400 rounded-full w-3/4 mx-auto"></div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (error || !feedback) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <Card className="card-gradient">
            <CardContent className="py-12">
              <p className="text-red-400 mb-4">Error loading feedback</p>
              <Link href="/">
                <Button className="btn-primary">Back to Dashboard</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-green-400";
    if (score >= 70) return "text-yellow-400";
    return "text-red-400";
  };

  const getScoreIcon = (score: number) => {
    if (score >= 85) return <TrendingUp className="h-4 w-4 text-green-400" />;
    if (score >= 70) return <BarChart3 className="h-4 w-4 text-yellow-400" />;
    return <TrendingDown className="h-4 w-4 text-red-400" />;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/">
            <Button variant="outline" size="icon" className="border-slate-600 hover:bg-slate-800">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-white">Interview Feedback</h1>
            <div className="flex items-center gap-4 mt-2 text-slate-400">
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4" />
                <span>Overall Score: </span>
                <span className={`font-bold ${getScoreColor(feedback.totalScore)}`}>
                  {feedback.totalScore}/100
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{formatDate(feedback.createdAt)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Analytics Dashboard */}
        <InterviewAnalytics feedback={feedback} />

        {/* Overall Assessment */}
        <Card className="card-gradient mb-8">
          <CardHeader>
            <CardTitle className="text-white">Overall Assessment</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-300 leading-relaxed">{feedback.finalAssessment}</p>
          </CardContent>
        </Card>

        {/* Category Scores */}
        <Card className="card-gradient mb-8">
          <CardHeader>
            <CardTitle className="text-white">Detailed Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {feedback.categoryScores.map((category, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {getScoreIcon(category.score)}
                    <h3 className="font-semibold text-white">{category.name}</h3>
                  </div>
                  <Badge 
                    variant="outline" 
                    className={`${getScoreColor(category.score)} border-current`}
                  >
                    {category.score}/100
                  </Badge>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 ${
                      category.score >= 85 ? 'bg-green-400' :
                      category.score >= 70 ? 'bg-yellow-400' : 'bg-red-400'
                    }`}
                    style={{ width: `${category.score}%` }}
                  />
                </div>
                <p className="text-slate-400 text-sm">{category.comment}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Strengths and Areas for Improvement */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Card className="card-gradient">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-400" />
                Strengths
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {feedback.strengths.map((strength, index) => (
                  <li key={index} className="flex items-start gap-2 text-slate-300">
                    <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0" />
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="card-gradient">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-yellow-400" />
                Areas for Improvement
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {feedback.areasForImprovement.map((area, index) => (
                  <li key={index} className="flex items-start gap-2 text-slate-300">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/" className="flex-1">
            <Button variant="outline" className="w-full border-slate-600 hover:bg-slate-800">
              Back to Dashboard
            </Button>
          </Link>
          <Link href={`/interview/${params.id}`} className="flex-1">
            <Button className="w-full btn-primary">
              Retake Interview
            </Button>
          </Link>
          <Link href="/interview/create" className="flex-1">
            <Button className="w-full btn-primary">
              Create New Interview
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}