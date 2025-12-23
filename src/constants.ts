import { Project, SkillCategory, JourneyStep } from "./types";

export const PROJECTS: Project[] = [
  {
    id: "01",
    title: "SECOND BRAIN",
    tagline: "A personal knowledge management system for developers.",
    description:
      "The challenge was organizing notes, links, and learning resources scattered across multiple tools.",
    solution:
      "Built a full-stack React application with tag-based search, fast retrieval, and clean UI using MongoDB and Redis for performance.",
    tags: ["React", "Node.js", "MongoDB", "Redis"],
    image: "https://picsum.photos/seed/secondbrain/1200/800",
    accent: "#3b82f6",
  },
  {
    id: "02",
    title: "COURSIFY",
    tagline: "A course discovery and learning platform.",
    description:
      "Students struggled to compare courses, track progress, and manage learning in one place.",
    solution:
      "Designed and implemented a responsive frontend with React and Tailwind, backed by REST APIs and authentication.",
    tags: ["React", "TypeScript", "Tailwind", "Node.js"],
    image: "https://picsum.photos/seed/coursify/1200/800",
    accent: "#ef4444",
  },
];

export const SKILLS: SkillCategory[] = [
  {
    title: "Frontend Engineering",
    depth: 90,
    items: ["React", "TypeScript", "JavaScript", "Tailwind CSS"],
    description:
      "Building scalable, maintainable, and user-focused interfaces with strong fundamentals.",
  },
  {
    title: "Backend & Databases",
    depth: 80,
    items: ["Node.js", "Express", "MongoDB", "Redis"],
    description:
      "Designing APIs, handling data efficiently, and optimizing application performance.",
  },
  {
    title: "DevOps & Tooling",
    depth: 75,
    items: ["Docker", "CI/CD", "Git", "Linux"],
    description:
      "Containerizing applications and maintaining smooth development workflows.",
  },
];

export const JOURNEY: JourneyStep[] = [
  {
    year: "2025",
    role: "Frontend Developer",
    company: "Amber Technologies",
    impact:
      "Built and optimized React-based UI components, improved page performance and responsiveness, and worked closely with backend APIs to deliver user-facing features.",
  },

  {
    year: "2023 – 2024",
    role: "Frontend Developer Intern",
    company: "Carpool School",
    impact:
      "Worked on production UI components, improved responsiveness, and collaborated with backend teams.",
  },
  {
    year: "2023",
    role: "Frontend Developer Intern",
    company: "Student Bazaar",
    impact:
      "Built reusable React components and contributed to feature development.",
  },
];
