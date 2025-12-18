import { NextRequest, NextResponse } from "next/server";
import { generateFeedback } from "@/lib/gemini";

export async function POST(request: NextRequest) {
  try {
    const { questions, responses } = await request.json();
    
    // Create a simple transcript for testing
    const transcript = questions
      .map((question: string, index: number) => {
        return `Q${index + 1}: ${question}\nA${index + 1}: ${responses[index] || "No response"}`;
      })
      .join("\n\n");

    console.log("Testing AI with transcript:", transcript);

    // Test the AI feedback generation
    const feedback = await generateFeedback(transcript, questions, {
      role: "Frontend Developer",
      level: "Mid-level", 
      techstack: ["React", "JavaScript"]
    });

    return NextResponse.json({ 
      success: true, 
      feedback,
      transcript 
    });
  } catch (error) {
    console.error("Error testing AI:", error);
    return NextResponse.json(
      { error: "Failed to test AI", details: error.message },
      { status: 500 }
    );
  }
}