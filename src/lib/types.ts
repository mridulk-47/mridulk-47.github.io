export interface SiteLinks {
  google_scholar?: string;
  orcid?: string;
  researchgate?: string;
  linkedin?: string;
  github?: string;
  lab_site?: string;
  instagram?: string;
  cv_pdf?: string;
}

export interface SiteMetrics {
  h_index: number;
  citations: number;
  i10: number;
  funded_projects: number;
}

export type MotionIntensity = "subtle" | "moderate" | "expressive";

export interface SiteConfig {
  name: string;
  title: string;
  institution: string;
  department: string;
  location: string;
  email: string;
  phone: string;
  whatsapp?: string;
  photo: string;
  tagline: string;
  bio_short: string;
  bio_paragraphs?: string[];
  teaching_philosophy: string;
  accent_color: string;
  motion_intensity: MotionIntensity;
  links: SiteLinks;
  metrics: SiteMetrics;
}

export interface ResearchArea {
  id: string;
  title: string;
  summary: string;
  keywords: string[];
}

export type ProjectRole = "PI" | "Co-PI" | "Collaborator" | string;

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  title: string;
  role: ProjectRole;
  funder?: string;
  amount?: string;
  period_start: string;
  period_end: string | null;
  description: string;
  links: ProjectLink[];
  tags: string[];
  hidden?: boolean;
}

export interface Award {
  id: string;
  title: string;
  organization: string;
  year: number;
  category: string;
  description: string;
}

export interface TeachingEntry {
  id: string;
  course: string;
  level: string;
  institution: string;
  year: string;
  role: string;
  description: string;
}

export interface ServiceEntry {
  id: string;
  role: string;
  organization: string;
  details?: string | null;
  year_start: number | string;
  year_end: number | string | null;
  category: string;
}

export interface NewsItem {
  date: string; // ISO yyyy-mm-dd
  text: string;
  link: string | null;
}

export interface Qualification {
  id: string;
  degree: string;
  field: string;
  institution: string;
  year_start: number;
  year_end: number;
  thesis: string | null;
  advisor: string | null;
  board?: string | null;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  location: string | null;
  year_start: number | string;
  year_end: number | string | null;
  description: string;
  type: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  year: number | string;
  category: string;
}

export type PublicationType =
  | "journal"
  | "conference"
  | "book-chapter"
  | "preprint"
  | "dataset"
  | "other";

export type PublicationStatus = "Published" | "Accepted" | "Under Review" | string;

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  authorString: string;
  venue: string;
  year: number;
  type: PublicationType;
  status: PublicationStatus;
  isFirstAuthor: boolean;
  isCorresponding: boolean;
  doi: string | null;
  url: string | null;
  pdf: string | null;
  code: string | null;
  abstract: string | null;
  bibtex: string;
  selected: boolean;
}
