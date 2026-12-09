export type Locale = "id" | "en";
export type ThemeMode = "dark" | "light";

export interface LocalizedText {
  id: string;
  en: string;
}

export interface LocalizedList {
  id: string[];
  en: string[];
}

export interface NavItem {
  id: string;
  href: string;
  label: LocalizedText;
}

export interface SocialLinkItem {
  id: "linkedin" | "github" | "email" | "whatsapp";
  label: string;
  href: string;
  displayValue: string;
  isPlaceholder: boolean;
}

export interface ProfileData {
  fullName: string;
  brandLogo: string;
  badge: LocalizedText;
  heroHeadline: LocalizedText;
  heroSubheadline: LocalizedText;
  location: LocalizedText;
  cvPath: string;
  cvFileName: string;
  profileImage: {
    src: string;
    alt: LocalizedText;
    isPlaceholder: boolean;
  };
  about: {
    eyebrow: LocalizedText;
    title: LocalizedText;
    subtitle: LocalizedText;
    introduction: LocalizedText;
    careerJourney: LocalizedText;
    leadershipPhilosophy: LocalizedText;
    professionalVision: LocalizedText;
    personalValues: {
      title: LocalizedText;
      items: Array<{
        title: LocalizedText;
        description: LocalizedText;
      }>;
    };
  };
}

export interface ExperienceItem {
  id: string;
  order: number;
  company: string;
  role: LocalizedText;
  roleTypeLabel: LocalizedText;
  /** Keep approximate duration separate from exact calendar dates until confirmed */
  duration: LocalizedText;
  /** Editable placeholder for exact start/end month & year */
  periodLabel: LocalizedText;
  location: LocalizedText;
  summary: LocalizedText;
  responsibilities: LocalizedList;
  focusAreas: LocalizedList;
}

export type ExpertiseIconKey = "users" | "cpu" | "briefcase" | "shieldCheck";

export interface ExpertiseCategory {
  id: string;
  icon: ExpertiseIconKey;
  title: LocalizedText;
  summary: LocalizedText;
  skills: LocalizedText[];
}

export type ProjectOwnershipType = "company" | "led" | "owned";

export interface ProjectItem {
  slug: string;
  name: string;
  websiteUrl: string;
  category: LocalizedText;
  ownershipType: ProjectOwnershipType;
  ownershipLabel: LocalizedText;
  affiliation: LocalizedText;
  thumbnail: {
    src: string;
    alt: LocalizedText;
    isPlaceholder: boolean;
  };
  shortDescription: LocalizedText;
  roleAndContribution: LocalizedText;
  contributionAreas: LocalizedList;
  techStack: LocalizedList;
  caseStudy: {
    overview: LocalizedText;
    scopeAndContext: LocalizedText;
    leadershipAndArchitecture: LocalizedText;
    keyCapabilities: LocalizedList;
    ownershipClarification: LocalizedText;
  };
}

export interface EducationItem {
  id: string;
  institution: string;
  program: LocalizedText;
  faculty?: LocalizedText;
  status: LocalizedText;
  description: LocalizedText;
  periodLabel: LocalizedText;
  isActiveFocus?: boolean;
}

export type AchievementCategory =
  | "milestone"
  | "contribution"
  | "leadership"
  | "technical"
  | "certification";

export interface AchievementItem {
  id: string;
  category: AchievementCategory;
  categoryLabel: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  statusLabel: LocalizedText;
  isPlaceholder: boolean;
}
