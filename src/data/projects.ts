import type { ProjectEntry } from '../types';

export const projects: ProjectEntry[] = [
  {
    slug: 'etcs-web-application',
    title: 'eTCS Web Application',
    category: 'National Digital Platform',
    role: 'Primary Software Development — Frontend & API Integration',
    period: 'September 2026 – Present',
    status: 'Active Production Role',
    visibility: 'Public Summary Only',
    featured: true,
    summary:
      'Developing and enhancing web application modules for the National Board of Revenue (NBR) eTCS platform, connecting frontend components with backend REST APIs and verifying end-to-end request/response behavior.',
    technologies: ['REST APIs', 'Frontend Components', 'API Integration', 'API Integration Testing'],
    highlights: [
      'Developing and enhancing eTCS web application features.',
      'Integrating backend REST APIs with frontend modules and handling request/response lifecycles.',
      'Performing API integration testing and troubleshooting application-level issues.',
      'Supporting continuous feature enhancements and production bug fixes.',
    ],
    architectureNotes: [
      'Public summary only: internal endpoints, schemas, and protected government architecture are intentionally excluded.',
      'Focuses on clean contract alignment between frontend UI states and backend REST responses.',
    ],
    privacyNote:
      'Confidential government system details, internal URLs, and employer identifiers are omitted.',
  },
  {
    slug: 'e-nothi-issue-resolver',
    title: 'e-Nothi Issue Resolver',
    category: 'Government Digital Platform',
    role: 'Frontend (React) & Backend (Java Spring Boot) Contribution',
    period: 'a2i Internship',
    status: 'Completed Internship Contribution',
    visibility: 'Public Summary Only',
    featured: true,
    summary:
      'Contributed to the e-Nothi (d-Nothi) Issue Resolver application during my internship at Aspire to Innovate (a2i), building React frontend workflows and integrating Java Spring Boot backend services.',
    technologies: ['React', 'Java', 'Spring Boot', 'REST APIs', 'API Integration'],
    highlights: [
      'Worked on frontend development using React to improve issue tracking and resolution workflows.',
      'Contributed to Java Spring Boot backend functionality and API integration.',
      'Enhanced frontend components and connected them with backend REST modules.',
      'Collaborated with developers to implement features and resolve technical issues.',
    ],
    architectureNotes: [
      'Public summary only: internal government infrastructure and source code are not publicly disclosed.',
      'Structured around modular React views consuming Spring Boot REST endpoints.',
    ],
    privacyNote:
      'Presented as a public-safe engineering summary in accordance with government platform confidentiality.',
  },
  {
    slug: 'hospital-management-system',
    title: 'Hospital Management System',
    category: 'Academic / Software Engineering Project',
    role: 'Full-Stack & Database Design',
    period: 'Academic / Personal',
    status: 'Case Study Pending',
    visibility: 'Public',
    featured: true,
    summary:
      'A structured software engineering project designed to manage patient records, appointments, and clinical workflows with relational database modeling and clean service boundaries.',
    technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'REST APIs', 'Database Design'],
    highlights: [
      'Designed relational database schemas for patients, doctors, and appointment scheduling.',
      'Structured RESTful service layers separating controller, service, and repository responsibilities.',
      'Detailed case study documentation and repository breakdown are being prepared.',
    ],
    architectureNotes: [
      'Case study pending: full schema diagrams and endpoint documentation will be added once finalized.',
    ],
  },
];

