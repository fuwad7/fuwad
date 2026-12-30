import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { projects } from '../../data/projects';
import { ButtonLink } from '../buttons/Button';
import { Container } from '../layout/Container';
import {
  CrossfadeIcon,
  ExpandablePanel,
  StageGroup,
  StageItem,
} from '../motion/MotionPrimitives';
import { SectionHeader } from '../typography/SectionHeader';

export function ProjectsSection() {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);
  const featuredProjects = projects.filter((p) => p.featured);

  const toggleExpand = (slug: string) => {
    setExpandedSlug((prev) => (prev === slug ? null : slug));
  };

  return (
    <section id="work" className="border-b border-[#E4E4E0] bg-[#FFFFFF] py-20 sm:py-28">
      <Container>
        <SectionHeader
          eyebrow="03 / Selected Work"
          title="Projects & public engineering summaries."
          description="Each entry reflects verified responsibilities. For government and national platforms, only publicly shareable summaries are presented."
        />

        <StageGroup className="mt-14 grid gap-6 lg:grid-cols-3" stagger={0.08}>
          {featuredProjects.map((project) => {
            const isExpanded = expandedSlug === project.slug;
            return (
              <StageItem key={project.slug} className="flex">
                <article className="flex w-full flex-col justify-between rounded-[4px] border border-[#D4D4D4] bg-[#F5F5F3] p-6 transition-colors duration-[220ms] hover:border-[#0B0B0B]">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-[#595959]">
                      <span>{project.category}</span>
                      <span>{project.period}</span>
                    </div>

                    <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-[#0B0B0B]">
                      {project.title}
                    </h3>

                    <p className="mt-1.5 font-mono text-xs text-[#3D3D3D]">{project.role}</p>

                    <p className="mt-4 text-sm leading-[1.65] text-[#3D3D3D]">
                      {project.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-[2px] border border-[#D4D4D4] bg-[#FFFFFF] px-2 py-0.5 font-mono text-[11px] text-[#0B0B0B]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Principle 02: Expand the Same Element */}
                    <ExpandablePanel isOpen={isExpanded} className="mt-5 border-t border-[#D4D4D4] pt-4">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#595959]">
                        Verified Highlights
                      </p>
                      <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#3D3D3D]">
                        {project.highlights.map((item) => (
                          <li key={item} className="flex gap-2">
                            <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 bg-[#0B0B0B]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </ExpandablePanel>
                  </div>

                  {/* Principle 15: Buttons on One Line, Principle 08: 44px touch targets */}
                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#E4E4E0] pt-5">
                    <ButtonLink
                      to={`/projects/${project.slug}`}
                      variant="primary"
                      className="flex-1"
                    >
                      <span>View Case Study</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </ButtonLink>

                    <button
                      type="button"
                      onClick={() => toggleExpand(project.slug)}
                      aria-expanded={isExpanded}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[2px] border border-[#D4D4D4] bg-[#FFFFFF] px-3.5 text-xs font-medium text-[#0B0B0B] transition-colors hover:border-[#0B0B0B] cursor-pointer"
                    >
                      <CrossfadeIcon
                        activeKey={isExpanded ? 'less' : 'more'}
                        keyA="more"
                        keyB="less"
                        iconA={<ChevronDown className="h-4 w-4" aria-hidden="true" />}
                        iconB={<ChevronUp className="h-4 w-4" aria-hidden="true" />}
                      />
                      <span>{isExpanded ? 'Less' : 'Highlights'}</span>
                    </button>
                  </div>
                </article>
              </StageItem>
            );
          })}
        </StageGroup>
      </Container>
    </section>
  );
}

