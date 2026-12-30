import { profileConfig } from '../../data/profile';
import { skillGroups } from '../../data/skills';
import { Container } from '../layout/Container';
import { MaskReveal, StageGroup, StageItem } from '../motion/MotionPrimitives';
import { SectionHeader } from '../typography/SectionHeader';

export function AboutSection() {
  return (
    <section id="about" className="border-b border-[#E4E4E0] bg-[#FFFFFF] py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="01 / About"
              title="Engineering with clarity, discipline, and purpose."
            />

            <MaskReveal delay={0.12}>
              <div className="mt-8 border-l-2 border-[#0B0B0B] pl-5">
                <p className="font-mono text-xs uppercase tracking-wider text-[#595959]">
                  Education
                </p>
                <p className="mt-1.5 text-base font-semibold text-[#0B0B0B]">
                  {profileConfig.education.degree}
                </p>
                <p className="mt-0.5 text-sm text-[#3D3D3D]">
                  {profileConfig.education.institution}
                </p>
                <p className="mt-1 font-mono text-xs text-[#595959]">
                  Completed: {profileConfig.education.completed}
                </p>
              </div>
            </MaskReveal>

            {/* Principle 27: Hang the Quote Marks */}
            <MaskReveal delay={0.16}>
              <blockquote className="hanging-quote mt-10 pl-0 sm:pl-6">
                <p className="text-lg font-medium leading-[1.55] tracking-[-0.01em] text-[#0B0B0B]">
                  {profileConfig.philosophy}
                </p>
                <footer className="mt-3 font-mono text-xs uppercase tracking-wider text-[#595959]">
                  — Engineering Philosophy
                </footer>
              </blockquote>
            </MaskReveal>
          </div>

          <div className="lg:col-span-7">
            <MaskReveal>
              <div className="space-y-4 text-base leading-[1.7] text-[#3D3D3D]">
                <p>{profileConfig.intro}</p>
                <p>
                  My day-to-day work sits at the intersection of backend service engineering, REST
                  API integration, and modern frontend delivery—ensuring that data contracts,
                  validation rules, and user-facing workflows hold together reliably in production.
                </p>
              </div>
            </MaskReveal>

            <StageGroup className="mt-10 grid gap-5 sm:grid-cols-2" stagger={0.07}>
              {skillGroups.map((group) => (
                <StageItem key={group.id}>
                  <div className="h-full rounded-[4px] border border-[#E4E4E0] bg-[#F5F5F3] p-5">
                    <h3 className="text-sm font-semibold tracking-[-0.01em] text-[#0B0B0B]">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#595959]">
                      {group.description}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={group.title}>
                      {group.items.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-[2px] border border-[#D4D4D4] bg-[#FFFFFF] px-2.5 py-1 font-mono text-xs text-[#0B0B0B]"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </StageItem>
              ))}
            </StageGroup>
          </div>
        </div>
      </Container>
    </section>
  );
}

