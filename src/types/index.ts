export interface ProfileConfig {
  brandName: string;
  fullName: string;
  designation: string;
  focusLine: string;
  brandStatement: string;
  heroHeading: string;
  heroSubheading: string;
  intro: string;
  philosophy: string;
  location: string;
  education: {
    degree: string;
    institution: string;
    completed: string;
  };
  contact: {
    email: string;
    githubUsername: string;
    githubUrl: string;
    linkedinUrl: string;
    linkedinLabel: string;
    websiteUrl: string;
  };
  portrait: {
    src: string | null;
    alt: string;
    caption: string;
  };
}

export interface ExperienceRole {
  id: string;
  title: string;
  organization: string | null;
  period: string;
  isCurrent: boolean;
  summary: string;
  tracks: {
    label: string;
    context: string;
    items: string[];
  }[];
  technologies: string[];
}

export type ProjectVisibility = 'Public Summary Only' | 'Public' | 'Draft';
export type ProjectStatus = 'Active Production Role' | 'Completed Internship Contribution' | 'Academic / Personal Project' | 'Case Study Pending';

export interface ProjectEntry {
  slug: string;
  title: string;
  category: string;
  role: string;
  period: string;
  status: ProjectStatus;
  visibility: ProjectVisibility;
  featured: boolean;
  summary: string;
  technologies: string[];
  highlights: string[];
  architectureNotes: string[];
  privacyNote?: string;
  repoUrl?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface EngineeringNote {
  id: string;
  topic: string;
  tag: string;
  summary: string;
  keyPrinciples: string[];
}

export interface MockApiEndpoint {
  id: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  title: string;
  description: string;
  requestHeaders: Record<string, string>;
  requestBody?: string;
  statusCode: number;
  responseBody: string;
  errorStatusCode: number;
  errorResponseBody: string;
}

export interface CodeSnippet {
  id: string;
  title: string;
  language: 'java' | 'typescript' | 'javascript' | 'json' | 'sql' | 'bash';
  context: string;
  code: string;
}

export type JournalStatus = 'published' | 'draft';

export interface JournalArticle {
  slug: string;
  title: string;
  category: string;
  status: JournalStatus;
  publishedAt: string | null;
  readingTime: string;
  featured: boolean;
  excerpt: string;
  toc: { id: string; title: string }[];
  sections: {
    id: string;
    heading: string;
    paragraphs: string[];
    code?: {
      language: 'java' | 'typescript' | 'json' | 'sql' | 'bash';
      title: string;
      content: string;
    };
  }[];
}

export interface BeyondCodeInterest {
  id: string;
  title: string;
  category: string;
  description: string;
  achievements?: string[];
}

