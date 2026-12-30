import { ArrowRight, Terminal } from 'lucide-react';
import { engineeringNotes } from '../../data/backendLab';
import { ButtonLink } from '../buttons/Button';
import { Container } from '../layout/Container';
import { StageGroup, StageItem } from '../motion/MotionPrimitives';
import { SectionHeader } from '../typography/SectionHeader';

export function BackendLabPreview() {
  const featuredNotes = engineeringNotes.slice(0, 4);

  return (
    <section
      id="lab-preview"
      className="surface-dark editorial-gradient-dark border-b border-[#2E2E2E] py-20 text-[#F5F5F3] sm:py-28"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="04 / Backend Engineer's Lab"
            title="Architecture notes, API contracts, and code."
            description="An engineering workspace featuring educational REST API demonstrations, system architecture diagrams, and backend reference patterns."
            dark
          />

          <div className="shrink-0">
            <ButtonLink to="/lab" variant="dark-primary">
              <Terminal className="h-4 w-4" aria-hidden="true" />
              <span>Open Backend Lab</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>

        <StageGroup className="mt-12 grid gap-5 md:grid-cols-2" stagger={0.07}>
          {featuredNotes.map((note) => (
            <StageItem key={note.id}>
              <article className="h-full rounded-[4px] border border-[#2E2E2E] bg-[#171717] p-6 transition-colors duration-[220ms] hover:border-[#737373]">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold tracking-[-0.01em] text-[#FFFFFF]">
                    {note.topic}
                  </h3>
                  <span className="rounded-[2px] border border-[#2E2E2E] bg-[#0B0B0B] px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[#A3A3A3]">
                    {note.tag}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-[1.65] text-[#D4D4D4]">{note.summary}</p>
                <ul className="mt-4 space-y-1.5 border-t border-[#2E2E2E] pt-4 font-mono text-xs text-[#A3A3A3]">
                  {note.keyPrinciples.slice(0, 2).map((p) => (
                    <li key={p} className="flex gap-2">
                      <span aria-hidden="true" className="text-[#FFFFFF]">
                        —
                      </span>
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
  );
}

