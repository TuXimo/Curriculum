import type { technologies } from "../data/technologies";
export type Lang = "en" | "es";
type Text = Record<Lang, string>;
type Tech = keyof typeof technologies;
export interface Experience {
  id: string;
  company: string;
  startDate: string;
  endDate: string | null;
  title: Text;
  achievements: Text[];
}
export interface Project {
  id: string;
  category: "projects" | "jams";
  title: Text;
  description: Text;
  cover: string;
  gallery: string[];
  technologies: Tech[];
  link?: string;
}
export interface Skill {
  technology: Tech;
  level: 1 | 2 | 3 | 4 | 5;
  description: Text;
}
