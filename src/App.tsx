
import { useEffect, useState, type FormEvent } from 'react';
import { supabase } from './supabase';

type Language = 'en' | 'fa';
type Section = 'all' | 'articles' | 'notes';

type Article = {
  id: string | number;
  title?: string;
  title_fa?: string;
  slug?: string;
  excerpt?: string;
  excerpt_fa?: string;
  body?: string;
  body_fa?: string;
  category?: string;
  category_name?: string;
  type?: string;
  published?: boolean;
};

type Draft = {
  title: string;
  title_fa: string;
  excerpt: string;
  excerpt_fa: string;
  body: string;
  body_fa: string;
  published: boolean;
};

const OWNER_ID = '973f458e-c90a-41df-bf72-74635e6ded03';
const CATEGORY_ID = '13f12bc6-babe-4564-bbcd-86e5dc99455e';

const emptyDraft: Draft = {
  title: '',
  title_fa: '',
  excerpt: '',
  excerpt_fa: '',
  body: '',
  body_fa: '',
  published: false,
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
    admin: 'ADMIN',
    login: 'OWNER ACCESS',
    email: 'Email address',
    password: 'Password',
    signIn: 'Sign in',
    signOut: 'Sign out',
    dashboard: 'DASHBOARD',
    newArticle: 'New article',
    edit: 'Edit',
    delete: 'Delete',
    save: 'Save article',
    cancel: 'Cancel',
    title: 'Title (English)',
    titleFa: 'Title (Persian)',
    excerpt: 'Excerpt (English)',
    excerptFa: 'Excerpt (Persian)',
    body: 'Article body (English)',
    bodyFa: 'Article body (Persian)',
    published: 'Publish immediately',
    draft: 'Draft',
    publishedLabel: 'Published',
    noArticles: 'No articles yet.',
    loginError: 'Login failed. Check your email and password.',
    ownerError: 'This account does not have owner access.',
    saveError: 'Could not save the article.',
    deleteConfirm: 'Delete this article permanently?',
    back: 'Back to website',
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
    admin: 'مدیریت',
    login: 'ورود مالک',
    email: 'آدرس ایمیل',
    password: 'رمز عبور',
    signIn: 'ورود',
    signOut: 'خروج',
    dashboard: 'داشبورد مدیریت',
    newArticle: 'مقاله جدید',
    edit: 'ویرایش',
    delete: 'حذف',
    save: 'ذخیره مقاله',
    cancel: 'انصراف',
    title: 'عنوان انگلیسی',
    titleFa: 'عنوان فارسی',
    excerpt: 'خلاصه انگلیسی',
    excerptFa: 'خلاصه فارسی',
    body: 'متن مقاله انگلیسی',
    bodyFa: 'متن مقاله فارسی',
    published: 'انتشار فوری',
    draft: 'پیش‌نویس',
    publishedLabel: 'منتشرشده',
    noArticles: 'هنوز مقاله‌ای وجود ندارد.',
    loginError: 'ورود ناموفق بود. ایمیل و رمز عبور را بررسی کن.',
    ownerError: 'این حساب دسترسی مالک را ندارد.',
    saveError: 'ذخیره مقاله انجام نشد.',
    deleteConfirm: 'این مقاله برای همیشه حذف شود؟',
    back: 'بازگشت به سایت',
  },
};

function OwlMark({ size = 42 }: { size?: number }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size}
      fill="none" aria-label="NOCTUA emblem" role="img">
      <path d="M9 13 L25 23 L32 15 L39 23 L55 13 L51 43 Q32 62 13 43 Z"
        stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M14 28 L25 23 L32 31 L39 23 L50 28"
        stroke="currentColor" strokeWidth="1.3" />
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

function makeSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [section, setSection] = useState<Section>('all');
  const [search, setSearch] = useState('');
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const [sessionUser, setSessionUser] = useState<any>(null);
  const [adminOpen, setAdminOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [saving, setSaving] = useState(false);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [editingId, setEditingId] = useState<string | number | null>(null);

  const t = translations[language];
  const isFa = language === 'fa';
  const isOwner = sessionUser?.id === OWNER_ID;

  async function loadArticles() {
    setLoading(true);
    setHasError(false);
    setErrorMessage('');

    const { data, error } = await supabase
      .from('articles')
      .select('*');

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

  useEffect(() => {
    loadArticles();

    supabase.auth.getSession().then(({ data }) => {
      setSessionUser(data.session?.user ?? null);
    });

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setSessionUser(session?.user ?? null);
    });

    return () => {
      data.subscription.unsubscribe();
    };
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  async function handleLogin(event: FormEvent) {
    event.preventDefault();
    setLoginError('');

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setLoginError(t.loginError);
      return;
    }

    if (data.user?.id !== OWNER_ID) {
      await supabase.auth.signOut();
      setLoginError(t.ownerError);
      return;
    }

    setSessionUser(data.user);
    await loadArticles();
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setSessionUser(null);
    setAdminOpen(false);
    setDraft(emptyDraft);
    setEditingId(null);
  }

  function startNewArticle() {
    setDraft(emptyDraft);
    setEditingId(null);
  }

  function startEdit(article: Article) {
    setDraft({
      title: getText(article.title),
      title_fa: getText(article.title_fa),
      excerpt: getText(article.excerpt),
      excerpt_fa: getText(article.excerpt_fa),
      body: getText(article.body),
      body_fa: getText(article.body_fa),
      published: article.published === true,
    });
    setEditingId(article.id);
  }

  async function saveArticle(event: FormEvent) {
    event.preventDefault();

    if (!isOwner || !sessionUser) return;

    setSaving(true);

    const payload = {
      title: draft.title.trim(),
      title_fa: draft.title_fa.trim(),
      slug: makeSlug(draft.title || draft.title_fa) + '-' + Date.now(),
      excerpt: draft.excerpt.trim(),
      excerpt_fa: draft.excerpt_fa.trim(),
      body: draft.body.trim(),
      body_fa: draft.body_fa.trim(),
      published: draft.published,
      category: CATEGORY_ID,
      author_id: sessionUser.id,
    };

    const result = editingId
      ? await supabase
          .from('articles')
          .update({
            ...payload,
            slug: makeSlug(draft.title || draft.title_fa) + '-' + editingId,
          })
          .eq('id', editingId)
      : await supabase
          .from('articles')
          .insert(payload);

    setSaving(false);

    if (result.error) {
      console.error('NOCTUA save error:', result.error);
      alert(t.saveError + '\n' + result.error.message);
      return;
    }

    setDraft(emptyDraft);
    setEditingId(null);
    await loadArticles();
  }

  async function deleteArticle(id: string | number) {
    if (!isOwner || !window.confirm(t.deleteConfirm)) return;

    const { error } = await supabase
      .from('articles')
      .delete()
      .eq('id', id);

    if (error) {
      alert(error.message);
      return;
    }

    await loadArticles();
  }

  const visibleArticles = articles.filter((article) => {
    if (article.published !== true) return false;

    const title = isFa
      ? getText(article.title_fa) || getText(article.title)
      : getText(article.title) || getText(article.title_fa);

    const excerpt = isFa
      ? getText(article.excerpt_fa) || getText(article.excerpt)
      : getText(article.excerpt) || getText(article.excerpt_fa);

    const category =
      getText(article.category_name) ||
      getText(article.type) ||
      '';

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
        <a className="brand" href="#home"
          onClick={(event) => {
            event.preventDefault();
            setAdminOpen(false);
            scrollTo('home');
          }}>
          <span className="brand-icon"><OwlMark size={30} /></span>
          <span className="brand-name">NOCTUA</span>
        </a>

        <nav className="site-nav">
          {!adminOpen && (
            <>
              <button onClick={() => scrollTo('archive')}>{t.archive}</button>
              <button onClick={() => {
                setSection('articles');
                scrollTo('archive');
              }}>{t.articles}</button>
              <button onClick={() => {
                setSection('notes');
                scrollTo('archive');
              }}>{t.notes}</button>
            </>
          )}

          <button className="language-button"
            onClick={() => setLanguage(isFa ? 'en' : 'fa')}>
            {t.language}
          </button>

          <button className="language-button"
            onClick={() => setAdminOpen(!adminOpen)}>
            {t.admin}
          </button>
        </nav>
      </header>

      {adminOpen ? (
        <main className="admin-section">
          {!isOwner ? (
            <section className="admin-card">
              <div className="admin-emblem"><OwlMark size={58} /></div>
              <p className="admin-kicker">NOCTUA / PRIVATE ACCESS</p>
              <h2>{t.login}</h2>

              <form className="admin-form" onSubmit={handleLogin}>
                <label>{t.email}</label>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />

                <label>{t.password}</label>
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />

                {loginError && <p className="admin-error">{loginError}</p>}

                <button className="admin-primary" type="submit">
                  {t.signIn}
                </button>
              </form>
            </section>
          ) : (
            <section className="admin-dashboard">
              <div className="admin-heading">
                <div>
                  <p className="admin-kicker">NOCTUA / PRIVATE AREA</p>
                  <h2>{t.dashboard}</h2>
                </div>
                <button className="admin-secondary" onClick={handleLogout}>
                  {t.signOut}
                </button>
              </div>

              <div className="admin-actions">
                <button className="admin-primary"
                  onClick={startNewArticle}>
                  + {t.newArticle}
                </button>
                <button className="admin-secondary"
                  onClick={() => setAdminOpen(false)}>
                  {t.back}
                </button>
              </div>

              <div className="admin-editor">
                <h3>{editingId ? t.edit : t.newArticle}</h3>

                <form className="admin-form" onSubmit={saveArticle}>
                  <label>{t.title}</label>
                  <input value={draft.title}
                    onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                    required />

                  <label>{t.titleFa}</label>
                  <input value={draft.title_fa}
                    onChange={(e) => setDraft({ ...draft, title_fa: e.target.value })} />

                  <label>{t.excerpt}</label>
                  <textarea value={draft.excerpt}
                    onChange={(e) => setDraft({ ...draft, excerpt: e.target.value })} />

                  <label>{t.excerptFa}</label>
                  <textarea value={draft.excerpt_fa}
                    onChange={(e) => setDraft({ ...draft, excerpt_fa: e.target.value })} />

                  <label>{t.body}</label>
                  <textarea rows={7} value={draft.body}
                    onChange={(e) => setDraft({ ...draft, body: e.target.value })} />

                  <label>{t.bodyFa}</label>
                  <textarea rows={7} value={draft.body_fa}
                    onChange={(e) => setDraft({ ...draft, body_fa: e.target.value })} />

                  <label className="admin-check">
                    <input type="checkbox"

<main className="admin-section">
  {!isOwner ? (
    <section className="admin-card admin-login">
      <div className="admin-emblem"><OwlMark size={58} /></div>
      <p className="admin-kicker">NOCTUA / SECURE ACCESS</p>
      <h2>{t.login}</h2>
      <p className="admin-login-description">
        The private editorial workspace.
      </p>

      <form className="admin-form" onSubmit={handleLogin}>
        <label>{t.email}</label>
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <label>{t.password}</label>
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        {loginError && <p className="admin-error">{loginError}</p>}

        <button className="admin-primary" type="submit">
          {t.signIn} ↗
        </button>
      </form>
      <span className="admin-login-footer">NOCTUA · PRIVATE EDITION</span>
    </section>
  ) : (
    <section className="admin-dashboard">

      <div className="admin-topbar">
        <div className="admin-brand">
          <OwlMark size={34} />
          <div>
            <strong>NOCTUA</strong>
            <span>EDITORIAL CONTROL</span>
          </div>
        </div>

        <div className="admin-top-actions">
          <span className="admin-online">
            <i /> SYSTEM ONLINE
          </span>
          <button className="admin-secondary" onClick={handleLogout}>
            {t.signOut}
          </button>
        </div>
      </div>

      <div className="admin-welcome">
        <div>
          <p className="admin-kicker">PRIVATE WORKSPACE / 2026</p>
          <h1>{t.dashboard}</h1>
          <p>Manage your ideas. Shape your archive.</p>
        </div>
        <button
          className="admin-primary"
          onClick={startNewArticle}
        >
          + {t.newArticle}
        </button>
      </div>

      <div className="admin-stats">
        <div className="admin-stat">
          <span>TOTAL ENTRIES</span>
          <strong>{articles.length}</strong>
          <small>All saved entries</small>
        </div>

        <div className="admin-stat">
          <span>PUBLISHED</span>
          <strong>{articles.filter((a) => a.published).length}</strong>
          <small>Public entries</small>
        </div>

        <div className="admin-stat">
          <span>DRAFTS</span>
          <strong>{articles.filter((a) => !a.published).length}</strong>
          <small>Private entries</small>
        </div>
      </div>

      <div className="admin-workspace">

        <div className="admin-editor admin-editor-panel" id="admin-editor">
          <div className="admin-section-heading">
            <div>
              <p className="admin-kicker">01 / CONTENT CREATION</p>
              <h2>{editingId ? t.edit : t.newArticle}</h2>
            </div>
            <span className="admin-section-symbol">✳</span>
          </div>

          <form className="admin-form" onSubmit={saveArticle}>
            <div className="admin-field">
              <label>{t.title}</label>
              <input
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                required
                placeholder="Enter article title"
              />
            </div>

            <div className="admin-field">
              <label>{t.titleFa}</label>
              <input
                value={draft.title_fa}
                onChange={(e) => setDraft({ ...draft, title_fa: e.target.value })}
                placeholder="عنوان فارسی"
              />
            </div>

            <div className="admin-field">
              <label>{t.excerpt}</label>
              <textarea
                value={draft.excerpt}
                onChange={(e) => setDraft({ ...draft, excerpt: e.target.value })}
                placeholder="A short introduction..."
              />
            </div>

            <div className="admin-field">
              <label>{t.excerptFa}</label>
              <textarea
                value={draft.excerpt_fa}
                onChange={(e) => setDraft({ ...draft, excerpt_fa: e.target.value })}
                placeholder="خلاصه مقاله..."
              />
            </div>

            <div className="admin-field">
              <label>{t.body}</label>
              <textarea
                rows={9}
                value={draft.body}
                onChange={(e) => setDraft({ ...draft, body: e.target.value })}
                placeholder="Write your article..."
              />
            </div>

            <div className="admin-field">
              <label>{t.bodyFa}</label>
              <textarea
                rows={9}
                value={draft.body_fa}
                onChange={(e) => setDraft({ ...draft, body_fa: e.target.value })}
                placeholder="متن مقاله را بنویسید..."
              />
            </div>

            <label className="admin-check">
              <input
                type="checkbox"
                checked={draft.published}
                onChange={(e) => setDraft({
                  ...draft,
                  published: e.target.checked,
                })}
              />
              {t.published}
            </label>

            <div className="admin-actions">
              <button
                className="admin-primary"
                type="submit"
                disabled={saving}
              >
                {saving ? 'SAVING...' : t.save}
              </button>

              <button
                className="admin-secondary"
                type="button"
                onClick={startNewArticle}
              >
                {t.cancel}
              </button>
            </div>
          </form>
        </div>

        <div className="admin-library" id="admin-library">
          <div className="admin-section-heading">
            <div>
              <p className="admin-kicker">02 / CONTENT LIBRARY</p>
              <h2>{t.dashboard}</h2>
            </div>
            <span className="admin-library-count">
              {articles.length} ENTRIES
            </span>
          </div>

          {articles.length === 0 ? (
            <p className="admin-empty">{t.noArticles}</p>
          ) : (
            <div className="admin-list">
              {articles.map((article, index) => (
                <div className="admin-article" key={String(article.id)}>
                  <div className="admin-article-index">
                    {String(index + 1).padStart(2, '0')}
                  </div>

                  <div className="admin-article-info">
                    <strong>
                      {getText(article.title) || getText(article.title_fa)}
                    </strong>
                    <span>
                      {article.published ? t.publishedLabel : t.draft}
                    </span>
                  </div>

                  <div className="admin-actions">
                    <button
                      className="admin-secondary"
                      onClick={() => startEdit(article)}
                    >
                      {t.edit}
                    </button>
                    <button
                      className="admin-danger"
                      onClick={() => deleteArticle(article.id)}
                    >
                      {t.delete}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      <footer className="admin-footer">
        <span>NOCTUA / EDITORIAL SYSTEM</span>
        <span>IN SILENCE, SEE MORE CLEARLY.</span>
      </footer>

      <button
        className="admin-back-button"
        onClick={() => setAdminOpen(false)}
      >
        ← {t.back}
      </button>

    </section>
  )}
</main>

      ) : (
        <main>
          <section className="editorial-hero" id="home">
            <div className="hero-topline">
              <span>NO. 001</span>
              <span>{t.edition}</span>
            </div>

            <div className="hero-center">
              <div className="hero-emblem"><OwlMark size={74} /></div>
              <p className="hero-eyebrow">{t.featured}</p>
              <h1>NOCTUA</h1>
              <div className="hero-divider">
                <span />
                <span className="divider-star">✳</span>
                <span />
              </div>
              <p className="hero-tagline">{t.tagline}</p>
              <p className="hero-description">{t.description}</p>
              <button className="hero-cta" onClick={() => scrollTo('archive')}>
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
                  <button key={item}
                    className={section === item ? 'selected' : ''}
                    onClick={() => setSection(item)}>
                    {item === 'all' ? t.all : t[item]}
                  </button>
                ))}
              </div>

              <input type="search" value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={t.search} aria-label={t.search} />
            </div>

            {loading ? (
              <div className="archive-empty">
                <div className="empty-emblem"><OwlMark size={48} /></div>
                <p>{t.loading}</p>
              </div>
            ) : hasError ? (
              <div className="archive-empty">
                <div className="empty-emblem"><OwlMark size={48} /></div>
                <p>{t.error}</p>
                <p>{errorMessage || 'Unknown error'}</p>
              </div>
            ) : visibleArticles.length === 0 ? (
              <div className="archive-empty">
                <div className="empty-emblem"><OwlMark size={48} /></div>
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

                  const body = isFa
                    ? getText(article.body_fa) || getText(article.body)
                    : getText(article.body) || getText(article.body_fa);

                  return (
                    <article className="archive-entry" key={String(article.id)}>
                      <div className="entry-number">— {String(article.id).slice(0, 5)} —</div>
                      <h3>{title}</h3>
                      {excerpt && <p className="entry-excerpt">{excerpt}</p>}
                      {body && <p className="entry-body">{body}</p>}
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          <footer className="site-footer">
            <div className="footer-brand">
              <OwlMark size={28} />
              <span>NOCTUA</span>
            </div>
            <p>{t.footer}</p>
            <span>{t.edition}</span>
          </footer>
        </main>
      )}
    </div>
  );
}
