import { ArrowLeft } from 'lucide-react';
import { ButtonLink } from '../components/buttons/Button';
import { Container } from '../components/layout/Container';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function NotFoundPage() {
  useDocumentMeta({
    title: '404 — Page Not Found',
    description: 'The requested page could not be found on FUAD HASAN®.',
    path: '/404',
  });

  return (
    <section className="flex min-h-[calc(100svh-12rem)] items-center bg-[#F5F5F3] py-20">
      <Container narrow>
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#595959]">
          HTTP 404 · Not Found
        </p>
        <h1 className="mt-3 text-[clamp(2rem,1.5rem+2.5vw,3.5rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[#0B0B0B]">
          This route does not exist.
        </h1>
        <p className="mt-4 max-w-lg text-base leading-[1.65] text-[#3D3D3D]">
          The page you are looking for may have moved or does not exist. Return to the homepage,
          explore the Backend Lab, or browse the Engineering Journal.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to="/" variant="primary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return Home</span>
          </ButtonLink>
          <ButtonLink to="/lab" variant="secondary">
            <span>Backend Lab</span>
          </ButtonLink>
          <ButtonLink to="/journal" variant="secondary">
            <span>Engineering Journal</span>
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

