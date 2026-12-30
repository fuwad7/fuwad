import { ArrowUpRight, Mail } from 'lucide-react';
import { profileConfig } from '../../data/profile';
import { ExternalButtonLink } from '../buttons/Button';
import { CopyButton } from '../buttons/CopyButton';
import { Container } from '../layout/Container';
import { MaskReveal } from '../motion/MotionPrimitives';
import { SectionHeader } from '../typography/SectionHeader';

export function ContactSection() {
  return (
    <section id="contact" className="bg-[#F5F5F3] py-20 sm:py-28">
      <Container>
        <div className="rounded-[4px] border border-[#0B0B0B] bg-[#FFFFFF] p-7 sm:p-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="07 / Contact"
                title="Let's build something meaningful."
                description="Open to backend engineering discussions, REST API architecture conversations, and meaningful software collaboration."
              />

              <MaskReveal delay={0.12}>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${profileConfig.contact.email}`}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[2px] border border-[#0B0B0B] bg-[#0B0B0B] px-5 py-2.5 text-sm font-medium whitespace-nowrap text-[#FFFFFF] transition-colors duration-[180ms] hover:bg-[#292929]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Send an Email</span>
                  </a>

                  <CopyButton
                    text={profileConfig.contact.email}
                    label="Copy Email Address"
                    copiedLabel="Email Copied"
                  />
                </div>
              </MaskReveal>
            </div>

            <div className="space-y-4 border-t border-[#E4E4E0] pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#595959]">
                  Direct Email
                </p>
                <a
                  href={`mailto:${profileConfig.contact.email}`}
                  className="mt-1 inline-block font-mono text-base font-medium text-[#0B0B0B] hover:underline"
                >
                  {profileConfig.contact.email}
                </a>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#595959]">
                  Location
                </p>
                <p className="mt-1 text-sm text-[#3D3D3D]">{profileConfig.location}</p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <ExternalButtonLink href={profileConfig.contact.githubUrl} variant="secondary">
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </ExternalButtonLink>

                <ExternalButtonLink href={profileConfig.contact.linkedinUrl} variant="secondary">
                  <span>{profileConfig.contact.linkedinLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </ExternalButtonLink>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

