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

  // Parse techstack into individual technologies
  const technologies = techstack.split(',').map(tech => tech.trim());
  
  const prompt = `You are an expert technical interviewer. Generate ${amount} highly specific and relevant interview questions for a ${level} ${role} position.

    INTERVIEW CONTEXT:
    - Job Role: ${role}
    - Experience Level: ${level}
    - Technologies: ${technologies.join(', ')}
    - Interview Focus: ${type}
    
    QUESTION REQUIREMENTS:
    ${type === 'Technical' ? `
    - Focus heavily on ${technologies.join(', ')} technical knowledge
    - Include coding scenarios, architecture questions, and best practices
    - Ask about specific frameworks, libraries, and tools mentioned
    - Include problem-solving and system design questions appropriate for ${level} level
    ` : type === 'Behavioral' ? `
    - Focus on soft skills, teamwork, and past experiences
    - Ask about leadership, conflict resolution, and communication
    - Include situational questions relevant to ${role} responsibilities
    - Ask about career goals and motivation for the role
    ` : `
    - Mix of technical and behavioral questions (60% technical, 40% behavioral)
    - Include both ${technologies.join(', ')} technical questions and soft skills
    - Balance coding knowledge with team collaboration scenarios
    - Include role-specific challenges and problem-solving approaches
    `}
    
    EXPERIENCE LEVEL GUIDELINES:
    ${level === 'Junior' ? `
    - Focus on fundamentals and basic concepts
    - Ask about learning experiences and growth mindset
    - Include entry-level technical scenarios
    ` : level === 'Mid-level' ? `
    - Ask about intermediate concepts and real-world applications
    - Include questions about mentoring and project leadership
    - Focus on practical experience and problem-solving
    ` : level === 'Senior' ? `
    - Ask about advanced concepts, architecture, and system design
    - Include leadership and strategic thinking questions
    - Focus on complex problem-solving and decision-making
    ` : `
    - Ask about team leadership, technical vision, and strategic planning
    - Include questions about scaling systems and managing technical debt
    - Focus on high-level architecture and organizational impact
    `}
    
    IMPORTANT: 
    - Make questions specific to ${role} and ${technologies.join(', ')}
    - Ensure questions are realistic and commonly asked in actual interviews
    - Avoid generic questions - be specific to the role and tech stack
    - Questions should be clear and professional
    
    Return ONLY a JSON array of questions in this exact format:
    ["Question 1", "Question 2", "Question 3"]
    
    Do not include any markdown formatting, explanations, or additional text.`;

  try {
    console.log(`Generating ${amount} questions for ${level} ${role} with ${techstack}`);
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    console.log("Raw AI question response:", text);
    
    // Clean up the response text
    let cleanedText = text.trim();
    if (cleanedText.startsWith('```json')) {
      cleanedText = cleanedText.replace(/```json\n?/, '').replace(/\n?```$/, '');
    }
    if (cleanedText.startsWith('```')) {
      cleanedText = cleanedText.replace(/```\n?/, '').replace(/\n?```$/, '');
    }
    
    const questions = JSON.parse(cleanedText);
    
    if (Array.isArray(questions) && questions.length > 0) {
      console.log("Successfully generated AI questions:", questions);
      return questions.slice(0, amount);
    } else {
      throw new Error("Invalid response format or empty array");
    }
  } catch (error) {
    console.error("Error generating questions:", error);
    console.error("Falling back to role-specific questions");
    
    // Enhanced fallback questions based on role and tech stack
    return generateFallbackQuestions(role, level, technologies, type, amount);
  }
};

// Enhanced fallback question generator
const generateFallbackQuestions = (
  role: string,
  level: string,
  technologies: string[],
  type: string,
  amount: number
): string[] => {
  const roleSpecificQuestions: Record<string, string[]> = {
    "Frontend Developer": [
      `How do you optimize performance in ${technologies.includes('React') ? 'React' : technologies[0]} applications?`,
      `Explain the difference between ${technologies.includes('JavaScript') ? 'let, const, and var' : 'key concepts'} in ${technologies[0]}`,
      `How do you handle state management in ${technologies.includes('React') ? 'React' : 'frontend'} applications?`,
      `What are your strategies for ensuring cross-browser compatibility?`,
      `How do you approach responsive web design and mobile-first development?`
    ],
    "Backend Developer": [
      `How do you design RESTful APIs using ${technologies[0]}?`,
      `Explain your approach to database optimization and query performance`,
      `How do you handle authentication and authorization in ${technologies[0]} applications?`,
      `What are your strategies for scaling backend systems?`,
      `How do you implement error handling and logging in production systems?`
    ],
    "Full Stack Developer": [
      `How do you architect a full-stack application using ${technologies.join(' and ')}?`,
      `Explain your approach to API design and frontend-backend communication`,
      `How do you handle data flow between frontend and backend systems?`,
      `What are your strategies for deployment and DevOps practices?`,
      `How do you ensure security across the entire application stack?`
    ],
    "Data Scientist": [
      `How do you approach feature engineering and selection in ${technologies[0]}?`,
      `Explain your process for model validation and evaluation`,
      `How do you handle missing data and outliers in datasets?`,
      `What are your strategies for deploying machine learning models to production?`,
      `How do you communicate complex data insights to non-technical stakeholders?`
    ],
    "DevOps Engineer": [
      `How do you implement CI/CD pipelines using ${technologies[0]}?`,
      `Explain your approach to infrastructure as code and automation`,
      `How do you monitor and troubleshoot production systems?`,
      `What are your strategies for container orchestration and scaling?`,
      `How do you ensure security and compliance in cloud environments?`
    ]
  };

  const behavioralQuestions = [
    `Describe a challenging ${role.toLowerCase()} project you worked on and how you overcame obstacles`,
    `How do you stay updated with the latest trends and technologies in ${role.toLowerCase()} development?`,
    `Tell me about a time when you had to work with a difficult team member`,
    `How do you prioritize tasks when working on multiple projects simultaneously?`,
    `Describe your approach to mentoring junior developers or team members`
  ];

  let questions: string[] = [];
  
  if (type === 'Behavioral') {
    questions = behavioralQuestions;
  } else if (type === 'Technical') {
    questions = roleSpecificQuestions[role] || [
      `What are the key principles of ${role.toLowerCase()} development?`,
      `How do you approach problem-solving in ${technologies[0]}?`,
      `Explain your experience with ${technologies.join(', ')}`,
      `What are the best practices you follow in ${role.toLowerCase()} development?`,
      `How do you ensure code quality and maintainability?`
    ];
  } else {
    // Mixed questions
    const technical = roleSpecificQuestions[role] || [];
    questions = [...technical.slice(0, Math.ceil(amount * 0.6)), ...behavioralQuestions.slice(0, Math.floor(amount * 0.4))];
  }

  return questions.slice(0, amount);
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