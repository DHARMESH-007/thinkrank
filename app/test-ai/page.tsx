"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

export default function TestAIPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const testGoodAnswer = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/test-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questions: ["What is React and how does it work?"],
          responses: ["React is a JavaScript library for building user interfaces. It uses a virtual DOM for efficient updates, components for reusable UI elements, and follows a declarative programming paradigm. React uses JSX syntax and has features like hooks for state management and lifecycle methods."]
        })
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const testBadAnswer = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/test-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questions: ["What is React and how does it work?"],
          responses: ["React is a database management system used for storing data in tables. It uses SQL queries and is similar to MySQL."]
        })
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8">AI Feedback Test</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <Button 
            onClick={testGoodAnswer} 
            disabled={loading}
            className="btn-primary"
          >
            Test Good Answer
          </Button>
          <Button 
            onClick={testBadAnswer} 
            disabled={loading}
            className="btn-secondary"
          >
            Test Bad Answer
          </Button>
        </div>

        {loading && (
          <Card className="card-gradient mb-8">
            <CardContent className="p-8 text-center">
              <p className="text-white">AI is analyzing the response...</p>
            </CardContent>
          </Card>
        )}

        {result && (
          <Card className="card-gradient">
            <CardHeader>
              <CardTitle className="text-white">AI Feedback Result</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="text-white font-semibold">Total Score:</h3>
                  <p className="text-slate-300">{result.feedback?.totalScore}/100</p>
                </div>
                
                <div>
                  <h3 className="text-white font-semibold">Category Scores:</h3>
                  {result.feedback?.categoryScores?.map((category: any, index: number) => (
                    <div key={index} className="ml-4 mb-2">
                      <p className="text-slate-300">
                        <strong>{category.name}:</strong> {category.score}/100
                      </p>
                      <p className="text-slate-400 text-sm">{category.comment}</p>
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="text-white font-semibold">Final Assessment:</h3>
                  <p className="text-slate-300">{result.feedback?.finalAssessment}</p>
                </div>

                <details className="mt-4">
                  <summary className="text-white cursor-pointer">Raw Response</summary>
                  <pre className="text-slate-400 text-xs mt-2 overflow-auto">
                    {JSON.stringify(result, null, 2)}
                  </pre>
                </details>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}