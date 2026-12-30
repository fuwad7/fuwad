import type { ProfileConfig } from '../types';

export const profileConfig: ProfileConfig = {
  brandName: 'FUAD HASAN®',
  fullName: 'Fuad Hasan',
  designation: 'Software Engineer',
  focusLine: 'Backend Development | Java | Spring Boot | REST APIs | Full-Stack Engineering',
  brandStatement: 'Engineering. Building. Exploring.',
  heroHeading: 'Building software. Solving problems. Exploring possibilities.',
  heroSubheading: 'I build software that solves real problems.',
  intro:
    'I am a Software Engineer with a focus on backend development, API engineering, and modern web applications. I enjoy building practical software solutions, integrating systems, solving technical problems, and continuously improving my engineering skills.',
  philosophy:
    'Reliable software is built on clear contracts, disciplined boundaries, and honest engineering—systems that remain understandable long after the first release.',
  location: 'Dhaka, Bangladesh',
  education: {
    degree: 'B.Sc. in Computing and Information System (CIS)',
    institution: 'Daffodil International University',
    completed: 'August 2026',
  },
  contact: {
    email: 'fuwad.dev@gmail.com',
    githubUsername: 'fuwad7',
    githubUrl: import.meta.env.VITE_GITHUB_URL || 'https://github.com/fuwad7',
    linkedinUrl: import.meta.env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/in/fuwad7',
    linkedinLabel: 'LinkedIn',
    websiteUrl: import.meta.env.VITE_SITE_URL || 'https://fuwad.pages.dev',
  },
  portrait: {
    // Configure VITE_PORTRAIT_URL or replace null with a verified local asset path in /public
    src: import.meta.env.VITE_PORTRAIT_URL || null,
    alt: 'Fuad Hasan — Software Engineer in Dhaka, Bangladesh',
    caption: 'Fuad Hasan — Software Engineer, Dhaka',
  },
};

