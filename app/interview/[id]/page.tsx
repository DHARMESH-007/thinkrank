"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Play, BarChart3, Edit3, Save } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { Interview } from "@/types";

export default function InterviewPage() {
  const params = useParams();
  const router = useRouter();
  const [interview, setInterview] = useState<Interview | null>(null);
  const [loadingInterview, setLoadingInterview] = useState(true);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [currentAnswer, setCurrentAnswer] = useState("");
  const [responses, setResponses] = useState<string[]>([]);
  const [isInterviewStarted, setIsInterviewStarted] = useState(false);
  const [isInterviewCompleted, setIsInterviewCompleted] = useState(false);

  useEffect(() => {
    // Load interview from sessionStorage
    const loadInterview = () => {
      try {
        const storedInterviews = JSON.parse(sessionStorage.getItem('user_interviews') || '[]');
        const foundInterview = storedInterviews.find((int: Interview) => int.id === params.id);
        
        if (foundInterview) {
          setInterview(foundInterview);
        } else {
          toast.error("Interview not found");
          router.push('/');
        }
      } catch (error) {
        console.error('Error loading interview:', error);
        toast.error("Error loading interview");
        router.push('/');
      } finally {
        setLoadingInterview(false);
      }
    };

    loadInterview();
  }, [params.id, router]);

  if (loadingInterview) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <Card className="card-gradient">
            <CardContent className="py-12">
              <div className="animate-pulse">
                <BarChart3 className="h-16 w-16 text-blue-400 mx-auto mb-4" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Loading Interview</h2>
              <p className="text-slate-300">Please wait while we prepare your interview...</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (!interview) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <Card className="card-gradient">
            <CardContent className="py-12">
              <h2 className="text-2xl font-bold text-white mb-2">Interview Not Found</h2>
              <p className="text-slate-300 mb-6">The interview you're looking for doesn't exist.</p>
              <Link href="/">
                <Button className="btn-primary">Back to Dashboard</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const currentQuestion = interview.questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === interview.questions.length - 1;

  const startInterview = () => {
    setIsInterviewStarted(true);
    toast.success("Interview started! Type your answers in the text area below.");
  };

  const nextQuestion = () => {
    if (!currentAnswer.trim()) {
      toast.error("Please provide an answer before proceeding.");
      return;
    }

    // Save current response
    const newResponses = [...responses];
    newResponses[currentQuestionIndex] = currentAnswer.trim();
    setResponses(newResponses);
    
    if (isLastQuestion) {
      completeInterview(newResponses);
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setCurrentAnswer("");
      toast.success("Answer saved! Moving to next question.");
    }
  };

  const completeInterview = async (finalResponses: string[]) => {
    try {
      setIsInterviewCompleted(true);
      toast.success("Interview completed! AI is analyzing your responses...");
      
      // Send responses to generate real AI feedback
      const response = await fetch(`/api/interview/${params.id}/complete`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          responses: finalResponses,
          questions: interview.questions,
          interviewDetails: {
            role: interview.role,
            level: interview.level,
            techstack: interview.techstack,
          },
        }),
      });

      if (response.ok) {
        const result = await response.json();
        console.log("Interview completed successfully:", result);
        
        // Store feedback in sessionStorage for the feedback page
        if (result.feedback) {
          sessionStorage.setItem(`feedback_${params.id}`, JSON.stringify(result.feedback));
        }
        
        toast.success("AI analysis complete! Redirecting to feedback...");
        setTimeout(() => {
          router.push(`/interview/${params.id}/feedback`);
        }, 2000);
      } else {
        throw new Error("Failed to generate feedback");
      }
    } catch (error) {
      console.error("Error completing interview:", error);
      toast.error("Failed to complete interview. Please try again.");
      setIsInterviewCompleted(false);
    }
  };



  if (isInterviewCompleted) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <Card className="card-gradient">
            <CardContent className="py-12">
              <BarChart3 className="h-16 w-16 text-green-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-white mb-2">Interview Completed!</h2>
              <p className="text-slate-300 mb-6">
                Your responses are being analyzed. You'll be redirected to the feedback page shortly.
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
            <h1 className="text-2xl font-bold text-white">{interview.role} Interview</h1>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="secondary">{interview.type}</Badge>
              <Badge variant="secondary">{interview.level}</Badge>
              <span className="text-slate-400">•</span>
              <span className="text-slate-400">{interview.questions.length} questions</span>
            </div>
          </div>
        </div>

        {!isInterviewStarted ? (
          /* Pre-Interview Setup */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="card-gradient">
              <CardHeader>
                <CardTitle className="text-white">Interview Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-white mb-2">Role</h3>
                  <p className="text-slate-300">{interview.role}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-2">Tech Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {interview.techstack.map((tech) => (
                      <Badge key={tech} variant="outline">{tech}</Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-2">Questions</h3>
                  <p className="text-slate-300">{interview.questions.length} questions prepared</p>
                </div>
              </CardContent>
            </Card>

            <Card className="card-gradient">
              <CardHeader>
                <CardTitle className="text-white">Instructions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-slate-300">
                  <li>• Type your answers in the text area provided</li>
                  <li>• Take your time to craft thoughtful responses</li>
                  <li>• Provide specific examples and details</li>
                  <li>• You can edit your answer before submitting</li>
                  <li>• The AI will analyze your written responses for feedback</li>
                </ul>
                <Button onClick={startInterview} className="w-full btn-primary mt-6">
                  <Play className="mr-2 h-5 w-5" />
                  Start Interview
                </Button>
              </CardContent>
            </Card>
          </div>
        ) : (
          /* Interview Interface */
          <div className="space-y-8">
            {/* Progress */}
            <div className="flex items-center justify-between">
              <span className="text-slate-400">
                Question {currentQuestionIndex + 1} of {interview.questions.length}
              </span>
              <div className="flex-1 mx-4">
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div
                    className="bg-blue-400 h-2 rounded-full transition-all duration-300"
                    style={{
                      width: `${((currentQuestionIndex + 1) / interview.questions.length) * 100}%`,
                    }}
                  />
                </div>
              </div>
              <span className="text-slate-400">
                {Math.round(((currentQuestionIndex + 1) / interview.questions.length) * 100)}%
              </span>
            </div>

            {/* Question */}
            <Card className="card-gradient">
              <CardHeader>
                <CardTitle className="text-white text-xl">
                  {currentQuestion}
                </CardTitle>
              </CardHeader>
            </Card>

            {/* Answer Input Interface */}
            <Card className="card-gradient">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Edit3 className="h-5 w-5 text-blue-400" />
                  Your Answer
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Textarea
                    placeholder="Type your answer here... Take your time to provide a detailed response."
                    value={currentAnswer}
                    onChange={(e) => setCurrentAnswer(e.target.value)}
                    className="min-h-[200px] bg-slate-800 border-slate-600 text-white placeholder:text-slate-400 resize-none"
                    rows={8}
                  />
                  <div className="flex justify-between items-center text-sm text-slate-400">
                    <span>
                      {currentAnswer.length} characters
                    </span>
                    <span>
                      Question {currentQuestionIndex + 1} of {interview.questions.length}
                    </span>
                  </div>
                </div>

                <div className="flex gap-4 justify-center">
                  <Button
                    onClick={() => setCurrentAnswer("")}
                    variant="outline"
                    className="border-slate-600 hover:bg-slate-800"
                    disabled={!currentAnswer.trim()}
                  >
                    Clear Answer
                  </Button>
                  <Button
                    onClick={nextQuestion}
                    disabled={!currentAnswer.trim()}
                    className="btn-primary"
                  >
                    <Save className="mr-2 h-4 w-4" />
                    {isLastQuestion ? "Complete Interview" : "Next Question"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}