
import { useEffect, useState } from 'react';
import { supabase } from './supabase';

type Language = 'en' | 'fa';
type Section = 'all' | 'articles' | 'notes';

type Article = {
  id: string | number;
  title?: string;
  title_fa?: string;
  excerpt?: string;
  excerpt_fa?: string;
  category?: unknown;
  category_name?: string;
  type?: string;
  [key: string]: unknown;
};

const translations = {
  en: {
    tagline: 'IN SILENCE, SEE MORE CLEARLY.',
    description: 'An independent space for thought, knowledge and observation.',
    archive: 'THE ARCHIVE',
    articles: 'Articles',
    notes: 'Notes',
    all: 'All entries',
    search: 'Search the archive...',
    emptyTitle: 'A new chapter begins in silence.',
    emptyText: 'The archive is being prepared. Thoughtful work takes time.',
    explore: 'Explore the archive',
    featured: 'A SPACE FOR THE CURIOUS MIND',
    index: 'INDEX',
    language: 'FA',
    footer: 'THOUGHT. OBSERVATION. KNOWLEDGE.',
    edition: 'INDEPENDENT DIGITAL JOURNAL',
    loading: 'Loading the archive...',
    error: 'The archive could not be loaded. Please try again.',
  },
  fa: {
    tagline: 'در سکوت، دقیق‌تر ببین.',
    description: 'فضایی مستقل برای اندیشه، دانش و مشاهده.',
    archive: 'آرشیو نوشته‌ها',
    articles: 'مقاله‌ها',
    notes: 'یادداشت‌ها',
    all: 'تمام نوشته‌ها',
    search: 'جست‌وجو در آرشیو...',
    emptyTitle: 'فصل تازه‌ای در سکوت آغاز می‌شود.',
    emptyText: 'آرشیو در حال آماده‌سازی است. اندیشه ارزشمند به زمان نیاز دارد.',
    explore: 'مشاهده آرشیو',
    featured: 'برای ذهن‌های جست‌وجوگر',
    index: 'فهرست',
    language: 'EN',
    footer: 'اندیشه. مشاهده. دانش.',
    edition: 'نشریه دیجیتال مستقل',
    loading: 'در حال بارگذاری آرشیو...',
    error: 'بارگذاری آرشیو ممکن نشد. دوباره تلاش کن.',
  },
};

function OwlMark({ size = 42 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      aria-label="NOCTUA emblem"
      role="img"
    >
      <path
        d="M9 13 L25 23 L32 15 L39 23 L55 13 L51 43 Q32 62 13 43 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M14 28 L25 23 L32 31 L39 23 L50 28"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path d="M19 35 Q24 27 29 35 Q24 43 19 35Z" stroke="currentColor" />
      <path d="M35 35 Q40 27 45 35 Q40 43 35 35Z" stroke="currentColor" />
      <circle cx="24" cy="35" r="1.5" fill="currentColor" />
      <circle cx="40" cy="35" r="1.5" fill="currentColor" />
      <path d="M29 43 L32 47 L35 43" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function getText(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [section, setSection] = useState<Section>('all');
  const [search, setSearch] = useState('');
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const t = translations[language];
  const isFa = language === 'fa';

  useEffect(() => {
    let active = true;

    async function loadArticles() {
      setLoading(true);
      setHasError(false);
      setErrorMessage('');

      const { data, error } = await supabase
        .from('articles')
        .select('*');

      if (!active) return;

      if (error) {
        console.error('NOCTUA archive error:', error);
        setHasError(true);
        setErrorMessage(error.message);
        setArticles([]);
      } else {
        setArticles((data ?? []) as Article[]);
      }

      setLoading(false);
    }

    loadArticles();

    return () => {
      active = false;
    };
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  const visibleArticles = articles.filter((article) => {
    const title = isFa
      ? getText(article.title_fa) || getText(article.title)
      : getText(article.title) || getText(article.title_fa);

    const excerpt = isFa
      ? getText(article.excerpt_fa) || getText(article.excerpt)
      : getText(article.excerpt) || getText(article.excerpt_fa);

    const category =
      getText(article.category_name) ||
      getText(article.type) ||
      (typeof article.category === 'string' ? article.category : '');

    const matchesSearch = `${title} ${excerpt}`
      .toLowerCase()
      .includes(search.toLowerCase());

    const normalizedCategory = category.toLowerCase();

    const isNote =
      normalizedCategory.includes('note') ||
      normalizedCategory.includes('یادداشت');

    const matchesSection =
      section === 'all' ||
      (section === 'notes' && isNote) ||
      (section === 'articles' && !isNote);

    return matchesSearch && matchesSection;
  });

  return (
    <div className="app noctua-app" dir={isFa ? 'rtl' : 'ltr'}>
      <header className="site-header">
        <a
          className="brand"
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            scrollTo('home');
          }}
        >
          <span className="brand-icon">
            <OwlMark size={30} />
          </span>
          <span className="brand-name">NOCTUA</span>
        </a>

        <nav className="site-nav">
          <button onClick={() => scrollTo('archive')}>
            {t.archive}
          </button>
          <button onClick={() => {
            setSection('articles');
            scrollTo('archive');
          }}>
            {t.articles}
          </button>
          <button onClick={() => {
            setSection('notes');
            scrollTo('archive');
          }}>
            {t.notes}
          </button>
          <button
            className="language-button"
            onClick={() => setLanguage(isFa ? 'en' : 'fa')}
          >
            {t.language}
          </button>
        </nav>
      </header>

      <main>
        <section className="editorial-hero" id="home">
          <div className="hero-topline">
            <span>NO. 001</span>
            <span>{t.edition}</span>
          </div>

          <div className="hero-center">
            <div className="hero-emblem">
              <OwlMark size={74} />
            </div>

            <p className="hero-eyebrow">{t.featured}</p>
            <h1>NOCTUA</h1>

            <div className="hero-divider">
              <span />
              <span className="divider-star">✳</span>
              <span />
            </div>

            <p className="hero-tagline">{t.tagline}</p>
            <p className="hero-description">{t.description}</p>

            <button
              className="hero-cta"
              onClick={() => scrollTo('archive')}
            >
              <span>{t.explore}</span>
              <span className="cta-arrow">↗</span>
            </button>
          </div>

          <div className="hero-bottomline">
            <span>EST. MMXXVI</span>
            <span>INDEPENDENT / DIGITAL / JOURNAL</span>
          </div>
        </section>

        <section className="archive-section" id="archive">
          <div className="archive-heading">
            <div>
              <p className="archive-kicker">01 — {t.index}</p>
              <h2>{t.archive}</h2>
            </div>
            <span className="archive-number">N° 001</span>
          </div>

          <div className="archive-toolbar">
            <div className="archive-filters">
              {(['all', 'articles', 'notes'] as Section[]).map((item) => (
                <button
                  key={item}
                  className={section === item ? 'selected' : ''}
                  onClick={() => setSection(item)}
                >
                  {item === 'all' ? t.all : t[item]}
                </button>
              ))}
            </div>

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t.search}
              aria-label={t.search}
            />
          </div>

          {loading ? (
            <div className="archive-empty">
              <div className="empty-emblem">
                <OwlMark size={48} />
              </div>
              <p>{t.loading}</p>
            </div>
          ) : hasError ? (
            <div className="archive-empty">
              <div className="empty-emblem">
                <OwlMark size={48} />
              </div>
              <p>{t.error}</p>
              <p>{errorMessage || 'Unknown error'}</p>
            </div>
          ) : visibleArticles.length === 0 ? (
            <div className="archive-empty">
              <div className="empty-emblem">
                <OwlMark size={48} />
              </div>
              <span className="empty-number">— 001 —</span>
              <h3>{t.emptyTitle}</h3>
              <p>{t.emptyText}</p>
            </div>
          ) : (
            <div className="archive-entries">
              {visibleArticles.map((article) => {
                const title = isFa
                  ? getText(article.title_fa) || getText(article.title)
                  : getText(article.title) || getText(article.title_fa);

                const excerpt = isFa
                  ? getText(article.excerpt_fa) || getText(article.excerpt)
                  : getText(article.excerpt) || getText(article.excerpt_fa);

                return (
                  <article className="archive-entry" key={String(article.id)}>
                    <span className="empty-number">— NOCTUA —</span>
                    <h3>{title || 'NOCTUA'}</h3>
                    {excerpt && <p>{excerpt}</p>}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>

      <footer className="site-footer">
        <OwlMark size={30} />
        <p className="footer-brand">NOCTUA</p>
        <span>{t.footer}</span>
        <div className="footer-bottom">
          <span>© 2026 NOCTUA</span>
          <span>{t.edition}</span>
        </div>
      </footer>
    </div>
  );
}
