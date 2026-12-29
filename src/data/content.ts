export const profile = {
  name: "Ritik Gupta",
  role: "Full-Stack & AI Developer",
  location: "Kanpur, Uttar Pradesh, India",
  email: "porwal2000ritik@gmail.com",
  phone: "+91-8923937302",
  resumeUrl: "/resume.pdf",
  socials: {
    github: "https://github.com/Ritik-Gupta8",
    linkedin: "https://www.linkedin.com/in/ritikgupta-rp/",
    website: "https://ritikgupta8.in/",
  },

  summary:
    "I build full-stack applications and practical AI-powered products, from frontend experiences to backend systems and integrations.",
};

export const skillGroups: { title: string; skills: string[] }[] = [
  {
    title: "Languages & Frameworks",
    skills: [
      "Python",
      "JavaScript (ES6+)",
      "TypeScript",
      "SQL",
      "Flask",
      "React.js",
      "Vue.js",
      "Next.js",
      "FastAPI",
      "Node.js",
      "Express.js",
      "Tailwind CSS",
    ],
  },
  {
    title: "AI & LLM Engineering",
    skills: [
      "Google Gemini API",
      "Prompt Engineering",
      "Prompt Chaining",
      "Multi-Agent Systems",
      "Gemini ADK",
      "RAG",
    ],
  },
  {
    title: "Cloud & Databases",
    skills: [
      "AWS (EC2, S3, DynamoDB)",
      "Google Cloud",
      "BigQuery",
      "PostgreSQL",
      "MongoDB",
      "Firestore",
      "Supabase",
      "Redis",
    ],
  },
  {
    title: "DevOps & Tools",
    skills: [
      "Docker",
      "GitHub Actions",
      "CI/CD",
      "Celery",
      "Postman",
      "Git",
      "Vercel",
      "Render",
      "Linux / WSL",
    ],
  },
];

type TimelineEntry = {
  title: string;
  org: string;
  period: string;
  detail: string;
};

export const experience: TimelineEntry[] = [
  {
    title: "Freelance Full-Stack Developer",
    org: "Self-employed",
    period: "Dec 2025 – Present",
    detail:
      "I start with the task a client needs to get done. From there I map out the screens, design the database and build the APIs that connect them. I handle deployment too, and integrate AI where it helps with a specific part of the job.",
  },
  {
    title: "Full-Stack Web Development Intern",
    org: "Jyesta Corporate Entity · Remote",
    period: "Sep – Nov 2025",
    detail:
      "Over eight weeks at Jyesta, I built 5+ responsive React modules and 10+ REST API endpoints with Node.js, Express and SQL. I added token-based authentication, normalized the database tables and worked through 15+ integration bugs with the team in GitHub pull requests.",
  },
];

export const education: TimelineEntry[] = [
  {
    title: "Diploma in Programming",
    org: "Indian Institute of Technology Madras · B.S. programme",
    period: "Sep 2023 – Nov 2025",
    detail:
      "At IIT Madras I put Python, SQL and web development together. Building a quiz app and a parking system taught me how a database decision shows up in the interface.",
  },
  {
    title: "B.Sc. in Mathematics & Computer Science",
    org: "Chhatrapati Sahuji Maharaj University · Kanpur",
    period: "Aug 2019 – Aug 2022",
    detail:
      "Mathematics taught me to break a problem into smaller steps. Computer science gave me a way to put each step into code, test it and spot the cases I’d missed.",
  },
];
