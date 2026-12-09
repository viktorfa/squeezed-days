import { dn, isoWeek, parts } from '../lib/dates';

function describe(t, n, data, shift) {
  const H = data.holidays[n];
  if (H) return t.holidayList(H) + (shift && !shift.holidaysOff ? t.shiftWork : '');
  if (data.squeezed[n]) return t.squeezedDay;
  if (shift) return data.restOff(n) ? t.shiftOff : t.workday;
  const w = parts(n).w;
  return w === 0 || w === 6 ? t.weekend : t.workday;
}

function Month({ t, year, m, data, shift, lwMondays, sel, setSel }) {
  const first = dn(year, m, 1), last = dn(year, m + 1, 1) - 1;
  const weeks = [];
  for (let mon = first - ((parts(first).w + 6) % 7); mon <= last; mon += 7) weeks.push(mon);
  const showInfo = sel !== null && sel >= first && sel <= last;
  const selLabel = showInfo ? t.fmt(sel) : '';

  return (
    <div className="card month">
      <div className="month__name">{t.months[m]}</div>
      <div className="month__row month__row--head" aria-hidden="true">
        {t.cal8.map((d, i) => (
          <span key={i}>{d}</span>
        ))}
      </div>
      {weeks.map((mon) => (
        <div className="month__row" key={mon}>
          <span className={'month__wk' + (lwMondays[mon] ? ' is-lw' : '')}>{isoWeek(mon)}</span>
          {Array.from({ length: 7 }, (_, i) => {
            const n = mon + i;
            if (n < first || n > last) return <span key={i} className="day day--blank" />;
            let cls = 'day';
            if (data.holidays[n]) cls += ' day--holiday';
            else if (data.squeezed[n]) cls += ' day--squeezed';
            else if (data.restOff(n)) cls += ' day--off';
            if (sel === n) cls += ' is-sel';
            const desc = describe(t, n, data, shift);
            return (
              <button
                key={i}
                type="button"
                className={cls}
                title={data.holidays[n] || data.squeezed[n] ? desc : undefined}
                aria-label={`${t.fmt(n)}, ${desc}`}
                aria-pressed={sel === n}
                onClick={() => setSel(sel === n ? null : n)}
              >
                {parts(n).d}
              </button>
            );
          })}
        </div>
      ))}
      {showInfo && (
        <div className="month__info">
          {selLabel.charAt(0).toUpperCase() + selLabel.slice(1)}: {describe(t, sel, data, shift)}
        </div>
      )}
    </div>
  );
}

export default function YearCalendar({ t, year, data, shift, sel, setSel }) {
  const lwMondays = {};
  data.longWeekends.forEach((lw) => (lwMondays[lw.monday] = true));

  return (
    <section id="kalender" className="calendar">
      <div className="section-head section-head--center">
        <h2 className="h2">{t.whole} {year}</h2>
        <div className="legend">
          <span><i className="swatch swatch--squeezed" />{t.legSq}</span>
          <span><i className="swatch swatch--holiday" />{t.legHol}</span>
          <span><i className="swatch swatch--off" />{shift ? t.legShiftOff : t.legWeekend}</span>
          <span><i className="swatch-wk">12</i>{t.legLw}</span>
        </div>
      </div>
      <div className="months">
        {t.months.map((_, m) => (
          <Month key={m} t={t} year={year} m={m} data={data} shift={shift} lwMondays={lwMondays} sel={sel} setSel={setSel} />
        ))}
      </div>
    </section>
  );
}
