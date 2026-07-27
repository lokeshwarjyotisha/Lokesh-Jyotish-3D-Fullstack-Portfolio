export interface Project {
  id: string;
  title: string;
  category: 'ERP' | 'AI & Web Apps' | 'Commercial & Client' | 'PHP & Backend';
  description: string;
  longDescription?: string;
  tags: string[];
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  highlights?: string[];
  period?: string;
  client?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  description: string;
  technologies: string[];
  highlights: string[];
  notableProjects?: { name: string; url?: string; description?: string }[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface SkillCategory {
  category: string;
  skills: { name: string; level: number; iconName?: string; color?: string }[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  features: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  description: string;
  badgeText: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialUrl: string;
  thumbnailUrl: string;
  skills: string[];
  description: string;
  verified: boolean;
  certificateId?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
  projectLink?: string;
  projectTitle?: string;
  location?: string;
}

export interface StoryChapter {
  id: string;
  title: string;
  speechText: string;
  avatarAction: 'wave' | 'explain' | 'point' | 'celebrate' | 'think';
}
