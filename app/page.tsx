import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Users, Target, Zap, ArrowRight, Star, CheckCircle, Sparkles } from "lucide-react";
import Link from "next/link";
import { InterviewList } from "@/components/interview-list";

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="text-center mb-12 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center mb-4">
            <Brain className="h-16 w-16 text-blue-400 mr-4" />
            <h1 className="text-5xl md:text-6xl font-bold text-gradient">
              ThinkRank
            </h1>
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold text-white mb-6">
            Think Smart, Rank Higher
          </h2>
          <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-8">
            Master your interviews with ThinkRank's AI-powered practice platform. 
            Get personalized feedback and land your dream job.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/interview/create">
              <Button className="btn-primary text-lg px-8 py-4">
                <Sparkles className="mr-2 h-5 w-5" />
                Start Your First Interview
              </Button>
            </Link>
            <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800 text-lg px-8 py-4">
              Watch Demo
            </Button>
          </div>
        </div>
      </section>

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
                Ready to think smart and rank higher?
              </h2>
              <p className="text-slate-300 text-lg">
                Start your ThinkRank journey with personalized AI interviews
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
        <Card className="card-gradient hover:scale-105 transition-transform duration-300">
          <CardHeader>
            <Brain className="h-12 w-12 text-blue-400 mb-4" />
            <CardTitle className="text-white">AI-Powered Questions</CardTitle>
            <CardDescription className="text-slate-300">
              Get personalized interview questions based on your role, experience level, and tech stack using Google's advanced Gemini AI
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="card-gradient hover:scale-105 transition-transform duration-300">
          <CardHeader>
            <Target className="h-12 w-12 text-green-400 mb-4" />
            <CardTitle className="text-white">Detailed Analytics</CardTitle>
            <CardDescription className="text-slate-300">
              Receive comprehensive feedback with scoring across multiple categories and personalized improvement recommendations
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="card-gradient hover:scale-105 transition-transform duration-300">
          <CardHeader>
            <Zap className="h-12 w-12 text-yellow-400 mb-4" />
            <CardTitle className="text-white">Professional Experience</CardTitle>
            <CardDescription className="text-slate-300">
              Practice with technical, behavioral, or mixed interview formats in a realistic, professional environment
            </CardDescription>
          </CardHeader>
        </Card>
      </div>

      {/* Benefits Section */}
      <Card className="card-gradient mb-12">
        <CardHeader>
          <CardTitle className="text-white text-center text-2xl mb-8">
            Why Choose ThinkRank?
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-white">Personalized Experience</h3>
                  <p className="text-slate-300 text-sm">Tailored questions based on your specific role and tech stack</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-white">Instant Feedback</h3>
                  <p className="text-slate-300 text-sm">Get detailed analysis immediately after completing your interview</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-white">Multiple Difficulty Levels</h3>
                  <p className="text-slate-300 text-sm">From junior to senior level questions adapted to your experience</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-white">Professional Quality</h3>
                  <p className="text-slate-300 text-sm">Industry-standard questions used by top tech companies</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-white">Progress Tracking</h3>
                  <p className="text-slate-300 text-sm">Monitor your improvement over time with detailed analytics</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-white">Unlimited Practice</h3>
                  <p className="text-slate-300 text-sm">Take as many interviews as you need to feel confident</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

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