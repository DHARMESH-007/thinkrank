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
  questions: string[],
  interviewDetails?: { role: string; level: string; techstack: string[] }
): Promise<any> => {
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const prompt = `You are a professional interview evaluator. Analyze this mock interview transcript critically and provide honest, accurate feedback. Be strict in your evaluation - do not give high scores for poor answers.

    Interview Context:
    ${interviewDetails ? `Role: ${interviewDetails.role}
    Experience Level: ${interviewDetails.level}
    Tech Stack: ${interviewDetails.techstack.join(', ')}` : ''}
    
    Interview Questions and Answers:
    ${questions.map((q, i) => `
    Q${i + 1}: ${q}
    A${i + 1}: ${transcript.split('\n\n')[i]?.replace(/^A\d+:\s*/, '') || 'No answer provided'}
    `).join('\n')}
    
    EVALUATION CRITERIA - BE VERY STRICT:
    - CRITICALLY analyze each answer for accuracy and relevance
    - Score 0-30: Wrong, irrelevant, or nonsensical answers
    - Score 31-50: Partially correct but missing key points or has errors
    - Score 51-70: Correct but basic, lacks depth or examples
    - Score 71-85: Good answer with proper depth and examples
    - Score 86-100: Excellent, comprehensive, and insightful answers only
    - Consider the experience level but don't be lenient
    - Wrong technical facts should get very low scores
    - Vague or generic answers should get medium-low scores
    
    Provide feedback in this exact JSON format:
    {
      "totalScore": [calculated average of all category scores],
      "categoryScores": [
        {
          "name": "Technical Knowledge",
          "score": [0-100 based on technical accuracy and depth],
          "comment": "[Specific feedback on technical answers - be honest about mistakes]"
        },
        {
          "name": "Communication Skills", 
          "score": [0-100 based on clarity and structure],
          "comment": "[Feedback on how well they explained their thoughts]"
        },
        {
          "name": "Problem-Solving",
          "score": [0-100 based on logical thinking and approach],
          "comment": "[Assessment of their problem-solving methodology]"
        },
        {
          "name": "Completeness & Detail",
          "score": [0-100 based on thoroughness of answers],
          "comment": "[How complete and detailed were their responses]"
        },
        {
          "name": "Relevance & Accuracy",
          "score": [0-100 based on how relevant and correct answers were],
          "comment": "[Were answers on-topic and factually correct]"
        }
      ],
      "strengths": [
        "[List actual strengths observed - be specific]"
      ],
      "areasForImprovement": [
        "[List specific areas that need work - be direct about weaknesses]"
      ],
      "finalAssessment": "[Honest overall assessment - don't sugarcoat poor performance]"
    }
    
    IMPORTANT: Be honest and critical. If answers are wrong, incomplete, or irrelevant, give low scores. Only give high scores for genuinely good responses.`;

  try {
    console.log("Sending prompt to Gemini AI...");
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    console.log("Raw AI response:", text);
    
    // Clean up the response text to ensure it's valid JSON
    let cleanedText = text.trim();
    if (cleanedText.startsWith('```json')) {
      cleanedText = cleanedText.replace(/```json\n?/, '').replace(/\n?```$/, '');
    }
    
    const parsedFeedback = JSON.parse(cleanedText);
    console.log("Parsed feedback:", parsedFeedback);
    
    return parsedFeedback;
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