import { experienceRoles } from '../../data/experience';
import { Container } from '../layout/Container';
import { StageGroup, StageItem } from '../motion/MotionPrimitives';
import { SectionHeader } from '../typography/SectionHeader';

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-[#E4E4E0] bg-[#F5F5F3] py-20 sm:py-28">
      <Container>
        <SectionHeader
          eyebrow="02 / Experience"
          title="Building and validating systems in production."
          description="A clear, factual record of my software engineering responsibilities across national digital platforms and government transformation initiatives."
        />

        <StageGroup className="mt-14 space-y-10" stagger={0.1}>
          {experienceRoles.map((role) => (
            <StageItem key={role.id}>
              <article
                className={`rounded-[4px] border bg-[#FFFFFF] p-6 sm:p-8 ${
                  role.isCurrent
                    ? 'border-[#0B0B0B] shadow-[0_8px_24px_rgba(11,11,11,0.06)]'
                    : 'border-[#D4D4D4]'
                }`}
              >
                <div className="flex flex-col justify-between gap-3 border-b border-[#E4E4E0] pb-5 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#0B0B0B] sm:text-2xl">
                        {role.title}
                      </h3>
                      {role.isCurrent && (
                        <span className="rounded-[2px] bg-[#0B0B0B] px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[#FFFFFF]">
                          Current
                        </span>
                      )}
                    </div>
                    {role.organization && (
                      <p className="mt-1 text-base font-medium text-[#3D3D3D]">
                        {role.organization}
                      </p>
                    )}
                  </div>

                  <p className="font-mono text-xs uppercase tracking-wider text-[#595959]">
                    {role.period}
                  </p>
                </div>

                <p className="mt-5 max-w-3xl text-base leading-[1.65] text-[#3D3D3D]">
                  {role.summary}
                </p>

                {/* Distinct responsibility tracks (e.g. eTCS Primary Dev vs eTDS QA) */}
                <div className="mt-7 grid gap-6 lg:grid-cols-2">
                  {role.tracks.map((track) => (
                    <div
                      key={track.label}
                      className="rounded-[4px] border border-[#E4E4E0] bg-[#F5F5F3] p-5"
                    >
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#595959]">
                        {track.label}
                      </p>
                      <h4 className="mt-1 text-base font-semibold text-[#0B0B0B]">
                        {track.context}
                      </h4>
                      <ul className="mt-3.5 space-y-2 text-sm leading-relaxed text-[#3D3D3D]">
                        {track.items.map((item) => (
                          <li key={item} className="flex gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#0B0B0B]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#E4E4E0] pt-5">
                  {role.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[2px] border border-[#D4D4D4] bg-[#FFFFFF] px-2.5 py-1 font-mono text-xs text-[#3D3D3D]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </StageItem>
          ))}
        </StageGroup>
      </Container>
    </section>
  );
}

