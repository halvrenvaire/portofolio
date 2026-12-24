/**
 * Content types. All content lives in `src/data/*` and is rendered by
 * components in `src/components/*`. Any string wrapped in square brackets,
 * e.g. "[Full Name]", is treated as an editable placeholder and is shown
 * with a distinct dashed style until it is replaced with verified content.
 */

export type SocialKey = "github" | "linkedin" | "email" | "instagram" | "x" | "website";

export interface SocialLink {
  key: SocialKey;
  label: string;
  /** Leave undefined until verified; the link is then rendered as a placeholder. */
  href?: string;
  handle: string;
}

export interface Profile {
  fullName: string;
  /** Short name for the logo/wordmark. */
  shortName: string;
  initials: string;
  role: string;
  positioning: string[];
  headline: string;
  intro: string;
  location?: string;
  availability?: string;
  /**
   * Interactive hero visual. `photo` is the real photo; `tech` (the hologram
   * image) is revealed under the cursor and shown in full in Tech mode.
   * Missing images fall back to navy stand-ins.
   */
  heroVisual: {
    photo?: { src: string; alt: string };
    tech?: { src: string; alt: string };
    /**
     * Tech mode: the hologram figure on a transparent background (floats) and its
     * projector base (stays put). Same canvas size and alignment as `photo`.
     */
    figure?: { src: string; base?: string };
    /** CSS object-position for both images, e.g. "50% 30%" to keep the face in frame. */
    focus?: string;
  };
  cv: { href: string; available: boolean };
  /** Optional public email. Left out on purpose; contact goes through LinkedIn. */
  email?: string;
  about: {
    lead: string;
    paragraphs: string[];
    education: {
      institution: string;
      program: string;
      period: string;
      note?: string;
    }[];
    interests: string[];
    goals?: string;
    journey: { year: string; text: string }[];
  };
  siteUrl: string;
}

export interface Experience {
  id: string;
  organization: string;
  position: string;
  division?: string;
  type: "Internship" | "Organization" | "Work" | "Volunteer";
  period: string;
  location?: string;
  description: string;
  responsibilities: string[];
  achievements: string[];
  skills?: string[];
  images?: { src: string; alt: string }[];
}

export type ProjectStatus = "Completed" | "In progress" | "Proof of concept" | "Prototype" | "Documentation pending";

export type CoverVariant = "invoice" | "travel" | "maritime";

export interface ProjectLink {
  label: string;
  href: string;
  kind: "demo" | "repo" | "doc" | "other";
}

export interface CaseSection {
  title: string;
  body?: string[];
  list?: string[];
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  year: string;
  status: ProjectStatus;
  context: string;
  team: string;
  summary: string;
  stack: string[];
  cover?: { src: string; alt: string };
  coverVariant: CoverVariant;
  featured?: boolean;
  links: ProjectLink[];
  /** Case study content. Sections left empty are rendered as placeholders. */
  caseStudy: {
    overview: string[];
    problem: string[];
    objectives: string[];
    role: {
      individual: string[];
      team: string[];
    };
    features: { title: string; text: string }[];
    stackGroups: { label: string; items: string[] }[];
    architecture: string[];
    process: { step: string; text: string }[];
    challenges: { challenge: string; solution: string }[];
    results: string[];
    learning: string[];
    gallery: { src: string; alt: string; caption?: string }[];
  };
  source?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: { name: string; note?: string }[];
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  date: string;
  type: "Certification" | "Training" | "Bootcamp" | "Competition" | "Award" | "Academic";
  credentialId?: string;
  verifyUrl?: string;
  image?: { src: string; alt: string };
  note?: string;
}
