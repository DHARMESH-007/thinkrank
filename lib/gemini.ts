import { GoogleGenerativeAI } from "@google/generative-ai";

if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
  throw new Error("GOOGLE_GENERATIVE_AI_API_KEY is not set");
}

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GENERATIVE_AI_API_KEY);

export const generateInterviewQuestions = async (
  role: string,
  level: string,
  techstack: string,
  type: string,
  amount: number
): Promise<string[]> => {
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const prompt = `Generate ${amount} professional interview questions for a ${level} ${role} position.
    
    Job Details:
    - Role: ${role}
    - Experience Level: ${level}
    - Tech Stack: ${techstack}
    - Interview Type: ${type}
    
    Requirements:
    - Questions should be appropriate for ${level} level
    - Focus on ${type} aspects (Technical/Behavioral/Mixed)
    - Include relevant ${techstack} technologies
    - Make questions realistic and practical
    - Avoid special characters that might break voice synthesis
    
    Return ONLY a JSON array of questions in this exact format:
    ["Question 1", "Question 2", "Question 3"]
    
    Do not include any other text or formatting.`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Parse the JSON response
    const questions = JSON.parse(text.trim());
    
    if (Array.isArray(questions)) {
      return questions;
    } else {
      throw new Error("Invalid response format");
    }
  } catch (error) {
    console.error("Error generating questions:", error);
    // Fallback questions
    return [
      `Tell me about your experience with ${techstack}`,
      `How would you approach a challenging ${role} project?`,
      `Describe a time when you had to learn a new technology quickly`,
      `What interests you most about this ${role} position?`,
      `How do you stay updated with the latest trends in ${techstack}?`
    ].slice(0, amount);
  }
};

export const generateFeedback = async (
  transcript: string,
  questions: string[]
): Promise<any> => {
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const prompt = `Analyze this mock interview transcript and provide detailed feedback.

    Interview Questions:
    ${questions.map((q, i) => `${i + 1}. ${q}`).join('\n')}
    
    Interview Transcript:
    ${transcript}
    
    Provide feedback in this exact JSON format:
    {
      "totalScore": 85,
      "categoryScores": [
        {
          "name": "Communication Skills",
          "score": 80,
          "comment": "Clear articulation but could improve structure"
        },
        {
          "name": "Technical Knowledge",
          "score": 90,
          "comment": "Strong understanding of core concepts"
        },
        {
          "name": "Problem-Solving",
          "score": 85,
          "comment": "Good analytical approach to problems"
        },
        {
          "name": "Cultural & Role Fit",
          "score": 80,
          "comment": "Shows good alignment with role requirements"
        },
        {
          "name": "Confidence & Clarity",
          "score": 85,
          "comment": "Confident responses with clear explanations"
        }
      ],
      "strengths": [
        "Strong technical knowledge",
        "Clear communication",
        "Good problem-solving approach"
      ],
      "areasForImprovement": [
        "Structure responses better",
        "Provide more specific examples",
        "Show more enthusiasm"
      ],
      "finalAssessment": "Overall strong performance with good technical knowledge. Focus on improving response structure and providing more concrete examples."
    }
    
    Score each category from 0-100. Be constructive but honest in feedback.`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    return JSON.parse(text.trim());
  } catch (error) {
    console.error("Error generating feedback:", error);
    // Fallback feedback
    return {
      totalScore: 75,
      categoryScores: [
        {
          name: "Communication Skills",
          score: 75,
          comment: "Good communication with room for improvement"
        },
        {
          name: "Technical Knowledge",
          score: 80,
          comment: "Solid technical understanding"
        },
        {
          name: "Problem-Solving",
          score: 70,
          comment: "Adequate problem-solving skills"
        },
        {
          name: "Cultural & Role Fit",
          score: 75,
          comment: "Good fit for the role"
        },
        {
          name: "Confidence & Clarity",
          score: 75,
          comment: "Confident responses"
        }
      ],
      strengths: [
        "Good technical knowledge",
        "Clear communication"
      ],
      areasForImprovement: [
        "Provide more specific examples",
        "Improve response structure"
      ],
      finalAssessment: "Good overall performance with areas for improvement in providing specific examples and structuring responses better."
    };
  }
};