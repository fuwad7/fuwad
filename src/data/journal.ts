import type { JournalArticle } from '../types';

export const journalCategories = [
  'All',
  'Java & Spring Boot',
  'API Engineering',
  'Backend Development',
  'Testing & Quality Assurance',
  'Database & Architecture',
  'Engineering Thoughts',
] as const;

/**
 * NOTE ON CONTENT INTEGRITY:
 * All proposed topics below are intentionally marked as `draft` with `publishedAt: null`
 * until full, verified articles are written. No fabricated publication dates or
 * auto-generated placeholder essays are presented as published work.
 */
export const journalArticles: JournalArticle[] = [
  {
    slug: 'building-rest-apis-with-java-spring-boot',
    title: 'Building REST APIs with Java Spring Boot',
    category: 'Java & Spring Boot',
    status: 'draft',
    publishedAt: null,
    readingTime: 'Draft Outline',
    featured: true,
    excerpt:
      'Working notes on structuring controllers, service boundaries, DTO validation, and consistent error responses in Spring Boot.',
    toc: [
      { id: 'overview', title: 'Draft Scope & Objectives' },
      { id: 'layering', title: 'Controller–Service–Repository Boundaries' },
      { id: 'contracts', title: 'DTOs and Predictable Error Envelopes' },
    ],
    sections: [
      {
        id: 'overview',
        heading: 'Draft Scope & Objectives',
        paragraphs: [
          'This article is currently in draft status. It will document practical patterns for designing clean RESTful services in Java and Spring Boot without over-engineering.',
        ],
      },
      {
        id: 'layering',
        heading: 'Controller–Service–Repository Boundaries',
        paragraphs: [
          'Planned sections will cover keeping HTTP concerns inside controllers, domain rules in service classes, and persistence queries in repositories.',
        ],
      },
      {
        id: 'contracts',
        heading: 'DTOs and Predictable Error Envelopes',
        paragraphs: [
          'Will include examples of @RestControllerAdvice exception mapping and request validation using Jakarta Bean Validation.',
        ],
        code: {
          language: 'java',
          title: 'Planned Example — Global Exception Handler',
          content: `@RestControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ApiError> handleNotFound(ResourceNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
            .body(new ApiError("RESOURCE_NOT_FOUND", ex.getMessage()));
    }
}`,
        },
      },
    ],
  },
  {
    slug: 'understanding-api-integration-in-modern-web-applications',
    title: 'Understanding API Integration in Modern Web Applications',
    category: 'API Engineering',
    status: 'draft',
    publishedAt: null,
    readingTime: 'Draft Outline',
    featured: true,
    excerpt:
      'Notes on aligning frontend TypeScript types with backend REST contracts, handling error states, and debugging request/response lifecycles.',
    toc: [
      { id: 'contract-alignment', title: 'Contract Alignment Between Frontend & Backend' },
      { id: 'state-handling', title: 'Loading, Empty, and Error States' },
    ],
    sections: [
      {
        id: 'contract-alignment',
        heading: 'Contract Alignment Between Frontend & Backend',
        paragraphs: [
          'Draft outline: exploring how clear JSON schemas and explicit HTTP status codes simplify React and Angular module integration.',
        ],
      },
      {
        id: 'state-handling',
        heading: 'Loading, Empty, and Error States',
        paragraphs: [
          'Planned notes on distinguishing network failures from 4xx validation errors so users receive actionable feedback.',
        ],
      },
    ],
  },
  {
    slug: 'rest-api-migration-challenges-and-best-practices',
    title: 'REST API Migration: Challenges and Best Practices',
    category: 'API Engineering',
    status: 'draft',
    publishedAt: null,
    readingTime: 'Draft Outline',
    featured: true,
    excerpt:
      'Reflections on migrating legacy endpoints to structured RESTful APIs while preserving consumer compatibility and data integrity.',
    toc: [
      { id: 'parity', title: 'Payload Parity & Backward Compatibility' },
      { id: 'verification', title: 'Side-by-Side Verification' },
    ],
    sections: [
      {
        id: 'parity',
        heading: 'Payload Parity & Backward Compatibility',
        paragraphs: [
          'Draft outline: documenting common pitfalls when migrating legacy service endpoints, including field naming drift, nullability changes, and status code mismatches.',
        ],
      },
      {
        id: 'verification',
        heading: 'Side-by-Side Verification',
        paragraphs: [
          'Planned checklist for comparing legacy and migrated API outputs across edge-case inputs before cutover.',
        ],
      },
    ],
  },
  {
    slug: 'unit-testing-vs-integration-testing',
    title: 'Unit Testing vs Integration Testing',
    category: 'Testing & Quality Assurance',
    status: 'draft',
    publishedAt: null,
    readingTime: 'Draft Outline',
    featured: false,
    excerpt:
      'Comparing fast isolated unit tests with API integration tests and UAT—knowing what each layer actually proves.',
    toc: [
      { id: 'scope', title: 'What Each Test Layer Proves' },
      { id: 'balance', title: 'Practical Testing Balance' },
    ],
    sections: [
      {
        id: 'scope',
        heading: 'What Each Test Layer Proves',
        paragraphs: [
          'Draft outline: unit tests verify isolated logic quickly; integration tests verify serialization, routing, database queries, and real HTTP contracts; UAT validates end-to-end user workflows.',
        ],
      },
      {
        id: 'balance',
        heading: 'Practical Testing Balance',
        paragraphs: [
          'Planned examples showing how to avoid brittle mocks while keeping test suites fast and reliable.',
        ],
      },
    ],
  },
  {
    slug: 'designing-maintainable-backend-services',
    title: 'Designing Maintainable Backend Services',
    category: 'Database & Architecture',
    status: 'draft',
    publishedAt: null,
    readingTime: 'Draft Outline',
    featured: false,
    excerpt:
      'Principles for keeping backend codebases readable as requirements grow: modular boundaries, clear naming, and disciplined database schemas.',
    toc: [
      { id: 'modularity', title: 'Modular Package Structure' },
      { id: 'data-integrity', title: 'Schema Discipline' },
    ],
    sections: [
      {
        id: 'modularity',
        heading: 'Modular Package Structure',
        paragraphs: [
          'Draft outline: organizing services around business capabilities rather than deeply nested generic utility layers.',
        ],
      },
      {
        id: 'data-integrity',
        heading: 'Schema Discipline',
        paragraphs: [
          'Planned notes on letting relational constraints in PostgreSQL protect data invariants.',
        ],
      },
    ],
  },
  {
    slug: 'lessons-learned-from-government-digital-transformation-projects',
    title: 'Lessons Learned from Government Digital Transformation Projects',
    category: 'Engineering Thoughts',
    status: 'draft',
    publishedAt: null,
    readingTime: 'Draft Outline',
    featured: false,
    excerpt:
      'Public-safe reflections on building and testing large-scale digital platforms: clarity in requirements, careful QA, and team collaboration.',
    toc: [
      { id: 'scale-and-responsibility', title: 'Engineering for Public-Scale Systems' },
      { id: 'collaboration', title: 'Cross-Team Communication & QA' },
    ],
    sections: [
      {
        id: 'scale-and-responsibility',
        heading: 'Engineering for Public-Scale Systems',
        paragraphs: [
          'Draft outline: high-level engineering takeaways on reliability, careful validation, and respecting confidentiality boundaries—without disclosing any internal system details.',
        ],
      },
      {
        id: 'collaboration',
        heading: 'Cross-Team Communication & QA',
        paragraphs: [
          'Planned reflections on how clear bug reproduction steps and API contract documentation accelerate delivery.',
        ],
      },
    ],
  },
];

