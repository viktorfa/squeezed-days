import { fromIso, isoWeek, mondayOf, toIso } from '../lib/dates';

const LENGTHS = [1, 2, 3, 4, 6];

export default function ShiftPanel({ t, s, set }) {
  const { tLen, tStart, tPat, tHol } = s;
  const cycle = tLen * 7;
  const offCount = tPat.slice(0, cycle).filter((x) => x === 1).length;

  const fill = (fn) => () => {
    const p = [];
    for (let k = 0; k < 42; k++) p.push(fn(Math.floor(k / 7), k % 7));
    set({ tPat: p });
  };
  const presets = [
    [t.presetAll, fill((w, d) => (d >= 5 ? 1 : 0))],
    [t.presetEvery, fill((w, d) => (w % 2 === 0 ? (d >= 5 ? 1 : 0) : d === 2 || d === 3 ? 1 : 0))],
    [t.presetReset, fill(() => 0)],
  ];
  const toggleDay = (idx) => {
    const p = tPat.slice();
    p[idx] = p[idx] === 1 ? 0 : 1;
    set({ tPat: p });
  };

  return (
    <section className="card shift" aria-label={t.shiftTitle}>
      <div className="shift__controls">
        <div className="stack-6">
          <h2 className="h2">{t.shiftTitle}</h2>
          <p className="muted small lh">{t.shiftIntro}</p>
        </div>
        <div className="stack-8">
          <span className="label">{t.shiftLen}</span>
          <div className="chips">
            {LENGTHS.map((v) => (
              <button
                key={v}
                type="button"
                className={'chip' + (v === tLen ? ' is-on' : '')}
                aria-pressed={v === tLen}
                onClick={() => set({ tLen: v })}
              >
                {t.weeks(v)}
              </button>
            ))}
          </div>
        </div>
        <label className="stack-6 label">
          {t.shiftStart}
          <input
            type="date"
            className="date-input"
            value={toIso(tStart)}
            onChange={(e) => {
              const d = fromIso(e.target.value);
              if (d !== null) set({ tStart: mondayOf(d) });
            }}
          />
          <span className="muted normal">{t.shiftStartInfo(tStart, isoWeek(tStart))}</span>
        </label>
        <label className="check">
          <input type="checkbox" checked={tHol} onChange={() => set({ tHol: !tHol })} />
          {t.shiftHol}
        </label>
        <div className="chips">
          <span className="muted small">{t.quick}</span>
          {presets.map(([label, pick]) => (
            <button key={label} type="button" className="chip chip--light" onClick={pick}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="shift__grid">
        <div className="shift__row shift__row--head">
          <span />
          {t.days7.map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
        {Array.from({ length: tLen }, (_, wk) => (
          <div className="shift__row" key={wk}>
            <span className="shift__wk">{t.week} {wk + 1}</span>
            {t.days7.map((_, i) => {
              const idx = wk * 7 + i, off = tPat[idx] === 1;
              return (
                <button
                  key={i}
                  type="button"
                  className={'shift__day' + (off ? ' is-off' : '')}
                  aria-pressed={off}
                  aria-label={`${t.week} ${wk + 1}, ${t.daysLong[i]}: ${off ? t.off.toLowerCase() : t.work.toLowerCase()}`}
                  onClick={() => toggleDay(idx)}
                >
                  {off ? t.off : t.work}
                </button>
              );
            })}
          </div>
        ))}
        <div className="shift__foot muted small">
          <span>{t.shiftSummary(offCount, cycle, tLen)}</span>
          <span>{t.saved}</span>
        </div>
      </div>
    </section>
  );
}
