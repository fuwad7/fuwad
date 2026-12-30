import type { CodeSnippet, EngineeringNote, MockApiEndpoint } from '../types';

export const engineeringNotes: EngineeringNote[] = [
  {
    id: 'java-spring-boot',
    topic: 'Java & Spring Boot',
    tag: 'BACKEND CORE',
    summary:
      'Structuring Spring Boot services with explicit boundaries: thin controllers for HTTP transport, focused service classes for domain rules, and repositories strictly for persistence.',
    keyPrinciples: [
      'Prefer constructor injection over field injection for testability.',
      'Use DTOs at API boundaries instead of exposing JPA entities directly.',
      'Centralize exception mapping with @RestControllerAdvice.',
    ],
  },
  {
    id: 'rest-api-design',
    topic: 'REST API Design',
    tag: 'CONTRACTS',
    summary:
      'Designing predictable, resource-oriented endpoints where status codes, pagination envelopes, and validation errors follow a single consistent contract.',
    keyPrinciples: [
      'Use plural nouns for resource collections (/api/v1/projects).',
      'Return 201 Created with Location header on resource creation.',
      'Standardize error payloads with timestamp, status, code, and message.',
    ],
  },
  {
    id: 'api-integration',
    topic: 'API Integration',
    tag: 'SYSTEMS',
    summary:
      'Connecting frontend modules and external services safely by validating payloads at boundaries, handling timeouts, and distinguishing transport errors from business validation.',
    keyPrinciples: [
      'Type API contracts explicitly in TypeScript on the frontend.',
      'Handle loading, empty, partial, and error states deliberately.',
      'Verify request/response serialization before UI integration.',
    ],
  },
  {
    id: 'api-migration',
    topic: 'API Migration',
    tag: 'EVOLUTION',
    summary:
      'Moving legacy endpoints to modern RESTful services without breaking active consumers requires contract parity checks, versioning, and side-by-side verification.',
    keyPrinciples: [
      'Version routes (/api/v1, /api/v2) when breaking response shapes.',
      'Compare legacy vs. migrated payloads on representative test cases.',
      'Deprecate old endpoints gradually with clear consumer communication.',
    ],
  },
  {
    id: 'database-design',
    topic: 'Database Design',
    tag: 'PERSISTENCE',
    summary:
      'Modeling relational schemas in PostgreSQL with clear foreign keys, normalized core tables, and intentional indexes aligned with actual query patterns.',
    keyPrinciples: [
      'Enforce data integrity at the database level (NOT NULL, UNIQUE, FK).',
      'Index foreign keys and high-frequency filter columns deliberately.',
      'Keep schema changes reproducible with versioned migrations.',
    ],
  },
  {
    id: 'software-testing',
    topic: 'Software Testing & QA',
    tag: 'RELIABILITY',
    summary:
      'Combining unit tests for isolated business logic, API integration tests for contract verification, and structured UAT to catch workflow inconsistencies early.',
    keyPrinciples: [
      'Unit test domain rules without booting the full web container.',
      'Verify HTTP status codes, headers, and error bodies in API tests.',
      'Document reproducible steps and expected vs. actual behavior in UAT.',
    ],
  },
  {
    id: 'clean-code',
    topic: 'Clean Code & Architecture',
    tag: 'MAINTAINABILITY',
    summary:
      'Writing code for the next engineer who reads it: small functions, early returns, descriptive naming, and modular packages organized by domain rather than technical clutter.',
    keyPrinciples: [
      'Keep nesting shallow with guard clauses and early returns.',
      'Name methods after domain intent rather than implementation mechanics.',
      'Avoid premature abstraction; extract shared logic only when patterns stabilize.',
    ],
  },
];

export const mockApiEndpoints: MockApiEndpoint[] = [
  {
    id: 'list-projects',
    method: 'GET',
    path: '/api/v1/projects',
    title: 'List Public Portfolio Projects',
    description:
      'Illustrative educational endpoint returning paginated public project summaries with consistent metadata envelope.',
    requestHeaders: {
      Accept: 'application/json',
      'X-Request-Id': 'req_01J9K4M2P8',
    },
    statusCode: 200,
    responseBody: JSON.stringify(
      {
        status: 'success',
        data: [
          {
            slug: 'etcs-web-application',
            title: 'eTCS Web Application',
            category: 'National Digital Platform',
            visibility: 'PUBLIC_SUMMARY',
            stack: ['REST APIs', 'Frontend Components', 'API Integration'],
          },
          {
            slug: 'e-nothi-issue-resolver',
            title: 'e-Nothi Issue Resolver',
            category: 'Government Digital Platform',
            visibility: 'PUBLIC_SUMMARY',
            stack: ['React', 'Java', 'Spring Boot'],
          },
          {
            slug: 'hospital-management-system',
            title: 'Hospital Management System',
            category: 'Academic / Engineering',
            visibility: 'PUBLIC',
            stack: ['Java', 'Spring Boot', 'PostgreSQL'],
          },
        ],
        meta: {
          page: 1,
          perPage: 10,
          total: 3,
        },
      },
      null,
      2
    ),
    errorStatusCode: 400,
    errorResponseBody: JSON.stringify(
      {
        status: 'error',
        error: {
          code: 'INVALID_PAGINATION_PARAM',
          message: 'Query parameter "page" must be a positive integer >= 1.',
          path: '/api/v1/projects',
        },
      },
      null,
      2
    ),
  },
  {
    id: 'get-project-detail',
    method: 'GET',
    path: '/api/v1/projects/e-nothi-issue-resolver',
    title: 'Fetch Single Project Summary',
    description:
      'Illustrative educational endpoint demonstrating resource lookup by slug and structured 404 error handling.',
    requestHeaders: {
      Accept: 'application/json',
      'X-Request-Id': 'req_01J9K4N7Q3',
    },
    statusCode: 200,
    responseBody: JSON.stringify(
      {
        status: 'success',
        data: {
          slug: 'e-nothi-issue-resolver',
          title: 'e-Nothi Issue Resolver',
          role: 'Frontend (React) & Backend (Java Spring Boot) Contribution',
          visibility: 'PUBLIC_SUMMARY',
          technologies: ['React', 'Java', 'Spring Boot', 'REST APIs'],
        },
      },
      null,
      2
    ),
    errorStatusCode: 404,
    errorResponseBody: JSON.stringify(
      {
        status: 'error',
        error: {
          code: 'PROJECT_NOT_FOUND',
          message: 'No public project found for slug "unknown-slug".',
          path: '/api/v1/projects/unknown-slug',
        },
      },
      null,
      2
    ),
  },
  {
    id: 'validate-contact-payload',
    method: 'POST',
    path: '/api/v1/inquiries/validate',
    title: 'Validate Inquiry Payload (Dry Run)',
    description:
      'Educational example of a server-side validation endpoint returning field-level validation errors on invalid input.',
    requestHeaders: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    requestBody: JSON.stringify(
      {
        senderName: 'Engineering Peer',
        senderEmail: 'peer@example.com',
        topic: 'Backend Architecture Discussion',
      },
      null,
      2
    ),
    statusCode: 200,
    responseBody: JSON.stringify(
      {
        status: 'success',
        data: {
          valid: true,
          normalizedTopic: 'backend-architecture-discussion',
          message: 'Payload passed schema validation.',
        },
      },
      null,
      2
    ),
    errorStatusCode: 422,
    errorResponseBody: JSON.stringify(
      {
        status: 'error',
        error: {
          code: 'VALIDATION_FAILED',
          message: 'One or more fields failed validation.',
          details: [
            { field: 'senderEmail', issue: 'Must be a valid email address.' },
          ],
        },
      },
      null,
      2
    ),
  },
];

export const codeSnippets: CodeSnippet[] = [
  {
    id: 'java-controller',
    title: 'ProjectController.java — Clean REST Boundary',
    language: 'java',
    context: 'Java / Spring Boot (Educational Example)',
    code: `@RestController
@RequestMapping("/api/v1/projects")
public class ProjectController {

    private final ProjectService projectService;

    public ProjectController(ProjectService projectService) {
        this.projectService = projectService;
    }

    @GetMapping
    public ResponseEntity<ApiEnvelope<List<ProjectSummaryDto>>> listPublicProjects(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        if (page < 0 || size <= 0 || size > 50) {
            throw new InvalidPaginationException("Invalid page or size parameter.");
        }

        List<ProjectSummaryDto> items = projectService.findPublicSummaries(page, size);
        return ResponseEntity.ok(ApiEnvelope.success(items));
    }
}`,
  },
  {
    id: 'ts-api-client',
    title: 'apiClient.ts — Typed Fetch Wrapper',
    language: 'typescript',
    context: 'TypeScript / Frontend Integration (Educational Example)',
    code: `export interface ApiError {
  code: string;
  message: string;
}

export async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...init?.headers,
    },
  });

  const payload = await response.json();

  if (!response.ok) {
    const err: ApiError = payload?.error ?? {
      code: 'HTTP_ERROR',
      message: \`Request failed with status \${response.status}\`,
    };
    throw new Error(\`[\${err.code}] \${err.message}\`);
  }

  return payload.data as T;
}`,
  },
  {
    id: 'sql-schema',
    title: 'schema.sql — Normalized Project & Tag Model',
    language: 'sql',
    context: 'PostgreSQL / Database Design (Educational Example)',
    code: `CREATE TABLE projects (
    id          BIGSERIAL PRIMARY KEY,
    slug        VARCHAR(120) NOT NULL UNIQUE,
    title       VARCHAR(180) NOT NULL,
    visibility  VARCHAR(32)  NOT NULL DEFAULT 'PUBLIC_SUMMARY',
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE TABLE project_technologies (
    project_id  BIGINT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    tech_name   VARCHAR(64) NOT NULL,
    PRIMARY KEY (project_id, tech_name)
);

CREATE INDEX idx_projects_visibility ON projects (visibility);`,
  },
  {
    id: 'bash-curl',
    title: 'verify-api.sh — Quick Contract Check',
    language: 'bash',
    context: 'Bash / API Testing (Educational Example)',
    code: `#!/usr/bin/env bash
set -euo pipefail

BASE_URL="http://localhost:8080/api/v1"

curl -sS -i \\
  -H "Accept: application/json" \\
  -H "X-Request-Id: req_010_check" \\
  "\${BASE_URL}/projects?page=1&size=10"`,
  },
];

