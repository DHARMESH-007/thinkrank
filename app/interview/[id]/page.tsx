"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Mic, MicOff, Play, BarChart3 } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { Interview } from "@/types";

// Mock interview data - in a real app, this would come from an API
const mockInterview: Interview = {
  id: "1",
  role: "Frontend Developer",
  type: "Technical",
  techstack: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
  level: "Mid-level",
  questions: [
    "Can you explain the difference between React functional components and class components?",
    "How do you handle state management in a large React application?",
    "What are React hooks and how do they work?",
    "Explain the concept of virtual DOM in React",
    "How would you optimize the performance of a React application?"
  ],
  finalized: false,
  createdAt: new Date().toISOString(),
};

export default function InterviewPage() {
  const params = useParams();
  const router = useRouter();
  const [interview] = useState<Interview>(mockInterview);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [responses, setResponses] = useState<string[]>([]);
  const [isInterviewStarted, setIsInterviewStarted] = useState(false);
  const [isInterviewCompleted, setIsInterviewCompleted] = useState(false);

  const currentQuestion = interview.questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === interview.questions.length - 1;

  const startInterview = () => {
    setIsInterviewStarted(true);
    toast.success("Interview started! Answer the questions clearly.");
  };

  const toggleRecording = () => {
    if (isRecording) {
      // Stop recording
      setIsRecording(false);
      // In a real app, you would stop the speech recognition here
      toast.info("Recording stopped");
    } else {
      // Start recording
      setIsRecording(true);
      // In a real app, you would start speech recognition here
      toast.info("Recording started - speak your answer");
    }
  };

  const nextQuestion = () => {
    // Save current response
    const newResponses = [...responses];
    newResponses[currentQuestionIndex] = transcript || "No response recorded";
    setResponses(newResponses);
    
    if (isLastQuestion) {
      completeInterview(newResponses);
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setTranscript("");
      setIsRecording(false);
    }
  };

  const completeInterview = async (finalResponses: string[]) => {
    try {
      // In a real app, you would send the responses to generate feedback
      const response = await fetch(`/api/interview/${params.id}/complete`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          responses: finalResponses,
          questions: interview.questions,
        }),
      });

      if (response.ok) {
        setIsInterviewCompleted(true);
        toast.success("Interview completed! Generating feedback...");
        setTimeout(() => {
          router.push(`/interview/${params.id}/feedback`);
        }, 2000);
      }
    } catch (error) {
      console.error("Error completing interview:", error);
      toast.error("Failed to complete interview");
    }
  };

  // Simulate transcript updates (in a real app, this would come from speech recognition)
  useEffect(() => {
    if (isRecording) {
      const responses = [
        "I have experience with React and modern JavaScript frameworks...",
        "In my previous role, I worked on optimizing component performance...",
        "I believe in writing clean, maintainable code with proper testing...",
        "When facing challenges, I break them down into smaller problems...",
        "I stay updated with the latest technologies through continuous learning..."
      ];
      
      const interval = setInterval(() => {
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        setTranscript(prev => prev ? prev + " " + randomResponse : randomResponse);
      }, 3000);
      
      return () => clearInterval(interval);
    }
  }, [isRecording]);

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
                  <li>• Speak clearly and at a moderate pace</li>
                  <li>• Take your time to think before answering</li>
                  <li>• Provide specific examples when possible</li>
                  <li>• You can pause and resume recording as needed</li>
                  <li>• The AI will analyze your responses for feedback</li>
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

            {/* Recording Interface */}
            <Card className="card-gradient">
              <CardContent className="py-8">
                <div className="text-center space-y-6">
                  <div className="flex justify-center">
                    <Button
                      onClick={toggleRecording}
                      size="lg"
                      className={`w-20 h-20 rounded-full ${
                        isRecording
                          ? "bg-red-600 hover:bg-red-700"
                          : "bg-blue-600 hover:bg-blue-700"
                      }`}
                    >
                      {isRecording ? (
                        <MicOff className="h-8 w-8" />
                      ) : (
                        <Mic className="h-8 w-8" />
                      )}
                    </Button>
                  </div>
                  
                  <p className="text-slate-300">
                    {isRecording ? "Recording... Click to stop" : "Click to start recording your answer"}
                  </p>

                  {transcript && (
                    <div className="bg-slate-800 rounded-lg p-4 text-left">
                      <h4 className="font-semibold text-white mb-2">Your Response:</h4>
                      <p className="text-slate-300">{transcript}</p>
                    </div>
                  )}

                  <div className="flex gap-4 justify-center">
                    <Button
                      onClick={() => setTranscript("")}
                      variant="outline"
                      className="border-slate-600 hover:bg-slate-800"
                      disabled={!transcript}
                    >
                      Clear Response
                    </Button>
                    <Button
                      onClick={nextQuestion}
                      disabled={!transcript}
                      className="btn-primary"
                    >
                      {isLastQuestion ? "Complete Interview" : "Next Question"}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}