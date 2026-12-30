import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { profileConfig } from '../../data/profile';
import { useActiveSection } from '../../hooks/useActiveSection';
import { CrossfadeIcon, ExpandablePanel } from '../motion/MotionPrimitives';
import { Container } from './Container';

interface NavItem {
  label: string;
  href: string;
  sectionId?: string;
  isRoute?: boolean;
}

const navItems: NavItem[] = [
  { label: 'Home', href: '/#home', sectionId: 'home' },
  { label: 'About', href: '/#about', sectionId: 'about' },
  { label: 'Experience', href: '/#experience', sectionId: 'experience' },
  { label: 'Work', href: '/#work', sectionId: 'work' },
  { label: 'Backend Lab', href: '/lab', isRoute: true },
  { label: 'Journal', href: '/journal', isRoute: true },
  { label: 'Contact', href: '/#contact', sectionId: 'contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const activeSection = useActiveSection(
    ['home', 'about', 'experience', 'work', 'lab-preview', 'journal-preview', 'beyond-code', 'contact'],
    isHome
  );

  // Close on Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (item: NavItem) => {
    setMobileOpen(false);
    if (item.isRoute) {
      navigate(item.href);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (item.sectionId) {
      if (!isHome) {
        navigate(`/#${item.sectionId}`);
        return;
      }
      const target = document.getElementById(item.sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const isItemActive = (item: NavItem) => {
    if (item.isRoute) {
      return location.pathname === item.href || location.pathname.startsWith(`${item.href}/`);
    }
    if (!isHome) return false;
    return activeSection === item.sectionId;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#E4E4E0] bg-[#F5F5F3]/95 backdrop-blur-sm">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-[#0B0B0B] focus:px-4 focus:py-2 focus:text-sm focus:text-[#FFFFFF]"
      >
        Skip to main content
      </a>

      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            to="/"
            onClick={() => {
              setMobileOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex min-h-[44px] items-center font-mono text-sm font-semibold tracking-[0.06em] text-[#0B0B0B]"
          >
            {profileConfig.brandName}
          </Link>

          {/* Desktop Navigation (Principle 09: Compact, 7 items) */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const active = isItemActive(item);
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`relative inline-flex min-h-[44px] items-center px-3.5 text-sm font-medium transition-colors duration-[150ms] cursor-pointer ${
                    active
                      ? 'text-[#0B0B0B]'
                      : 'text-[#595959] hover:text-[#0B0B0B]'
                  }`}
                  aria-current={active ? 'page' : undefined}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3.5 bottom-2 h-[1.5px] bg-[#0B0B0B]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Mobile Menu Toggle (Principle 03: Crossfade Icons with Blur, Principle 08: 44x44px) */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[2px] border border-[#D4D4D4] bg-[#FFFFFF] text-[#0B0B0B] lg:hidden cursor-pointer"
          >
            <CrossfadeIcon
              activeKey={mobileOpen ? 'close' : 'menu'}
              keyA="menu"
              keyB="close"
              iconA={<Menu className="h-5 w-5" aria-hidden="true" />}
              iconB={<X className="h-5 w-5" aria-hidden="true" />}
            />
          </button>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      <ExpandablePanel isOpen={mobileOpen} className="border-t border-[#E4E4E0] bg-[#FFFFFF] lg:hidden">
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="py-3">
          <Container>
            <ul className="flex flex-col divide-y divide-[#EFEFED]">
              {navItems.map((item) => {
                const active = isItemActive(item);
                return (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(item)}
                      className={`flex min-h-[48px] w-full items-center justify-between px-1 text-left text-base font-medium cursor-pointer ${
                        active ? 'text-[#0B0B0B]' : 'text-[#595959]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <span className="font-mono text-xs uppercase tracking-wider text-[#0B0B0B]">
                          Active
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </Container>
        </nav>
      </ExpandablePanel>
    </header>
  );
}
