import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { AboutSection } from '../components/sections/AboutSection';
import { BackendLabPreview } from '../components/sections/BackendLabPreview';
import { BeyondCodeSection } from '../components/sections/BeyondCodeSection';
import { ContactSection } from '../components/sections/ContactSection';
import { ExperienceSection } from '../components/sections/ExperienceSection';
import { HeroSection } from '../components/sections/HeroSection';
import { JournalPreview } from '../components/sections/JournalPreview';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { profileConfig } from '../data/profile';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function HomePage() {
  const location = useLocation();

  useDocumentMeta({
    title: `${profileConfig.brandName} — ${profileConfig.designation}`,
    description: `${profileConfig.fullName} is a ${profileConfig.designation} based in ${profileConfig.location}, focused on backend development, Java, Spring Boot, REST APIs, and modern web applications.`,
    path: '/',
  });

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        window.setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      }
    }
  }, [location.hash]);

  return (
    <>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <BackendLabPreview />
      <JournalPreview />
      <BeyondCodeSection />
      <ContactSection />
    </>
  );
}

