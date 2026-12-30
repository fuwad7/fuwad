import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { CodeBlock } from '../components/code/CodeBlock';
import { Container } from '../components/layout/Container';
import { journalArticles } from '../data/journal';
import { profileConfig } from '../data/profile';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { NotFoundPage } from './NotFoundPage';

export function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const index = journalArticles.findIndex((a) => a.slug === slug);
  const article = index >= 0 ? journalArticles[index] : null;

  useDocumentMeta({
    title: article ? article.title : 'Article Not Found',
    description: article
      ? article.excerpt
      : 'The requested engineering journal entry could not be found.',
    path: slug ? `/journal/${slug}` : '/journal',
    type: 'article',
  });

  if (!article) {
    return <NotFoundPage />;
  }

  const prevArticle = index > 0 ? journalArticles[index - 1] : null;
  const nextArticle =
    index < journalArticles.length - 1 ? journalArticles[index + 1] : null;
  const related = journalArticles
    .filter((a) => a.slug !== article.slug && a.category === article.category)
    .slice(0, 2);

  return (
    <article className="bg-[#F5F5F3] py-14 sm:py-20">
      {/* Structured data only for published articles with real dates */}
      {article.status === 'published' && article.publishedAt && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Article',
              headline: article.title,
              description: article.excerpt,
              datePublished: article.publishedAt,
              author: {
                '@type': 'Person',
                name: profileConfig.fullName,
                url: profileConfig.contact.websiteUrl,
              },
            }),
          }}
        />
      )}

      <Container narrow>
        <Link
          to="/journal"
          className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#595959] hover:text-[#0B0B0B]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>All Journal Entries</span>
        </Link>

        <header className="mt-6 border-b border-[#D4D4D4] pb-8">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider text-[#595959]">
            <span>{article.category}</span>
            <span>·</span>
            <span>{article.readingTime}</span>
            <span>·</span>
            <span className="rounded-[2px] border border-[#0B0B0B] bg-[#FFFFFF] px-2 py-0.5 text-[#0B0B0B]">
              {article.status === 'draft' ? 'Working Draft' : article.publishedAt}
            </span>
          </div>

          <h1 className="mt-4 text-[clamp(1.85rem,1.4rem+2vw,3rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[#0B0B0B]">
            {article.title}
          </h1>

          <p className="mt-4 text-lg leading-[1.6] text-[#3D3D3D]">{article.excerpt}</p>

          {article.status === 'draft' && (
            <div className="mt-6 rounded-[4px] border border-[#0B0B0B] bg-[#FFFFFF] p-4 text-sm text-[#3D3D3D]">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0B0B0B]">
                Draft Notice:{' '}
              </span>
              This entry is a structured topic outline in progress. Full prose and verified
              benchmarks will be published once finalized.
            </div>
          )}
        </header>

        {/* Table of Contents */}
        {article.toc.length > 0 && (
          <nav
            aria-label="Table of contents"
            className="mt-8 rounded-[4px] border border-[#D4D4D4] bg-[#FFFFFF] p-5"
          >
            <p className="font-mono text-xs uppercase tracking-wider text-[#595959]">
              Contents
            </p>
            <ul className="mt-3 space-y-2">
              {article.toc.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-flex min-h-[36px] items-center text-sm font-medium text-[#0B0B0B] hover:underline"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {/* Prose Content */}
        <div className="mt-10 space-y-10">
          {article.sections.map((sec) => (
            <section key={sec.id} id={sec.id} className="scroll-mt-24">
              <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#0B0B0B] sm:text-2xl">
                {sec.heading}
              </h2>
              <div className="mt-3 space-y-4 text-base leading-[1.75] text-[#3D3D3D]">
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              {sec.code && (
                <div className="mt-5">
                  <CodeBlock
                    code={sec.code.content}
                    language={sec.code.language}
                    title={sec.code.title}
                  />
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Related Articles */}
        {related.length > 0 && (
          <div className="mt-14 border-t border-[#D4D4D4] pt-8">
            <p className="font-mono text-xs uppercase tracking-wider text-[#595959]">
              Related in {article.category}
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/journal/${rel.slug}`}
                  className="rounded-[4px] border border-[#D4D4D4] bg-[#FFFFFF] p-4 transition-colors hover:border-[#0B0B0B]"
                >
                  <p className="text-sm font-semibold text-[#0B0B0B]">{rel.title}</p>
                  <p className="mt-1 font-mono text-xs text-[#595959]">{rel.readingTime}</p>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Previous / Next Navigation */}
        <nav
          aria-label="Article navigation"
          className="mt-12 grid gap-4 border-t border-[#D4D4D4] pt-8 sm:grid-cols-2"
        >
          {prevArticle ? (
            <Link
              to={`/journal/${prevArticle.slug}`}
              className="flex min-h-[64px] flex-col justify-center rounded-[4px] border border-[#D4D4D4] bg-[#FFFFFF] p-4 transition-colors hover:border-[#0B0B0B]"
            >
              <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#595959]">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Previous
              </span>
              <span className="mt-1 text-sm font-semibold text-[#0B0B0B]">
                {prevArticle.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextArticle && (
            <Link
              to={`/journal/${nextArticle.slug}`}
              className="flex min-h-[64px] flex-col items-end justify-center rounded-[4px] border border-[#D4D4D4] bg-[#FFFFFF] p-4 text-right transition-colors hover:border-[#0B0B0B]"
            >
              <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#595959]">
                Next
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="mt-1 text-sm font-semibold text-[#0B0B0B]">
                {nextArticle.title}
              </span>
            </Link>
          )}
        </nav>
      </Container>
    </article>
  );
}

