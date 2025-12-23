
export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  solution: string;
  tags: string[];
  image: string;
  accent: string;
}

export interface SkillCategory {
  title: string;
  depth: number;
  items: string[];
  description: string;
}

export interface JourneyStep {
  year: string;
  role: string;
  company: string;
  impact: string;
}
