"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Play, BarChart3 } from "lucide-react";
import Link from "next/link";
import { Interview } from "@/types";
import { formatDate } from "@/lib/utils";

export function InterviewList() {
  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load interviews from sessionStorage (in production, use database)
    const loadInterviews = () => {
      try {
        const storedInterviews = sessionStorage.getItem('user_interviews');
        if (storedInterviews) {
          setInterviews(JSON.parse(storedInterviews));
        }
      } catch (error) {
        console.error('Error loading interviews:', error);
      } finally {
        setLoading(false);
      }
    };

    loadInterviews();
  }, []);

  if (loading) {
    return (
      <Card className="card-gradient">
        <CardContent className="flex flex-col items-center justify-center py-12">
          <div className="animate-pulse">
            <BarChart3 className="h-12 w-12 text-slate-400 mb-4" />
          </div>
          <p className="text-slate-400">Loading your interviews...</p>
        </CardContent>
      </Card>
    );
  }

  if (interviews.length === 0) {
    return (
      <Card className="card-gradient">
        <CardContent className="flex flex-col items-center justify-center py-12">
          <BarChart3 className="h-12 w-12 text-slate-400 mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No interviews yet</h3>
          <p className="text-slate-400 text-center mb-6">
            Create your first AI-powered mock interview to get started
          </p>
          <Link href="/interview/create">
            <Button className="btn-primary">
              Create Your First Interview
            </Button>
          </Link>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {interviews.map((interview) => (
        <Card key={interview.id} className="interview-card group">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <CardTitle className="text-lg text-white group-hover:text-blue-400 transition-colors">
                {interview.role}
              </CardTitle>
              <Badge 
                variant={interview.finalized ? "default" : "secondary"}
                className={interview.finalized ? "bg-green-600" : "bg-yellow-600"}
              >
                {interview.finalized ? "Completed" : "Draft"}
              </Badge>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {interview.techstack.slice(0, 3).map((tech) => (
                <Badge key={tech} variant="outline" className="text-xs">
                  {tech}
                </Badge>
              ))}
              {interview.techstack.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{interview.techstack.length - 3} more
                </Badge>
              )}
            </div>
            
            <div className="flex items-center gap-4 text-sm text-slate-400">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {formatDate(interview.createdAt)}
              </div>
            </div>
            
            <div className="flex items-center gap-2 text-sm">
              <Badge variant="secondary">{interview.type}</Badge>
              <Badge variant="secondary">{interview.level}</Badge>
            </div>
            
            <div className="flex gap-2 pt-2">
              <Link href={`/interview/${interview.id}`} className="flex-1">
                <Button className="w-full btn-primary">
                  <Play className="h-4 w-4 mr-2" />
                  {interview.finalized ? "Retake" : "Start"}
                </Button>
              </Link>
              
              {interview.finalized && (
                <Link href={`/interview/${interview.id}/feedback`}>
                  <Button variant="outline" size="icon" className="border-slate-600 hover:bg-slate-800">
                    <BarChart3 className="h-4 w-4" />
                  </Button>
                </Link>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}