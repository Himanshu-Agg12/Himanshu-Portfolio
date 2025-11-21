import { LucideIcon } from 'lucide-react';

export interface SocialLink {
  name: string;
  url: string;
  icon: LucideIcon;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  description: string[];
  technologies?: string[];
}

export interface ProjectItem {
  title: string;
  description: string;
  techStack: string[];
  link?: string;
  repo?: string;
  features: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
  icon: LucideIcon;
}

export interface AchievementItem {
  title: string;
  description: string;
  rank?: string;
}