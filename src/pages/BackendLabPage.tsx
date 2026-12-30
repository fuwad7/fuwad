import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CodeBlock } from '../components/code/CodeBlock';
import { Container } from '../components/layout/Container';
import { StageGroup, StageItem } from '../components/motion/MotionPrimitives';
import { SectionHeader } from '../components/typography/SectionHeader';
import { codeSnippets, engineeringNotes, mockApiEndpoints } from '../data/backendLab';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function BackendLabPage() {
  const [selectedEndpointId, setSelectedEndpointId] = useState(mockApiEndpoints[0].id);
  const [responseMode, setResponseMode] = useState<'success' | 'error'>('success');
  const [selectedSnippetId, setSelectedSnippetId] = useState(codeSnippets[0].id);

  useDocumentMeta({
    title: "Backend Engineer's Lab",
    description:
      'Interactive educational REST API showcase, system architecture diagrams, engineering notes, and Java/TypeScript/SQL code examples by Fuad Hasan.',
    path: '/lab',
  });

  const activeEndpoint =
    mockApiEndpoints.find((e) => e.id === selectedEndpointId) ?? mockApiEndpoints[0];
  const activeSnippet =
    codeSnippets.find((s) => s.id === selectedSnippetId) ?? codeSnippets[0];

  return (
    <div className="bg-[#F5F5F3]">
      {/* Dark Technical Hero */}
      <section className="surface-dark editorial-gradient-dark border-b border-[#2E2E2E] py-16 text-[#F5F5F3] sm:py-24">
        <Container>
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#A3A3A3] hover:text-[#FFFFFF]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <div className="mt-6">
            <SectionHeader
              eyebrow="Backend Engineer's Lab"
              title="Contracts, architecture, and practical backend craft."
              description="An interactive engineering workspace. All endpoints, schemas, and architecture diagrams below are educational examples built on local mock data—never confidential production systems."
              dark
            />
          </div>
        </Container>
      </section>

      {/* 9.2 API Engineering Showcase */}
      <section className="border-b border-[#E4E4E0] bg-[#FFFFFF] py-16 sm:py-24">
        <Container>
          <SectionHeader
            eyebrow="01 / API Engineering Showcase"
            title="Educational REST API Contract Explorer"
            description="Inspect request headers, payloads, and both success and error response envelopes using illustrative local mock data."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* Endpoint Selector */}
            <div className="space-y-3 lg:col-span-4">
              {mockApiEndpoints.map((endpoint) => {
                const isSelected = endpoint.id === activeEndpoint.id;
                return (
                  <button
                    key={endpoint.id}
                    type="button"
                    onClick={() => {
                      setSelectedEndpointId(endpoint.id);
                      setResponseMode('success');
                    }}
                    className={`flex min-h-[56px] w-full flex-col items-start rounded-[4px] border p-4 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#0B0B0B] bg-[#0B0B0B] text-[#FFFFFF]'
                        : 'border-[#D4D4D4] bg-[#F5F5F3] text-[#0B0B0B] hover:border-[#0B0B0B]'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-mono text-xs">
                      <span
                        className={`rounded-[2px] px-1.5 py-0.5 font-semibold ${
                          isSelected
                            ? 'bg-[#FFFFFF] text-[#0B0B0B]'
                            : 'bg-[#0B0B0B] text-[#FFFFFF]'
                        }`}
                      >
                        {endpoint.method}
                      </span>
                      <span className="break-all">{endpoint.path}</span>
                    </div>
                    <span
                      className={`mt-1.5 text-xs ${
                        isSelected ? 'text-[#D4D4D4]' : 'text-[#595959]'
                      }`}
                    >
                      {endpoint.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Request & Response Panel */}
            <div className="space-y-5 lg:col-span-8">
              <div className="rounded-[4px] border border-[#D4D4D4] bg-[#F5F5F3] p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-sm font-semibold text-[#0B0B0B]">
                      {activeEndpoint.method} {activeEndpoint.path}
                    </p>
                    <p className="mt-1 text-sm text-[#3D3D3D]">{activeEndpoint.description}</p>
                  </div>

                  {/* Toggle 200 vs Error */}
                  <div
                    role="group"
                    aria-label="Response status simulation"
                    className="inline-flex rounded-[2px] border border-[#D4D4D4] bg-[#FFFFFF] p-1"
                  >
                    <button
                      type="button"
                      onClick={() => setResponseMode('success')}
                      className={`min-h-[36px] rounded-[2px] px-3 font-mono text-xs font-medium cursor-pointer ${
                        responseMode === 'success'
                          ? 'bg-[#0B0B0B] text-[#FFFFFF]'
                          : 'text-[#595959] hover:text-[#0B0B0B]'
                      }`}
                    >
                      {activeEndpoint.statusCode} OK
                    </button>
                    <button
                      type="button"
                      onClick={() => setResponseMode('error')}
                      className={`min-h-[36px] rounded-[2px] px-3 font-mono text-xs font-medium cursor-pointer ${
                        responseMode === 'error'
                          ? 'bg-[#0B0B0B] text-[#FFFFFF]'
                          : 'text-[#595959] hover:text-[#0B0B0B]'
                      }`}
                    >
                      {activeEndpoint.errorStatusCode} Error
                    </button>
                  </div>
                </div>

                <div className="mt-4 grid gap-4 border-t border-[#D4D4D4] pt-4 sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#595959]">
                      Request Headers
                    </p>
                    <pre className="mt-2 overflow-x-auto rounded-[2px] border border-[#E4E4E0] bg-[#FFFFFF] p-3 font-mono text-xs text-[#0B0B0B]">
                      {JSON.stringify(activeEndpoint.requestHeaders, null, 2)}
                    </pre>
                  </div>

                  {activeEndpoint.requestBody && (
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#595959]">
                        Example Request Body
                      </p>
                      <pre className="mt-2 overflow-x-auto rounded-[2px] border border-[#E4E4E0] bg-[#FFFFFF] p-3 font-mono text-xs text-[#0B0B0B]">
                        {activeEndpoint.requestBody}
                      </pre>
                    </div>
                  )}
                </div>
              </div>

              <CodeBlock
                language="json"
                title={
                  responseMode === 'success'
                    ? `HTTP ${activeEndpoint.statusCode} — Success Response (Mock)`
                    : `HTTP ${activeEndpoint.errorStatusCode} — Error Response (Mock)`
                }
                context="Educational Mock Payload"
                code={
                  responseMode === 'success'
                    ? activeEndpoint.responseBody
                    : activeEndpoint.errorResponseBody
                }
              />
            </div>
          </div>
        </Container>
      </section>

      {/* 9.3 System Architecture */}
      <section className="border-b border-[#E4E4E0] bg-[#F5F5F3] py-16 sm:py-24">
        <Container>
          <SectionHeader
            eyebrow="02 / System Architecture"
            title="Educational Request Lifecycle & Layering"
            description="Illustrative architectural patterns showing clean separation of concerns between client, REST controller, domain service, and relational database."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {/* Diagram 1: Controller-Service-Repository */}
            <div className="rounded-[4px] border border-[#D4D4D4] bg-[#FFFFFF] p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-[#595959]">
                Educational Example A
              </p>
              <h3 className="mt-1 text-lg font-semibold text-[#0B0B0B]">
                Controller → Service → Repository Architecture
              </h3>
              <div className="mt-6 overflow-x-auto">
                <svg
                  viewBox="0 0 640 160"
                  role="img"
                  aria-label="Educational diagram showing Client sending HTTP request to Controller, then Service, then Repository, then PostgreSQL"
                  className="min-w-[520px] w-full"
                >
                  <defs>
                    <marker
                      id="arrow"
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0B0B0B" />
                    </marker>
                  </defs>

                  {[
                    { x: 10, title: 'Client / UI', sub: 'React / HTTP' },
                    { x: 170, title: 'Controller', sub: 'DTO & Validation' },
                    { x: 330, title: 'Service', sub: 'Domain Rules' },
                    { x: 490, title: 'Repository', sub: 'PostgreSQL' },
                  ].map((box, idx) => (
                    <g key={box.title}>
                      <rect
                        x={box.x}
                        y={36}
                        width={130}
                        height={76}
                        rx={3}
                        fill={idx === 2 ? '#0B0B0B' : '#F5F5F3'}
                        stroke="#0B0B0B"
                        strokeWidth={1.5}
                      />
                      <text
                        x={box.x + 65}
                        y={68}
                        textAnchor="middle"
                        fill={idx === 2 ? '#FFFFFF' : '#0B0B0B'}
                        fontSize="13"
                        fontWeight="600"
                        fontFamily="Inter, sans-serif"
                      >
                        {box.title}
                      </text>
                      <text
                        x={box.x + 65}
                        y={88}
                        textAnchor="middle"
                        fill={idx === 2 ? '#D4D4D4' : '#595959'}
                        fontSize="11"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {box.sub}
                      </text>
                      {idx < 3 && (
                        <line
                          x1={box.x + 132}
                          y1={74}
                          x2={box.x + 158}
                          y2={74}
                          stroke="#0B0B0B"
                          strokeWidth={1.5}
                          markerEnd="url(#arrow)"
                        />
                      )}
                    </g>
                  ))}
                </svg>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#595959]">
                HTTP transport and validation stay in the Controller; business rules live in the
                Service layer; SQL/ORM persistence stays isolated in the Repository.
              </p>
            </div>

            {/* Diagram 2: REST API Integration & Error Boundary */}
            <div className="rounded-[4px] border border-[#D4D4D4] bg-[#FFFFFF] p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-[#595959]">
                Educational Example B
              </p>
              <h3 className="mt-1 text-lg font-semibold text-[#0B0B0B]">
                Frontend-to-Backend Contract & Validation Flow
              </h3>
              <div className="mt-6 overflow-x-auto">
                <svg
                  viewBox="0 0 640 160"
                  role="img"
                  aria-label="Educational diagram showing Frontend typed request, API boundary validation, and structured 200 or 4xx response"
                  className="min-w-[520px] w-full"
                >
                  <rect
                    x={16}
                    y={36}
                    width={170}
                    height={76}
                    rx={3}
                    fill="#F5F5F3"
                    stroke="#0B0B0B"
                    strokeWidth={1.5}
                  />
                  <text
                    x={101}
                    y={68}
                    textAnchor="middle"
                    fill="#0B0B0B"
                    fontSize="13"
                    fontWeight="600"
                    fontFamily="Inter, sans-serif"
                  >
                    Typed API Client
                  </text>
                  <text
                    x={101}
                    y={88}
                    textAnchor="middle"
                    fill="#595959"
                    fontSize="11"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    Request + Headers
                  </text>

                  <line
                    x1={188}
                    y1={74}
                    x2={232}
                    y2={74}
                    stroke="#0B0B0B"
                    strokeWidth={1.5}
                    markerEnd="url(#arrow)"
                  />

                  <rect
                    x={236}
                    y={36}
                    width={170}
                    height={76}
                    rx={3}
                    fill="#171717"
                    stroke="#0B0B0B"
                    strokeWidth={1.5}
                  />
                  <text
                    x={321}
                    y={68}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="13"
                    fontWeight="600"
                    fontFamily="Inter, sans-serif"
                  >
                    Schema & Auth Gate
                  </text>
                  <text
                    x={321}
                    y={88}
                    textAnchor="middle"
                    fill="#A3A3A3"
                    fontSize="11"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    Validate DTO
                  </text>

                  <line
                    x1={408}
                    y1={56}
                    x2={456}
                    y2={42}
                    stroke="#0B0B0B"
                    strokeWidth={1.5}
                    markerEnd="url(#arrow)"
                  />
                  <line
                    x1={408}
                    y1={92}
                    x2={456}
                    y2={106}
                    stroke="#737373"
                    strokeWidth={1.5}
                    markerEnd="url(#arrow)"
                  />

                  <rect
                    x={460}
                    y={16}
                    width={160}
                    height={46}
                    rx={3}
                    fill="#FFFFFF"
                    stroke="#0B0B0B"
                    strokeWidth={1.5}
                  />
                  <text
                    x={540}
                    y={44}
                    textAnchor="middle"
                    fill="#0B0B0B"
                    fontSize="12"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    200 OK · data[]
                  </text>

                  <rect
                    x={460}
                    y={84}
                    width={160}
                    height={46}
                    rx={3}
                    fill="#F5F5F3"
                    stroke="#737373"
                    strokeWidth={1.5}
                  />
                  <text
                    x={540}
                    y={112}
                    textAnchor="middle"
                    fill="#3D3D3D"
                    fontSize="12"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    4xx · error{}
                  </text>
                </svg>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#595959]">
                Consistent success and error envelopes allow frontend modules to handle validation
                feedback predictably without brittle status-code guesswork.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 9.4 Code Showcase */}
      <section className="border-b border-[#E4E4E0] bg-[#FFFFFF] py-16 sm:py-24">
        <Container>
          <SectionHeader
            eyebrow="03 / Code Showcase"
            title="Reference Snippets"
            description="Clean, readable patterns across Java, TypeScript, SQL, and Bash—rendered with slashed zeros for unambiguous technical reading."
          />

          <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Code language tabs">
            {codeSnippets.map((snippet) => {
              const active = snippet.id === activeSnippet.id;
              return (
                <button
                  key={snippet.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedSnippetId(snippet.id)}
                  className={`min-h-[44px] rounded-[2px] border px-4 font-mono text-xs font-medium uppercase tracking-wider transition-colors cursor-pointer ${
                    active
                      ? 'border-[#0B0B0B] bg-[#0B0B0B] text-[#FFFFFF]'
                      : 'border-[#D4D4D4] bg-[#F5F5F3] text-[#3D3D3D] hover:border-[#0B0B0B] hover:text-[#0B0B0B]'
                  }`}
                >
                  {snippet.language}
                </button>
              );
            })}
          </div>

          <div className="mt-5">
            <CodeBlock
              code={activeSnippet.code}
              language={activeSnippet.language}
              title={activeSnippet.title}
              context={activeSnippet.context}
            />
          </div>
        </Container>
      </section>

      {/* 9.1 Engineering Notes */}
      <section className="bg-[#F5F5F3] py-16 sm:py-24">
        <Container>
          <SectionHeader
            eyebrow="04 / Engineering Notes"
            title="Core Backend & Quality Principles"
          />

          <StageGroup className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
            {engineeringNotes.map((note) => (
              <StageItem key={note.id}>
                <article className="h-full rounded-[4px] border border-[#D4D4D4] bg-[#FFFFFF] p-6">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#595959]">
                    {note.tag}
                  </span>
                  <h3 className="mt-1.5 text-lg font-semibold text-[#0B0B0B]">{note.topic}</h3>
                  <p className="mt-3 text-sm leading-[1.65] text-[#3D3D3D]">{note.summary}</p>
                  <ul className="mt-4 space-y-1.5 border-t border-[#E4E4E0] pt-4 text-xs text-[#3D3D3D]">
                    {note.keyPrinciples.map((p) => (
                      <li key={p} className="flex gap-2">
                        <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 bg-[#0B0B0B]" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </StageItem>
            ))}
          </StageGroup>
        </Container>
      </section>
    </div>
  );
}

