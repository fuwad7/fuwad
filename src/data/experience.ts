import type { ExperienceRole } from '../types';

export const experienceRoles: ExperienceRole[] = [
  {
    id: 'current-software-engineer',
    title: 'Software Engineer',
    organization: null, // Intentionally omitted per privacy requirement
    period: 'September 2026 – Present',
    isCurrent: true,
    summary:
      'Working on national-scale tax and revenue web platforms, balancing primary full-stack feature development on eTCS with structured quality assurance and validation on eTDS.',
    tracks: [
      {
        label: 'Primary Development',
        context: 'eTCS Web Application — National Board of Revenue (NBR)',
        items: [
          'Developing and enhancing eTCS web application features.',
          'Working with frontend components and integrating backend REST APIs with frontend modules.',
          'Handling API request and response integration across application workflows.',
          'Performing API integration testing and troubleshooting application-level issues.',
          'Supporting ongoing feature enhancements and bug fixes.',
        ],
      },
      {
        label: 'Quality Assurance & Testing',
        context: 'eTDS Platform',
        items: [
          'Conducting unit testing, API testing, and User Acceptance Testing (UAT).',
          'Performing functional validation across platform workflows.',
          'Identifying, documenting, and reporting bugs and application inconsistencies.',
        ],
      },
    ],
    technologies: [
      'REST APIs',
      'API Integration',
      'Frontend Components',
      'API Testing',
      'Unit Testing',
      'UAT',
    ],
  },
  {
    id: 'a2i-java-developer-intern',
    title: 'Java Developer Intern',
    organization: 'Aspire to Innovate (a2i)',
    period: 'Internship',
    isCurrent: false,
    summary:
      'Contributed to Bangladesh Government digital transformation initiatives, working across RESTful API engineering, platform migration, and full-stack feature delivery.',
    tracks: [
      {
        label: 'Broader Platform Engineering',
        context: 'Bangladesh Government Digital Transformation Projects',
        items: [
          'Worked on multiple Bangladesh Government digital transformation projects.',
          'Developed, integrated, and migrated RESTful APIs using Java and Spring Boot across government platforms.',
          'Collaborated with engineering teams to implement features and resolve technical issues.',
        ],
      },
      {
        label: 'Named Application Contribution',
        context: 'e-Nothi (d-Nothi) Issue Resolver',
        items: [
          'Contributed to the e-Nothi (also referred to as d-Nothi) Issue Resolver application.',
          'Worked on frontend development using React and Java Spring Boot for backend functionality.',
          'Enhanced frontend components, application workflows, and integrated backend APIs with frontend modules.',
        ],
      },
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'React',
      'RESTful APIs',
      'API Migration',
      'API Integration',
    ],
  },
];

