import { ArrowLeft, Lock } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Container } from '../components/layout/Container';
import { projects } from '../data/projects';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { NotFoundPage } from './NotFoundPage';

export function ProjectCaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug);

  useDocumentMeta({
    title: project ? `${project.title} — Case Study` : 'Project Not Found',
    description: project
      ? project.summary
      : 'The requested project case study could not be found.',
    path: slug ? `/projects/${slug}` : '/',
  });

  if (!project) {
    return <NotFoundPage />;
  }

  return (
    <div className="bg-[#F5F5F3] py-14 sm:py-20">
      <Container narrow>
        <Link
          to="/#work"
          className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#595959] hover:text-[#0B0B0B]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>

        <header className="mt-6 border-b border-[#D4D4D4] pb-8">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider text-[#595959]">
            <span>{project.category}</span>
            <span>·</span>
            <span>{project.period}</span>
            <span>·</span>
            <span className="rounded-[2px] border border-[#0B0B0B] bg-[#FFFFFF] px-2 py-0.5 text-[#0B0B0B]">
              {project.status}
            </span>
          </div>

          <h1 className="mt-4 text-[clamp(1.85rem,1.4rem+2vw,3rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[#0B0B0B]">
            {project.title}
          </h1>

          <p className="mt-3 font-mono text-sm text-[#3D3D3D]">{project.role}</p>

          <p className="mt-5 text-lg leading-[1.65] text-[#3D3D3D]">{project.summary}</p>
        </header>

        {project.privacyNote && (
          <div className="mt-8 flex items-start gap-3 rounded-[4px] border border-[#0B0B0B] bg-[#FFFFFF] p-4 text-sm text-[#3D3D3D]">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#0B0B0B]" aria-hidden="true" />
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0B0B0B]">
                {project.visibility}:{' '}
              </span>
              {project.privacyNote}
            </div>
          </div>
        )}

        <div className="mt-10 grid gap-8">
          <section className="rounded-[4px] border border-[#D4D4D4] bg-[#FFFFFF] p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-[#0B0B0B]">Verified Contributions</h2>
            <ul className="mt-4 space-y-3 text-base leading-relaxed text-[#3D3D3D]">
              {project.highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#0B0B0B]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-[4px] border border-[#D4D4D4] bg-[#FFFFFF] p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-[#0B0B0B]">
              Architecture & Scope Notes
            </h2>
            <ul className="mt-4 space-y-3 text-base leading-relaxed text-[#3D3D3D]">
              {project.architectureNotes.map((note) => (
                <li key={note} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#0B0B0B]" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-[4px] border border-[#D4D4D4] bg-[#FFFFFF] p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-[#0B0B0B]">Technology Stack</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-[2px] border border-[#D4D4D4] bg-[#F5F5F3] px-3 py-1.5 font-mono text-xs text-[#0B0B0B]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>
      </Container>
    </div>
  );
}

