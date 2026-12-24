export type ProjectCategory = 'web' | 'mobile' | 'game' | 'ai';

export interface SiteSettings {
  name: string;
  headline: string;
  roles: string[];
  tagline: string;
  about: string;
  location: string;
  education: string;
  statusBadge: string;
  statusDetail: string;
  email: string;
  photoUrl?: string;
  photoAlt?: string;
  cvUrl?: string;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  featured: boolean;
  order: number;
  yearLabel: string;
  statusLabel: string;
  summary: string;
  problem: string;
  role: string;
  process: string;
  result: string;
  technologies: string[];
  link?: string;
  linkLabel?: string;
  coverUrl?: string;
  coverAlt?: string;
  accent: string;
}

export interface SkillGroup {
  title: string;
  description: string;
  skills: string[];
  order: number;
}

export interface CertificateImage {
  url: string;
  alt?: string;
  caption?: string;
}

export interface Certificate {
  title: string;
  issuer: string;
  yearLabel: string;
  description: string;
  order: number;
  imageUrl?: string;
  imageAlt?: string;
  gallery?: CertificateImage[];
}

export interface TimelineItem {
  period: string;
  title: string;
  description: string;
  order: number;
}

export interface SocialLink {
  label: string;
  url: string;
  order: number;
}

export interface PortfolioData {
  settings: SiteSettings;
  projects: Project[];
  skillGroups: SkillGroup[];
  certificates: Certificate[];
  timeline: TimelineItem[];
  socials: SocialLink[];
}
