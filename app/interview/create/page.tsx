"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Sparkles, Loader2 } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { InterviewFormData } from "@/types";

export default function CreateInterviewPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<InterviewFormData>({
    role: "",
    type: "Technical",
    techstack: "",
    level: "Mid-level",
    amount: 5,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.role || !formData.techstack) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsLoading(true);
    
    try {
      const response = await fetch("/api/interview/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to create interview");
      }

      const interview = await response.json();
      
      // Store interview in sessionStorage for demo purposes
      const existingInterviews = JSON.parse(sessionStorage.getItem('user_interviews') || '[]');
      existingInterviews.push(interview);
      sessionStorage.setItem('user_interviews', JSON.stringify(existingInterviews));
      
      toast.success("Interview created successfully!");
      router.push(`/interview/${interview.id}`);
    } catch (error) {
      console.error("Error creating interview:", error);
      toast.error("Failed to create interview. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/">
            <Button variant="outline" size="icon" className="border-slate-600 hover:bg-slate-800">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-white">Create New Interview</h1>
            <p className="text-slate-400">Set up your ThinkRank AI interview session</p>
          </div>
        </div>

        {/* Form */}
        <Card className="form-container">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Sparkles className="h-6 w-6 text-blue-400" />
              Interview Configuration
            </CardTitle>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Job Role */}
              <div className="space-y-2">
                <Label htmlFor="role" className="text-slate-300">
                  Job Role *
                </Label>
                <Input
                  id="role"
                  placeholder="e.g., Frontend Developer, Data Scientist, Product Manager"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="bg-slate-800 border-slate-600 text-white placeholder:text-slate-400"
                  required
                />
              </div>

              {/* Interview Type */}
              <div className="space-y-2">
                <Label className="text-slate-300">Interview Type</Label>
                <Select
                  value={formData.type}
                  onValueChange={(value: "Technical" | "Behavioral" | "Mixed") =>
                    setFormData({ ...formData, type: value })
                  }
                >
                  <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-600">
                    <SelectItem value="Technical">Technical</SelectItem>
                    <SelectItem value="Behavioral">Behavioral</SelectItem>
                    <SelectItem value="Mixed">Mixed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Tech Stack */}
              <div className="space-y-2">
                <Label htmlFor="techstack" className="text-slate-300">
                  Tech Stack / Skills *
                </Label>
                <Input
                  id="techstack"
                  placeholder="e.g., React, Node.js, Python, AWS, Machine Learning"
                  value={formData.techstack}
                  onChange={(e) => setFormData({ ...formData, techstack: e.target.value })}
                  className="bg-slate-800 border-slate-600 text-white placeholder:text-slate-400"
                  required
                />
                <p className="text-sm text-slate-500">
                  Separate multiple technologies with commas
                </p>
              </div>

              {/* Experience Level */}
              <div className="space-y-2">
                <Label className="text-slate-300">Experience Level</Label>
                <Select
                  value={formData.level}
                  onValueChange={(value: "Junior" | "Mid-level" | "Senior" | "Lead") =>
                    setFormData({ ...formData, level: value })
                  }
                >
                  <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-600">
                    <SelectItem value="Junior">Junior (0-2 years)</SelectItem>
                    <SelectItem value="Mid-level">Mid-level (2-5 years)</SelectItem>
                    <SelectItem value="Senior">Senior (5+ years)</SelectItem>
                    <SelectItem value="Lead">Lead (8+ years)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Number of Questions */}
              <div className="space-y-2">
                <Label htmlFor="amount" className="text-slate-300">
                  Number of Questions
                </Label>
                <Select
                  value={formData.amount.toString()}
                  onValueChange={(value) =>
                    setFormData({ ...formData, amount: parseInt(value) })
                  }
                >
                  <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-600">
                    <SelectItem value="3">3 Questions (Quick)</SelectItem>
                    <SelectItem value="5">5 Questions (Standard)</SelectItem>
                    <SelectItem value="7">7 Questions (Comprehensive)</SelectItem>
                    <SelectItem value="10">10 Questions (Extensive)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full btn-primary text-lg py-3"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Generating Interview...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-5 w-5" />
                    Create Interview
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}