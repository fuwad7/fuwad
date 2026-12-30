import type { SkillGroup } from '../types';

export const skillGroups: SkillGroup[] = [
  {
    id: 'primary',
    title: 'Primary Backend & APIs',
    description: 'Core server-side development, service design, and system integration.',
    items: [
      'Java',
      'Spring Boot',
      'REST APIs',
      'API Development',
      'API Integration',
      'Backend Web Development',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    description: 'Building structured, maintainable interfaces connected to REST services.',
    items: ['React.js', 'Angular', 'JavaScript', 'TypeScript', 'Front-End Development'],
  },
  {
    id: 'testing',
    title: 'Testing & Quality Assurance',
    description: 'Validating API behavior, functional workflows, and release readiness.',
    items: ['Unit Testing', 'API Testing', 'Integration Testing', 'User Acceptance Testing'],
  },
  {
    id: 'engineering',
    title: 'Database & Architecture',
    description: 'Data modeling, technical documentation, and maintainable system structure.',
    items: ['PostgreSQL', 'Database Design', 'Software Architecture', 'Git', 'API Documentation'],
  },
];

