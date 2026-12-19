import type { technologies } from "../data/technologies";
export type Lang = "en" | "es";
type Text = Record<Lang, string>;
type Tech = keyof typeof technologies;
export interface Education {
  institution: string;
  period: Text;
  title: Text;
  description?: Text;
  image?: string;
}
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
  category: "projects" | "jams" | "university";
  title: Text;
  description: Text;
  featured?: boolean;
  highlights?: Text[];
  cover: ProjectImage;
  gallery: ProjectImage[];
  technologies: Tech[];
  link?: string;
}
interface ProjectImage {
  src: string;
  alt: Text;
}
export interface Skill {
  technology: Tech;
  label?: Text;
  level: 1 | 2 | 3 | 4 | 5;
  description: Text;
}
