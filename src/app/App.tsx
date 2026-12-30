import { MotionConfig } from 'motion/react';
import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Footer } from '../components/layout/Footer';
import { Header } from '../components/layout/Header';
import { HomePage } from '../pages/HomePage';

const BackendLabPage = lazy(() =>
  import('../pages/BackendLabPage').then((m) => ({ default: m.BackendLabPage }))
);
const JournalPage = lazy(() =>
  import('../pages/JournalPage').then((m) => ({ default: m.JournalPage }))
);
const ArticlePage = lazy(() =>
  import('../pages/ArticlePage').then((m) => ({ default: m.ArticlePage }))
);
const ProjectCaseStudyPage = lazy(() =>
  import('../pages/ProjectCaseStudyPage').then((m) => ({ default: m.ProjectCaseStudyPage }))
);
const NotFoundPage = lazy(() =>
  import('../pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function RouteFallback() {
  return (
    <div className="flex min-h-[50svh] items-center justify-center bg-[#F5F5F3] py-20">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#595959]">
        Loading...
      </p>
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <div className="flex min-h-svh flex-col bg-[#F5F5F3] text-[#0B0B0B]">
          <Header />
          <main id="main-content" className="flex-1">
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/lab" element={<BackendLabPage />} />
                <Route path="/journal" element={<JournalPage />} />
                <Route path="/journal/:slug" element={<ArticlePage />} />
                <Route path="/projects/:slug" element={<ProjectCaseStudyPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
