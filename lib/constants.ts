export const INTERVIEW_TYPES = [
  { value: "Technical", label: "Technical", description: "Focus on technical skills and knowledge" },
  { value: "Behavioral", label: "Behavioral", description: "Focus on soft skills and past experiences" },
  { value: "Mixed", label: "Mixed", description: "Combination of technical and behavioral questions" },
] as const;

export const EXPERIENCE_LEVELS = [
  { value: "Junior", label: "Junior (0-2 years)", description: "Entry-level position" },
  { value: "Mid-level", label: "Mid-level (2-5 years)", description: "Intermediate experience" },
  { value: "Senior", label: "Senior (5+ years)", description: "Advanced experience" },
  { value: "Lead", label: "Lead (8+ years)", description: "Leadership role" },
] as const;

export const QUESTION_AMOUNTS = [
  { value: 3, label: "3 Questions", description: "Quick interview (10-15 minutes)" },
  { value: 5, label: "5 Questions", description: "Standard interview (20-30 minutes)" },
  { value: 7, label: "7 Questions", description: "Comprehensive interview (30-45 minutes)" },
  { value: 10, label: "10 Questions", description: "Extensive interview (45-60 minutes)" },
] as const;

export const POPULAR_ROLES = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Data Scientist",
  "Product Manager",
  "DevOps Engineer",
  "Mobile Developer",
  "UI/UX Designer",
  "Software Engineer",
  "Machine Learning Engineer",
];

export const POPULAR_TECH_STACKS = [
  "React, TypeScript, Node.js",
  "Python, Django, PostgreSQL",
  "Java, Spring Boot, MySQL",
  "Vue.js, Express.js, MongoDB",
  "Angular, .NET, SQL Server",
  "React Native, Firebase",
  "Flutter, Dart",
  "AWS, Docker, Kubernetes",
  "TensorFlow, PyTorch, Pandas",
  "GraphQL, Apollo, Prisma",
];