import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profileConfig } from '../../data/profile';
import { Container } from './Container';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const year = CURRENT_YEAR;

  return (
    <footer className="border-t border-[#D4D4D4] bg-[#F5F5F3] py-12">
      <Container>
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <Link
              to="/"
              className="font-mono text-sm font-semibold tracking-[0.06em] text-[#0B0B0B]"
            >
              {profileConfig.brandName}
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#595959]">
              {profileConfig.brandStatement} — Personal Engineering HQ of {profileConfig.fullName},{' '}
              {profileConfig.designation} based in {profileConfig.location}.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 md:col-span-6 md:justify-end">
            <Link
              to="/lab"
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#3D3D3D] hover:text-[#0B0B0B]"
            >
              Backend Lab
            </Link>
            <Link
              to="/journal"
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#3D3D3D] hover:text-[#0B0B0B]"
            >
              Engineering Journal
            </Link>
            <a
              href={profileConfig.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1 text-sm font-medium text-[#3D3D3D] hover:text-[#0B0B0B]"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${profileConfig.contact.email}`}
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#3D3D3D] hover:text-[#0B0B0B]"
            >
              Email
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-[#E4E4E0] pt-6 text-xs text-[#595959] sm:flex-row sm:items-center">
          <p className="font-mono">
            © {year} {profileConfig.fullName}. All rights reserved.
          </p>
          <p className="font-mono">{profileConfig.contact.websiteUrl.replace(/^https?:\/\//, '')}</p>
        </div>
      </Container>
    </footer>
  );
}
