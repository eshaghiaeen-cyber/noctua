import { useState } from 'react'

export default function App() {
  const [language, setLanguage] = useState<'en' | 'fa'>('en')

  const isFa = language === 'fa'

  return (
    <main
      style={{
        minHeight: '100vh',
        background: '#090909',
        color: '#eeeeee',
        fontFamily: 'Arial, sans-serif',
        padding: '32px 8%',
        direction: isFa ? 'rtl' : 'ltr',
      }}
    >
      <header style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid #292929',
        paddingBottom: 24,
      }}>
        <h2 style={{ letterSpacing: 5 }}>NOCTUA.</h2>
        <button
          onClick={() => setLanguage(isFa ? 'en' : 'fa')}
          style={{
            background: 'transparent',
            color: '#ddd',
            border: '1px solid #555',
            padding: '9px 16px',
            cursor: 'pointer',
          }}
        >
          {isFa ? 'English' : 'فارسی'}
        </button>
      </header>

      <section style={{ maxWidth: 760, margin: '110px auto 90px' }}>
        <p style={{ color: '#888', letterSpacing: 4 }}>
          {isFa ? 'دانش • اندیشه • یادداشت' : 'KNOWLEDGE • THOUGHT • NOTES'}
        </p>

        <h1 style={{
          fontSize: 'clamp(42px, 8vw, 76px)',
          lineHeight: 1.15,
          letterSpacing: isFa ? 0 : -3,
        }}>
          {isFa ? 'در سکوت، دقیق‌تر ببین.' : 'See deeper in silence.'}
        </h1>

        <p style={{ color: '#999', fontSize: 18, lineHeight: 1.9 }}>
          {isFa
            ? 'فضایی برای اندیشه، کشف و ثبت آنچه ارزش ماندن دارد.'
            : 'A space for thinking, discovering, and preserving what matters.'}
        </p>
      </section>

      <section style={{
        borderTop: '1px solid #292929',
        paddingTop: 28,
        maxWidth: 760,
        margin: 'auto',
      }}>
        <p style={{ color: '#777', letterSpacing: 3 }}>
          {isFa ? 'به NOCTUA خوش آمدی' : 'WELCOME TO NOCTUA'}
        </p>

        <h2 style={{ fontWeight: 400 }}>
          {isFa ? 'به‌زودی، نوشته‌های تازه.' : 'New perspectives, coming soon.'}
        </h2>
      </section>

      <footer style={{
        marginTop: 120,
        borderTop: '1px solid #292929',
        paddingTop: 24,
        color: '#666',
        fontSize: 13,
      }}>
        © NOCTUA — {new Date().getFullYear()}
      </footer>
    </main>
  )
}
