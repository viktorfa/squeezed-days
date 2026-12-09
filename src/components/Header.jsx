import { ChevronLeft, ChevronRight, Logo } from './Icons';

export default function Header({ t, year, setYear, lang, setLang }) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <div className="brand">
          <Logo />
          <span className="brand__name">{t.brand}</span>
        </div>
        <nav className="site-nav">
          <a href="#muligheter">{t.navOpp}</a>
          <a href="#langhelger">{t.lw}</a>
          <a href="#kalender">{t.navCal}</a>
          <a href="#eksport">{t.navExport}</a>
        </nav>
        <div className="header-controls">
          <div className="pill" role="group" aria-label={t.langLabel}>
            {[['no', 'Norsk', 'NO'], ['en', 'English', 'EN']].map(([k, label, short]) => (
              <button
                key={k}
                type="button"
                className={'pill__btn' + (lang === k ? ' is-on' : '')}
                aria-pressed={lang === k}
                onClick={() => setLang(k)}
              >
                <span className="only-wide">{label}</span>
                <span className="only-narrow" aria-hidden="true">{short}</span>
              </button>
            ))}
          </div>
          <div className="pill">
            <button type="button" className="icon-btn" aria-label={t.prevYear} onClick={() => setYear(year - 1)}>
              <ChevronLeft />
            </button>
            <span className="pill__year">{year}</span>
            <button type="button" className="icon-btn" aria-label={t.nextYear} onClick={() => setYear(year + 1)}>
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
