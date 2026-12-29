export type Project = {
  title: string;
  category: string;
  event?: string;
  selected?: boolean;
  id?: string;
  description: string;
  problem: string;
  contribution: string;
  features: string[];
  tech: string[];
  repo: string;
  demo?: string;
  shot?: string;
  preview: string;
};

const github = "https://github.com/Ritik-Gupta8/";
export const projects: Project[] = [
  {
    id: "krisisar",
    title: "KrisiSar AI",
    category: "Farm decision support",
    event: "Google Gen AI Academy · Decision Intelligence Hackathon",
    selected: true,
    description:
      "Should I irrigate today if rain is on the way? I built KrisiSar AI to put the forecast, crop photos and farm history in one place so a farmer can weigh that decision.",
    problem:
      "A photo of a damaged leaf tells only part of the story. The weather, earlier signs of disease and the crop itself all matter. I wanted to see what changed when those clues appeared together.",
    contribution:
      "I built the Next.js interface and FastAPI services, connected Gemini to the crop photo workflow and wrote the logic that combines weather, crop health and disease history into a farm risk score. For the analytics dashboard I used BigQuery and Looker Studio, and tested NVIDIA RAPIDS on 500,000 synthetic farm records.",
    features: [
      "Upload a crop photo and review possible causes of damage.",
      "Compare the forecast with the factors behind the farm risk score.",
      "Ask the farming assistant a question or look up relevant government schemes.",
    ],
    tech: [
      "Next.js",
      "FastAPI",
      "Gemini",
      "BigQuery",
      "TypeScript",
      "Python",
      "Looker Studio",
      "NVIDIA RAPIDS",
    ],
    repo: github + "KrisiSar-AI",
    demo: "https://krisi-sar-ai.vercel.app/",
    shot: "krisisar",
    preview:
      "KrisiSar AI dashboard with crop diagnosis, farm risk, weather, chat, schemes and analytics tools",
  },
  {
    title: "OrbitKeeper",
    category: "Career tools",
    event: "Secure Personal Gemini Journal Challenge",
    selected: true,
    description:
      "I wanted to pick up an application where I’d left off. OrbitKeeper keeps the job description, résumé feedback, interview prep and deadlines together.",
    problem:
      "Every application creates another set of notes, requirements and follow-ups. I wanted that context to stay with the job.",
    contribution:
      "I built the React client and Node.js service, connected the career agents to stored application data through MCP and set up scheduled reminder checks.",
    features: [
      "Compare a résumé with a job posting to identify gaps.",
      "Plan interview practice around the requirements of a particular role.",
      "Check application deadlines on a schedule and send reminders by email.",
    ],
    tech: ["React", "Node.js", "Express", "Gemini", "MongoDB", "MCP", "Firebase", "node-cron"],
    repo: github + "OrbitKeeper",
    demo: "https://orbitkeeper.vercel.app/",
    shot: "orbitkeeper",
    preview: "OrbitKeeper’s career tools and Google sign-in screen",
  },
  {
    title: "Chaupal.AI",
    category: "Voice interfaces · Team project",
    event: "HACKHAZARDS ’26 · Sarvam AI track",
    selected: true,
    description:
      "Typing a crop question on a phone can be awkward in the field. I built the voice interface so farmers could ask it aloud in one of five languages and listen to the reply.",
    problem:
      "Typing a detailed question about a crop on a phone can get in the way, especially when the interface uses an unfamiliar language.",
    contribution:
      "On the team, I built the multilingual voice assistant page, added microphone input and speech playback to chat, and integrated Sarvam on the backend with a Gemini fallback for text replies.",
    features: [
      "Transcribe a recorded question and play the answer back using Sarvam.",
      "Switch languages within the assistant.",
      "Carry the conversation into a text chat when typing is easier.",
    ],
    tech: ["Next.js", "TypeScript", "FastAPI", "Sarvam AI", "Gemini", "Python"],
    repo: "https://github.com/yash0238/Chaupal.AI",
    demo: "https://chaupal-ai.vercel.app/",
    shot: "chaupal-night",
    preview:
      "Chaupal.AI’s dark green homepage with Launch Platform, Watch Demo and five language options",
  },
  {
    title: "AcuityFlow AI",
    category: "Clinical workflow prototype · Team project",
    event: "Accenture Innovation Challenge 2026",
    description:
      "What happens when a patient’s condition changes in the waiting room? Our team built a prototype that lets staff revisit an earlier assessment and see what changed.",
    problem:
      "An intake form captures one moment. For the PatientTriage.ai challenge, we explored how a waiting list could surface missing information and prompt a second look as new observations arrive.",
    contribution:
      "I worked with my teammate on the React dashboard and FastAPI service. We used synthetic cases to test reassessment, show uncertainty and keep the clinician’s decision and reasoning on record.",
    features: [
      "Review a queue of simulated cases with missing information flagged.",
      "Compare updated observations with the original intake.",
      "Record a clinician’s override and review the decision history.",
    ],
    tech: ["React", "TypeScript", "FastAPI", "scikit-learn", "Python", "SQLAlchemy"],
    repo: github + "AcuityFlow-Continuous-uncertainty-aware-triage-decision-support",
    preview: "Intake → Waiting room → Reassessment",
  },
  {
    title: "KrishiRakshak",
    category: "Agriculture",
    event: "AI for Bharat · AWS & Hack2skill",
    description:
      "I built a bilingual farm log so a farmer could compare a new photo with earlier crop and livestock observations and check the forecast alongside them.",
    problem:
      "A single diagnosis is hard to follow up on without a history of earlier observations and the weather around them.",
    contribution:
      "I built the Flask workflows for image submissions, diagnosis history and weather alerts, and connected the prototype to AWS storage.",
    features: [
      "Compress photos before upload.",
      "Check the forecast alongside diagnosis history.",
      "Track crops and farm tasks.",
    ],
    tech: ["Flask", "Gemini", "OpenWeather", "S3", "DynamoDB", "Chart.js"],
    repo: github + "KrishiRakshak-AI-Crop-Livestock-Doctor",
    preview: "Photo → Assessment → Farm log",
  },
  {
    title: "Quiz Master",
    category: "Education · Academic rebuild",
    description:
      "I revisited my academic quiz app with a new stack, question generation and a way for students to track their progress.",
    problem:
      "A fixed question bank gets familiar quickly. I wanted to make repeat practice more useful while keeping the scores and attempt history easy to inspect.",
    contribution:
      "I rebuilt the Flask app with PostgreSQL and Tailwind, separated the student and admin flows and added a Gemini integration with question validation and caching.",
    features: [
      "Choose a subject, chapter and difficulty for a practice quiz.",
      "Save answers for each attempt and calculate the final score.",
      "Review performance in charts and compare points on the leaderboard.",
    ],
    tech: ["Flask", "Python", "PostgreSQL", "SQLAlchemy", "Tailwind CSS", "Gemini", "Chart.js"],
    repo: github + "Quiz-Master---AI-Powered",
    demo: "https://quiz-master-058v.onrender.com/",
    shot: "quiz-master",
    preview: "Quiz Master welcome screen and account options",
  },
  {
    title: "Smart Parking Management System",
    category: "Reservations · Academic project",
    description:
      "A parking app with separate views for drivers booking a spot and administrators managing the lot.",
    problem:
      "Drivers need to find a free spot and understand the bill. Operators need an accurate view of occupancy and revenue.",
    contribution:
      "I built the Vue interface and Flask REST APIs for reservations, worked out time-based billing and scheduled background jobs for reports and reminders.",
    features: [
      "Reserve and release a spot, with charges calculated from time parked.",
      "Manage lots and review occupancy and revenue from the admin dashboard.",
      "Export booking history as CSV and generate monthly reports with Celery.",
    ],
    tech: ["Vue.js", "Bootstrap", "Flask", "SQLite", "Redis", "Celery"],
    repo: github + "Smart-Parking-Management-System",
    demo: "https://parking-lot-app1.onrender.com/",
    shot: "parking",
    preview: "Smart Parking home page with driver registration and login",
  },
  {
    title: "AI Daily Planner",
    category: "Scheduling · Personal project",
    description:
      "A planning experiment that turns a goal and a few preferences into an editable day’s schedule.",
    problem:
      "Breaking a goal into realistic tasks and fitting them into a day are two different decisions.",
    contribution:
      "I used Google ADK to pass a plan between agents and connected a Vue task board to a FastAPI service that saves plans and preferences.",
    features: [
      "Break a goal into tasks.",
      "Arrange tasks on a timeline.",
      "Resume a saved planning session.",
    ],
    tech: ["Python", "FastAPI", "Google ADK", "Gemini", "Vue.js"],
    repo: github + "Daily_Planner_AI_Agent",
    preview: "Goal → Task board → Timeline",
  },
];
