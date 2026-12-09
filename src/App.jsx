import { useMemo, useState } from 'react';
import { dn, mondayOf, parts, today as getToday } from './lib/dates';
import { computeYear, DEFAULT_PATTERN } from './lib/squeeze';
import { makeT } from './i18n';
import useStoredState from './useStoredState';
import Header from './components/Header';
import Settings from './components/Settings';
import ShiftPanel from './components/ShiftPanel';
import Opportunities from './components/Opportunities';
import LongWeekends from './components/LongWeekends';
import YearCalendar from './components/YearCalendar';
import CalendarExport from './components/CalendarExport';

const browserLang = () =>
  typeof navigator !== 'undefined' && /^(nb|nn|no)\b/i.test(navigator.language || 'nb') ? 'no' : 'en';

export default function App() {
  const today = getToday();
  // In December the current year has nothing left to plan, so start on the next.
  const [year, setYearRaw] = useState(() => parts(today).y + (parts(today).m === 11 ? 1 : 0));
  const [sel, setSel] = useState(null);
  const [s, set] = useStoredState({
    lang: browserLang(),
    n: 3,
    xmas: false,
    nye: false,
    ewed: false,
    turnus: false,
    tLen: 3,
    tStart: mondayOf(dn(parts(today).y, 0, 4)),
    tPat: DEFAULT_PATTERN,
    tHol: true,
    calSq: true,
    calHol: false,
    calLw: false,
  });
  const t = makeT(s.lang);

  const shift = s.turnus ? { length: s.tLen, start: s.tStart, pattern: s.tPat, holidaysOff: s.tHol } : null;
  const data = useMemo(
    () => computeYear({ year, n: s.n, extra: { xmas: s.xmas, nye: s.nye, ewed: s.ewed }, shift }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [year, s.n, s.xmas, s.nye, s.ewed, s.turnus, s.tLen, s.tStart, s.tPat, s.tHol]
  );

  const setYear = (y) => {
    setYearRaw(y);
    setSel(null);
  };

  document.documentElement.lang = s.lang === 'en' ? 'en' : 'nb';
  document.title = `${t.h1} ${year}`;

  return (
    <div className="page">
      <Header t={t} year={year} setYear={setYear} lang={s.lang} setLang={(lang) => set({ lang })} />
      <main className="main">
        <section className="hero">
          <div className="hero__text">
            <h1 className="h1">{t.h1} {year}</h1>
            <p className="hero__intro">{t.intro}</p>
          </div>
          <Settings t={t} s={s} set={set} />
        </section>

        {s.turnus && <ShiftPanel t={t} s={s} set={set} />}

        <section className="columns">
          <Opportunities t={t} opportunities={data.opportunities} today={today} />
          <LongWeekends t={t} longWeekends={data.longWeekends} />
        </section>

        <YearCalendar t={t} year={year} data={data} shift={shift} sel={sel} setSel={setSel} />

        <CalendarExport t={t} s={s} set={set} year={year} shift={shift} />
      </main>
      <footer className="site-footer">
        © inneklemtedager.no · {t.footer} <a href="https://github.com/viktorfa/squeezed-days">GitHub</a>
      </footer>
    </div>
  );
}
