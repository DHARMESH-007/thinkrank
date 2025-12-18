import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Users, Target, Zap, ArrowRight, Star } from "lucide-react";
import Link from "next/link";
import { InterviewList } from "@/components/interview-list";

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <header className="text-center mb-12">
        <div className="flex items-center justify-center mb-4">
          <Brain className="h-12 w-12 text-blue-400 mr-3" />
          <h1 className="text-4xl font-bold text-gradient">
            AI Mock Interview System
          </h1>
        </div>
        <p className="text-xl text-slate-300 max-w-2xl mx-auto">
          Prepare for your dream job with AI-powered mock interviews. 
          Get personalized feedback and improve your interview skills.
        </p>
      </header>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <Card className="card-gradient text-center">
          <CardContent className="pt-6">
            <div className="flex items-center justify-center mb-2">
              <Users className="h-8 w-8 text-blue-400" />
            </div>
            <div className="text-2xl font-bold text-white">10K+</div>
            <p className="text-slate-400">Interviews Conducted</p>
          </CardContent>
        </Card>
        
        <Card className="card-gradient text-center">
          <CardContent className="pt-6">
            <div className="flex items-center justify-center mb-2">
              <Target className="h-8 w-8 text-green-400" />
            </div>
            <div className="text-2xl font-bold text-white">95%</div>
            <p className="text-slate-400">Success Rate</p>
          </CardContent>
        </Card>
        
        <Card className="card-gradient text-center">
          <CardContent className="pt-6">
            <div className="flex items-center justify-center mb-2">
              <Zap className="h-8 w-8 text-yellow-400" />
            </div>
            <div className="text-2xl font-bold text-white">50+</div>
            <p className="text-slate-400">Job Roles</p>
          </CardContent>
        </Card>
        
        <Card className="card-gradient text-center">
          <CardContent className="pt-6">
            <div className="flex items-center justify-center mb-2">
              <Star className="h-8 w-8 text-purple-400" />
            </div>
            <div className="text-2xl font-bold text-white">4.9/5</div>
            <p className="text-slate-400">User Rating</p>
          </CardContent>
        </Card>
      </div>

      {/* CTA Section */}
      <Card className="card-gradient mb-12">
        <CardContent className="p-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0">
              <h2 className="text-3xl font-bold text-white mb-2">
                Ready to ace your next interview?
              </h2>
              <p className="text-slate-300 text-lg">
                Create your first AI-powered mock interview in minutes
              </p>
            </div>
            <Link href="/interview/create">
              <Button className="btn-primary text-lg px-8 py-3">
                Start Interview
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <Card className="card-gradient">
          <CardHeader>
            <Brain className="h-12 w-12 text-blue-400 mb-4" />
            <CardTitle className="text-white">AI-Powered Questions</CardTitle>
            <CardDescription className="text-slate-300">
              Get personalized interview questions based on your role, experience level, and tech stack
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="card-gradient">
          <CardHeader>
            <Target className="h-12 w-12 text-green-400 mb-4" />
            <CardTitle className="text-white">Real-time Feedback</CardTitle>
            <CardDescription className="text-slate-300">
              Receive instant, detailed feedback on your performance with actionable improvement tips
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="card-gradient">
          <CardHeader>
            <Zap className="h-12 w-12 text-yellow-400 mb-4" />
            <CardTitle className="text-white">Multiple Formats</CardTitle>
            <CardDescription className="text-slate-300">
              Practice with technical, behavioral, or mixed interview formats tailored to your needs
            </CardDescription>
          </CardHeader>
        </Card>
      </div>

      {/* Recent Interviews */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Your Recent Interviews</h2>
          <Link href="/interview/create">
            <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
              Create New Interview
            </Button>
          </Link>
        </div>
        <InterviewList />
      </section>
    </div>
  );
}