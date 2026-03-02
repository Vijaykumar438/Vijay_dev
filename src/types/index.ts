export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  website?: string;
  description: string;
  responsibilities: string[];
  highlights: string[];
  technologies: string[];
}

export interface Skill {
  name: string;
  icon?: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: Skill[];
  color: string;
}

export interface Certification {
  title: string;
  issuer: string;
  year?: string;
  icon: string;
  color: string;
  credentialId?: string;
}

export interface CertificationCategory {
  category: string;
  icon: string;
  color: string;
  certs: Certification[];
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  duration: string;
  score: string;
  scoreLabel: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface PersonalInfo {
  name: string;
  fullName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  bio: string;
  titles: string[];
  stats: { label: string; value: string }[];
  passions: { icon: string; label: string; description: string }[];
}

export interface Project {
  title: string;
  description: string;
  techStack: string[];
  icon: string;
  color: string;
  link?: string;
  status: "completed" | "in-progress" | "planned";
}
