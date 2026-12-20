
import { useState } from 'react';

type Language = 'en' | 'fa';
type Section = 'all' | 'articles' | 'notes';

const translations = {
  en: {
    tagline: 'IN SILENCE, SEE MORE CLEARLY.',
    description: 'A quiet space for ideas, observations and knowledge.',
    articles: 'Articles',
    notes: 'Notes',
    archive: 'THE ARCHIVE',
    all: 'All',
    search: 'Search the archive...',
    emptyTitle: 'The archive is quiet.',
    emptyText: 'Thoughtful work takes time. New entries will appear here.',
    explore: 'Explore the archive',
    footer: 'A PLACE FOR THOUGHT. BUILT IN SILENCE.',
    language: 'FA',
    allLabel: 'All entries',
  },
  fa: {
    tagline: 'در سکوت، دقیق‌تر ببین.',
    description: 'فضایی آرام برای اندیشه‌ها، مشاهده‌ها و دانش.',
    articles: 'مقاله‌ها',
    notes: 'یادداشت‌ها',
    archive: 'آرشیو',
    all: 'همه',
    search: 'جست‌وجو در آرشیو...',
    emptyTitle: 'آرشیو هنوز ساکت است.',
    emptyText: 'مطالب ارزشمند زمان می‌برند. نوشته‌های تازه به‌زودی اینجا قرار می‌گیرند.',
    explore: 'مشاهده آرشیو',
    footer: 'جایی برای اندیشه؛ ساخته‌شده در سکوت.',
    language: 'EN',
    allLabel: 'تمام نوشته‌ها',
  },
};

function OwlMark() {
  return (
    <svg
      viewBox="0 0 64 64"
      width="38"
      height="38"
      fill="none"
      aria-label="NOCTUA owl symbol"
      role="img"
    >
      <path
        d="M10 13 L25 23 L32 16 L39 23 L54 13 L51 43 Q32 61 13 43 Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M15 27 L25 22 L32 30 L39 22 L49 27"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="24" cy="35" r="5" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="40" cy="35" r="5" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="24" cy="35" r="1.5" fill="currentColor" />
      <circle cx="40" cy="35" r="1.5" fill="currentColor" />
      <path d="M29 43 L32 47 L35 43" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [section, setSection] = useState<Section>('all');
  const [search, setSearch] = useState('');

  const t = translations[language];
  const isFa = language === 'fa';

  const goToArchive = () => {
    document.getElementById('archive')?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  const selectSection = (next: Section) => {
    setSection(next);
    goToArchive();
  };

  return (
    <div className="app" dir={isFa ? 'rtl' : 'ltr'}>
      <nav className="navbar">
        <a
          className="brand"
          href="#home"
          aria-label="NOCTUA home"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <span className="brand-icon">
            <OwlMark />
          </span>
          <span>NOCTUA</span>
        </a>

        <div className="nav-links">
          <button onClick={() => selectSection('articles')}>
            {t.articles}
          </button>
          <button onClick={() => selectSection('notes')}>
            {t.notes}
          </button>
          <button
            className="language-button"
            onClick={() =>
              setLanguage(language === 'en' ? 'fa' : 'en')
            }
            aria-label="Change language"
          >
            {t.language}
          </button>
        </div>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-symbol">
            <OwlMark />
          </div>

          <p className="subtitle">EST. IN SILENCE</p>

          <h1>NOCTUA</h1>

          <p className="hero-tagline">{t.tagline}</p>
          <p>{t.description}</p>

          <button className="primary-button" onClick={goToArchive}>
            {t.explore} <span aria-hidden="true">↗</span>
          </button>
        </section>

        <section className="archive" id="archive">
          <p className="section-label">01 / {t.archive}</p>
          <h2>{t.archive}</h2>

          <div className="filters">
            <button
              className={section === 'all' ? 'active' : ''}
              onClick={() => setSection('all')}
            >
              {t.all}
            </button>
            <button
              className={section === 'articles' ? 'active' : ''}
              onClick={() => setSection('articles')}
            >
              {t.articles}
            </button>
            <button
              className={section === 'notes' ? 'active' : ''}
              onClick={() => setSection('notes')}
            >
              {t.notes}
            </button>
          </div>

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t.search}
            aria-label={t.search}
          />

          <div className="empty-state">
            <OwlMark />
            <h3>{t.emptyTitle}</h3>
            <p>{t.emptyText}</p>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-symbol">
          <OwlMark />
        </div>
        <p>NOCTUA</p>
        <span>{t.footer}</span>
        <p>© 2026 NOCTUA</p>
      </footer>
    </div>
  );
}
