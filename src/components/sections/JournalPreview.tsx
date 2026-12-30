import { ArrowRight, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { journalArticles } from '../../data/journal';
import { ButtonLink } from '../buttons/Button';
import { Container } from '../layout/Container';
import { StageGroup, StageItem } from '../motion/MotionPrimitives';
import { SectionHeader } from '../typography/SectionHeader';

export function JournalPreview() {
  const featuredArticles = journalArticles.filter((a) => a.featured).slice(0, 3);

  return (
    <section id="journal-preview" className="border-b border-[#E4E4E0] bg-[#F5F5F3] py-20 sm:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="05 / Engineering Journal"
            title="Technical notes and working drafts."
            description="Proposed topics and structured outlines documenting what I am building, integrating, and refining across backend and full-stack engineering."
          />

          <div className="shrink-0">
            <ButtonLink to="/journal" variant="secondary">
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Browse All Notes</span>
            </ButtonLink>
          </div>
        </div>

        <StageGroup className="mt-12 grid gap-6 lg:grid-cols-3" stagger={0.08}>
          {featuredArticles.map((article) => (
            <StageItem key={article.slug} className="flex">
              <article className="flex w-full flex-col justify-between rounded-[4px] border border-[#D4D4D4] bg-[#FFFFFF] p-6 transition-colors duration-[220ms] hover:border-[#0B0B0B]">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-[#595959]">
                    <span>{article.category}</span>
                    <span className="rounded-[2px] border border-[#D4D4D4] bg-[#F5F5F3] px-2 py-0.5 text-[#0B0B0B]">
                      {article.status === 'draft' ? 'Draft' : article.publishedAt}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold leading-snug tracking-[-0.015em] text-[#0B0B0B]">
                    <Link
                      to={`/journal/${article.slug}`}
                      className="hover:underline focus-visible:underline"
                    >
                      {article.title}
                    </Link>
                  </h3>

                  <p className="mt-3 text-sm leading-[1.65] text-[#3D3D3D]">{article.excerpt}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#E4E4E0] pt-4">
                  <span className="font-mono text-xs text-[#595959]">{article.readingTime}</span>
                  <Link
                    to={`/journal/${article.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#0B0B0B] hover:underline"
                  >
                    <span>Read outline</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </StageItem>
          ))}
        </StageGroup>
      </Container>
    </section>
  );
}

