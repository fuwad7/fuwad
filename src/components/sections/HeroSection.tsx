import { ArrowRight, ArrowUpRight, BookOpen } from 'lucide-react';
import { profileConfig } from '../../data/profile';
import { ButtonLink } from '../buttons/Button';
import { Container } from '../layout/Container';
import { FadeOverlapGroup, MaskReveal, StageGroup, StageItem } from '../motion/MotionPrimitives';

export function HeroSection() {
  const scrollToWork = () => {
    const el = document.getElementById('work');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="editorial-gradient-light flex min-h-[calc(100svh-4rem)] items-center border-b border-[#E4E4E0] py-14 sm:py-20"
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Column (Principle 06: Stage the Focus) */}
          <StageGroup className="lg:col-span-7" stagger={0.07}>
            <StageItem>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#595959]">
                {profileConfig.designation} · {profileConfig.location}
              </p>
            </StageItem>

            <StageItem>
              <h1 className="mt-4 text-[clamp(2.35rem,1.7rem+3vw,4.35rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[#0B0B0B]">
                {profileConfig.heroHeading}
              </h1>
            </StageItem>

            <StageItem>
              <p className="mt-5 font-mono text-xs leading-relaxed tracking-tight text-[#3D3D3D] sm:text-sm">
                {profileConfig.focusLine}
              </p>
            </StageItem>

            <StageItem>
              <p className="mt-5 max-w-[60ch] text-base leading-[1.7] text-[#3D3D3D] sm:text-lg">
                {profileConfig.intro}
              </p>
            </StageItem>

            {/* Principle 15: Buttons on One Line, Principle 24: Urgency in Words */}
            <StageItem>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={scrollToWork}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[2px] border border-[#0B0B0B] bg-[#0B0B0B] px-5 py-2.5 text-sm font-medium whitespace-nowrap text-[#FFFFFF] transition-colors duration-[180ms] hover:bg-[#292929] cursor-pointer"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <ButtonLink to="/journal" variant="secondary">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Read Engineering Journal</span>
                </ButtonLink>
              </div>
            </StageItem>

            <StageItem>
              <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[#E4E4E0] pt-6 text-sm">
                <a
                  href={profileConfig.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#3D3D3D] hover:text-[#0B0B0B]"
                >
                  <span>GitHub / {profileConfig.contact.githubUsername}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={profileConfig.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#3D3D3D] hover:text-[#0B0B0B]"
                >
                  <span>{profileConfig.contact.linkedinLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${profileConfig.contact.email}`}
                  className="inline-flex min-h-[44px] items-center font-mono text-xs uppercase tracking-wider text-[#3D3D3D] hover:text-[#0B0B0B]"
                >
                  {profileConfig.contact.email}
                </a>
              </div>
            </StageItem>
          </StageGroup>

          {/* Right Editorial Portrait Column (Principle 18: Fade Overlaps as a Group) */}
          <div className="lg:col-span-5">
            <FadeOverlapGroup delay={0.18}>
              <MaskReveal delay={0.12}>
                <figure className="relative overflow-hidden rounded-[4px] border border-[#D4D4D4] bg-[#FFFFFF] p-3 shadow-[0_12px_32px_rgba(11,11,11,0.06)]">
                  {profileConfig.portrait.src ? (
                    <img
                      src={profileConfig.portrait.src}
                      alt={profileConfig.portrait.alt}
                      className="aspect-[4/5] w-full object-cover grayscale contrast-[1.06]"
                      loading="eager"
                    />
                  ) : (
                    <div
                      aria-label="Configurable portrait placeholder for Fuad Hasan"
                      className="relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden bg-[#171717] p-6 text-[#F5F5F3]"
                    >
                      {/* Subtle architectural grid lines */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-15"
                        style={{
                          backgroundImage:
                            'linear-gradient(to right, #737373 1px, transparent 1px), linear-gradient(to bottom, #737373 1px, transparent 1px)',
                          backgroundSize: '32px 32px',
                        }}
                      />
                      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#A3A3A3]">
                        <span>{profileConfig.brandName}</span>
                        <span>DHAKA · BD</span>
                      </div>

                      <div className="relative z-10 my-auto flex flex-col items-start">
                        <span className="font-mono text-6xl font-semibold tracking-tighter text-[#FFFFFF] sm:text-7xl">
                          FH
                        </span>
                        <span className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-[#D4D4D4]">
                          {profileConfig.brandStatement}
                        </span>
                      </div>

                      <div className="relative z-10 border-t border-[#2E2E2E] pt-3 font-mono text-[11px] text-[#A3A3A3]">
                        Portrait configurable via <code className="text-[#F5F5F3]">profile.ts</code>
                      </div>
                    </div>
                  )}
                  <figcaption className="mt-3 flex items-center justify-between px-1 font-mono text-[11px] uppercase tracking-wider text-[#595959]">
                    <span>{profileConfig.fullName}</span>
                    <span>{profileConfig.brandStatement}</span>
                  </figcaption>
                </figure>
              </MaskReveal>
            </FadeOverlapGroup>
          </div>
        </div>
      </Container>
    </section>
  );
}

