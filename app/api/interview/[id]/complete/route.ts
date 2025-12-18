import { NextRequest, NextResponse } from "next/server";
import { generateFeedback } from "@/lib/gemini";
import { generateId } from "@/lib/utils";

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { responses, questions } = await request.json();

    if (!responses || !questions) {
      return NextResponse.json(
        { error: "Responses and questions are required" },
        { status: 400 }
      );
    }

    // Create transcript from responses and questions
    const transcript = questions
      .map((question: string, index: number) => {
        return `Q${index + 1}: ${question}\nA${index + 1}: ${responses[index] || "No response"}`;
      })
      .join("\n\n");

    // Generate feedback using Gemini AI
    const feedbackData = await generateFeedback(transcript, questions);

    // Create feedback object
    const feedback = {
      id: generateId(),
      interviewId: params.id,
      ...feedbackData,
      createdAt: new Date().toISOString(),
    };

    // In a real application, you would save this to a database
    
    return NextResponse.json({ success: true, feedback });
  } catch (error) {
    console.error("Error completing interview:", error);
    return NextResponse.json(
      { error: "Failed to complete interview" },
      { status: 500 }
    );
  }
}