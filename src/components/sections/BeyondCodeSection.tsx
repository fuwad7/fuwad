import { beyondCodeInterests } from '../../data/beyondCode';
import { Container } from '../layout/Container';
import { StageGroup, StageItem } from '../motion/MotionPrimitives';
import { SectionHeader } from '../typography/SectionHeader';

export function BeyondCodeSection() {
  const [cricket, ...otherInterests] = beyondCodeInterests;

  return (
    <section id="beyond-code" className="border-b border-[#E4E4E0] bg-[#FFFFFF] py-20 sm:py-28">
      <Container>
        <SectionHeader
          eyebrow="06 / Beyond Code"
          title="Life outside the IDE."
          description="Competitive sport, strategy, and visual storytelling shape how I approach focus, teamwork, and composure."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {/* Editorial Lead Card: Cricket & Verified Tournament Achievements */}
          <div className="lg:col-span-6">
            <article className="flex h-full flex-col justify-between rounded-[4px] border border-[#0B0B0B] bg-[#F5F5F3] p-7 sm:p-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#595959]">
                  {cricket.category}
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#0B0B0B] sm:text-3xl">
                  {cricket.title}
                </h3>
                <p className="mt-4 text-base leading-[1.7] text-[#3D3D3D]">
                  {cricket.description}
                </p>
              </div>

              {cricket.achievements && (
                <div className="mt-8 border-t border-[#D4D4D4] pt-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#595959]">
                    Verified Tournament Honors
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {cricket.achievements.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm font-medium text-[#0B0B0B]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-2 w-2 shrink-0 bg-[#0B0B0B]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          </div>

          {/* Supporting Editorial Grid */}
          <StageGroup className="grid gap-5 sm:grid-cols-2 lg:col-span-6" stagger={0.07}>
            {otherInterests.map((interest) => (
              <StageItem key={interest.id}>
                <article className="flex h-full flex-col justify-between rounded-[4px] border border-[#D4D4D4] bg-[#FFFFFF] p-6">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#595959]">
                      {interest.category}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold tracking-[-0.015em] text-[#0B0B0B]">
                      {interest.title}
                    </h3>
                    <p className="mt-3 text-sm leading-[1.65] text-[#3D3D3D]">
                      {interest.description}
                    </p>
                  </div>
                </article>
              </StageItem>
            ))}
          </StageGroup>
        </div>
      </Container>
    </section>
  );
}

