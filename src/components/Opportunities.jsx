import { isoWeek } from '../lib/dates';

export default function Opportunities({ t, opportunities, today }) {
  const next = opportunities.find((o) => o.end >= today);
  const leave = opportunities.reduce((acc, o) => acc + o.leave, 0);

  return (
    <div id="muligheter" className="col col--opps">
      <div className="section-head">
        <h2 className="h2">{t.allOpp}</h2>
        <span className="muted">{t.summary(opportunities.length, leave)}</span>
      </div>
      {opportunities.length === 0 ? (
        <div className="empty">{t.none}</div>
      ) : (
        <ul className="card list">
          {opportunities.map((o) => {
            const isNext = next && next.start === o.start;
            const past = o.end < today;
            return (
              <li key={o.start} className={'opp' + (isNext ? ' is-next' : '') + (past ? ' is-past' : '')}>
                <span className="opp__week">{t.week} {isoWeek(o.start)}</span>
                <div className="opp__title">
                  {isNext && <span className="opp__when">{t.next(o.start - today)}</span>}
                  <span className="opp__range">{t.range(o.start, o.end)}</span>
                </div>
                <span className="opp__reason">
                  {t.offSpan(o.offFrom, o.offTo)} · {t.holidayList(o.holidays, ', ')}
                </span>
                <span className="bubble">
                  <span className="bubble__used">{t.daysOfLeave(o.leave)}</span>
                  <span className="bubble__gain">→ {t.daysOff(o.total)}</span>
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
