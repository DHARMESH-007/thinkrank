import { NextRequest, NextResponse } from "next/server";
import { generateInterviewQuestions } from "@/lib/gemini";
import { generateId } from "@/lib/utils";
import { Interview, InterviewFormData } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const body: InterviewFormData = await request.json();
    const { role, type, techstack, level, amount } = body;

    // Validate required fields
    if (!role || !techstack) {
      return NextResponse.json(
        { error: "Role and tech stack are required" },
        { status: 400 }
      );
    }

    // Generate interview questions using Gemini AI
    const questions = await generateInterviewQuestions(
      role,
      level,
      techstack,
      type,
      amount
    );

    // Create interview object
    const interview: Interview = {
      id: generateId(),
      role,
      type,
      techstack: techstack.split(",").map(tech => tech.trim()),
      level,
      questions,
      finalized: false,
      createdAt: new Date().toISOString(),
    };

    // In a real application, you would save this to a database
    // For demo purposes, we'll return the interview object
    // The client will store it in sessionStorage
    
    console.log("Created interview:", interview);
    return NextResponse.json(interview);
  } catch (error) {
    console.error("Error creating interview:", error);
    return NextResponse.json(
      { error: "Failed to create interview" },
      { status: 500 }
    );
  }
}