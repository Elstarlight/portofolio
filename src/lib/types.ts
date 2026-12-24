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
  photoSrcSet?: string;
  photoAlt?: string;
  cvUrl?: string;
  /** Kecepatan geser kartu beranda (px/detik), diatur dari panel. */
  marqueeSpeed?: number;
  // Versi Inggris opsional (field *En di panel); kosong = pakai teks Indonesia.
  headlineEn?: string;
  rolesEn?: string[];
  taglineEn?: string;
  aboutEn?: string;
  locationEn?: string;
  educationEn?: string;
  statusBadgeEn?: string;
  statusDetailEn?: string;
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
  downloadUrl?: string;
  downloadLabel?: string;
  downloadNote?: string;
  downloadSizeLabel?: string;
  coverUrl?: string;
  coverLargeUrl?: string;
  coverThumbUrl?: string;
  coverNavUrl?: string;
  coverAlt?: string;
  accent: string;
  gallery?: GalleryImage[];
  titleEn?: string;
  yearLabelEn?: string;
  statusLabelEn?: string;
  summaryEn?: string;
  problemEn?: string;
  roleEn?: string;
  processEn?: string;
  resultEn?: string;
  linkLabelEn?: string;
  downloadLabelEn?: string;
  downloadNoteEn?: string;
}

export interface SkillGroup {
  title: string;
  description: string;
  titleEn?: string;
  descriptionEn?: string;
  skills: string[];
  order: number;
}

export interface GalleryImage {
  /** Versi besar untuk lightbox (GIF: URL asli agar animasi tidak mati). */
  url: string;
  /** Versi kecil untuk thumbnail/grid. */
  thumbUrl?: string;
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
  imageLargeUrl?: string;
  imageAlt?: string;
  gallery?: GalleryImage[];
  titleEn?: string;
  issuerEn?: string;
  descriptionEn?: string;
}

export interface TimelineItem {
  period: string;
  title: string;
  description: string;
  periodEn?: string;
  titleEn?: string;
  descriptionEn?: string;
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

/** Nama lama untuk gambar galeri sertifikat. */
export type CertificateImage = GalleryImage;
