
import { useState } from "react";

type Language = "en" | "fa";
type Section = "all" | "articles" | "notes";

const content = {
  en: {
    tagline: "See more clearly in silence.",
    description: "A space for thoughts, ideas, and discoveries.",
    articles: "Articles",
    notes: "Notes",
    all: "All",
    search: "Search the archive...",
    latest: "LATEST ENTRIES",
    empty: "Nothing here yet. New entries are coming.",
    explore: "Explore ideas. Question everything.",
    footer: "A QUIET PLACE FOR LOUD THOUGHTS.",
  },
  fa: {
    tagline: "در سکوت، دقیق‌تر ببین.",
    description: "فضایی برای اندیشه‌ها، ایده‌ها و کشف‌های تازه.",
    articles: "مقاله‌ها",
    notes: "یادداشت‌ها",
    all: "همه",
    search: "در آرشیو جست‌وجو کن...",
    latest: "تازه‌ترین نوشته‌ها",
    empty: "هنوز نوشته‌ای وجود ندارد. به‌زودی...",
    explore: "ایده‌ها را کشف کن. همه‌چیز را به پرسش بکش.",
    footer: "مکانی آرام برای اندیشه‌های بلند.",
  },
};

export default function App() {
  const [language, setLanguage] = useState<Language>("en");
  const [section, setSection] = useState<Section>("all");
  const [search, setSearch] = useState("");

  const t = content[language];
  const isFa = language === "fa";

  return (
    <main className="site" dir={isFa ? "rtl" : "ltr"}>
      <header className="navbar">
        <a className="brand" href="#">
          NOCTUA<span>.</span>
        </a>

        <nav className="nav-links">
          <button
            className={section === "articles" ? "active" : ""}
            onClick={() => setSection("articles")}
          >
            {t.articles}
          </button>
          <button
            className={section === "notes" ? "active" : ""}
            onClick={() => setSection("notes")}
          >
            {t.notes}
          </button>
        </nav>

        <button
          className="language"
          onClick={() =>
            setLanguage(language === "en" ? "fa" : "en")
          }
        >
          {isFa ? "EN" : "FA"}
        </button>
      </header>

      <section className="hero">
        <div className="eyebrow">
          <span className="status-dot" />
          INDEPENDENT KNOWLEDGE ARCHIVE
        </div>

        <h1>NOCTUA</h1>

        <p className="tagline">{t.tagline}</p>
        <p className="description">{t.description}</p>

        <div className="hero-line" />

        <p className="hero-caption">{t.explore}</p>
      </section>

      <section className="archive">
        <div className="archive-heading">
          <div>
            <span className="eyebrow">01 / ARCHIVE</span>
            <h2>{t.latest}</h2>
          </div>
        </div>

        <div className="filters">
          {(["all", "articles", "notes"] as Section[]).map((item) => (
            <button
              key={item}
              className={section === item ? "selected" : ""}
              onClick={() => setSection(item)}
            >
              {t[item]}
            </button>
          ))}
        </div>

        <div className="search-box">
          <span>⌕</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.search}
          />
        </div>

        <div className="empty-state">
          <span className="empty-symbol">✳</span>
          <p>{t.empty}</p>
          <span className="empty-line" />
        </div>
      </section>

      <footer className="footer">
        <span>NOCTUA © 2026</span>
        <span>{t.footer}</span>
      </footer>
    </main>
  );
}
