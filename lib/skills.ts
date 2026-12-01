// The skills the tool knows about. Each skill has:
//   name          - how we show it
//   aliases       - other ways people write it (matched ignoring case)
//   caseSensitive - forms that only count with exact capitals,
//                   so "Go" counts but "go to the office" does not
// To support a new skill, just add a line here.

export type Skill = { name: string; aliases: string[]; caseSensitive?: string[] };

export const SKILLS: Skill[] = [
  // Languages
  { name: "JavaScript", aliases: ["javascript", "js", "es6"] },
  { name: "TypeScript", aliases: ["typescript", "ts"] },
  { name: "Python", aliases: ["python"] },
  { name: "Java", aliases: ["java"] },
  { name: "C++", aliases: ["c++", "cpp"] },
  { name: "C#", aliases: ["c#", "csharp"] },
  { name: "C", aliases: ["c programming", "c language"], caseSensitive: ["C"] },
  { name: "Go", aliases: ["golang"], caseSensitive: ["Go"] },
  { name: "SQL", aliases: ["sql"] },
  { name: "Kotlin", aliases: ["kotlin"] },
  { name: "Rust", aliases: ["rust"] },
  // Frontend
  { name: "React", aliases: ["react", "react.js", "reactjs"] },
  { name: "Next.js", aliases: ["next.js", "nextjs"] },
  { name: "Angular", aliases: ["angular"] },
  { name: "Vue", aliases: ["vue", "vue.js"] },
  { name: "HTML", aliases: ["html", "html5"] },
  { name: "CSS", aliases: ["css", "css3"] },
  { name: "Tailwind CSS", aliases: ["tailwind", "tailwind css"] },
  // Backend
  { name: "Node.js", aliases: ["node.js", "nodejs", "node"] },
  { name: "Express", aliases: ["express", "express.js"] },
  { name: "Django", aliases: ["django"] },
  { name: "Flask", aliases: ["flask"] },
  { name: "Spring Boot", aliases: ["spring boot", "spring"] },
  { name: "REST APIs", aliases: ["rest api", "rest apis", "restful", "rest"] },
  { name: "GraphQL", aliases: ["graphql"] },
  { name: "Microservices", aliases: ["microservices", "microservice"] },
  // Data
  { name: "PostgreSQL", aliases: ["postgresql", "postgres"] },
  { name: "MySQL", aliases: ["mysql"] },
  { name: "MongoDB", aliases: ["mongodb", "mongo"] },
  { name: "Redis", aliases: ["redis"] },
  // Cloud and DevOps
  { name: "AWS", aliases: ["aws", "amazon web services"] },
  { name: "Azure", aliases: ["azure"] },
  { name: "GCP", aliases: ["gcp", "google cloud"] },
  { name: "Docker", aliases: ["docker"] },
  { name: "Kubernetes", aliases: ["kubernetes", "k8s"] },
  { name: "CI/CD", aliases: ["ci/cd", "ci cd", "continuous integration"] },
  { name: "Git", aliases: ["git", "github", "gitlab"] },
  { name: "Linux", aliases: ["linux", "unix"] },
  // AI
  { name: "Machine Learning", aliases: ["machine learning", "ml"] },
  { name: "LLMs", aliases: ["llm", "llms", "large language models"] },
  { name: "Generative AI", aliases: ["generative ai", "genai", "gen ai"] },
  { name: "NLP", aliases: ["nlp", "natural language processing"] },
  // Practices
  { name: "Unit Testing", aliases: ["unit testing", "unit tests", "jest", "pytest"] },
  { name: "Data Structures", aliases: ["data structures", "dsa"] },
  { name: "Algorithms", aliases: ["algorithms"] },
  { name: "OOP", aliases: ["oop", "object-oriented", "object oriented"] },
  { name: "Agile", aliases: ["agile", "scrum"] },
];
