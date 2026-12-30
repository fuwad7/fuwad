import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../components/layout/Container';
import { SectionHeader } from '../components/typography/SectionHeader';
import { journalArticles, journalCategories } from '../data/journal';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function JournalPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [query, setQuery] = useState('');

  useDocumentMeta({
    title: 'Engineering Journal',
    description:
      'Technical notes, draft outlines, and backend engineering reflections by Fuad Hasan on Java, Spring Boot, REST APIs, testing, and system design.',
    path: '/journal',
  });

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return journalArticles.filter((article) => {
      const matchesCategory =
        selectedCategory === 'All' || article.category === selectedCategory;
      const matchesQuery =
        q === '' ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <div className="bg-[#F5F5F3] py-14 sm:py-20">
      <Container>
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#595959] hover:text-[#0B0B0B]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>

        <div className="mt-6">
          <SectionHeader
            eyebrow="Engineering Journal"
            title="Technical notes, outlines, and lessons in progress."
            description="Proposed article topics are clearly labeled as Drafts until completed. No placeholder essays or fabricated publication dates."
          />
        </div>

        {/* Search & Category Filters */}
        <div className="mt-10 space-y-5 rounded-[4px] border border-[#D4D4D4] bg-[#FFFFFF] p-5">
          <div>
            <label
              htmlFor="journal-search"
              className="block font-mono text-xs uppercase tracking-wider text-[#595959]"
            >
              Search topics
            </label>
            <div className="relative mt-2">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#595959]"
                aria-hidden="true"
              />
              <input
                id="journal-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by title, category, or keyword..."
                className="min-h-[44px] w-full rounded-[2px] border border-[#D4D4D4] bg-[#F5F5F3] pl-10 pr-4 text-sm text-[#0B0B0B] placeholder:text-[#737373] focus:border-[#0B0B0B] focus:bg-[#FFFFFF]"
              />
            </div>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter journal by category"
          >
            {journalCategories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[44px] rounded-[2px] border px-3.5 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'border-[#0B0B0B] bg-[#0B0B0B] text-[#FFFFFF]'
                      : 'border-[#D4D4D4] bg-[#F5F5F3] text-[#3D3D3D] hover:border-[#0B0B0B] hover:text-[#0B0B0B]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Article List */}
        {filteredArticles.length === 0 ? (
          <div className="mt-8 rounded-[4px] border border-[#D4D4D4] bg-[#FFFFFF] p-10 text-center">
            <p className="text-base font-medium text-[#0B0B0B]">No matching journal entries.</p>
            <p className="mt-1 text-sm text-[#595959]">
              Try clearing your search query or selecting another category.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {filteredArticles.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col justify-between rounded-[4px] border border-[#D4D4D4] bg-[#FFFFFF] p-6 transition-colors hover:border-[#0B0B0B]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-[#595959]">
                    <span>{article.category}</span>
                    <span className="rounded-[2px] border border-[#D4D4D4] bg-[#F5F5F3] px-2 py-0.5 text-[#0B0B0B]">
                      {article.status === 'draft' ? 'Draft' : article.publishedAt}
                    </span>
                  </div>

                  <h2 className="mt-4 text-xl font-semibold leading-snug tracking-[-0.02em] text-[#0B0B0B]">
                    <Link to={`/journal/${article.slug}`} className="hover:underline">
                      {article.title}
                    </Link>
                  </h2>

                  <p className="mt-3 text-sm leading-[1.65] text-[#3D3D3D]">{article.excerpt}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#E4E4E0] pt-4">
                  <span className="font-mono text-xs text-[#595959]">{article.readingTime}</span>
                  <Link
                    to={`/journal/${article.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#0B0B0B] hover:underline"
                  >
                    <span>{article.status === 'draft' ? 'View draft outline' : 'Read article'}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}

