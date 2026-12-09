import { isoWeek } from '../lib/dates';

export default function LongWeekends({ t, longWeekends }) {
  return (
    <div id="langhelger" className="col col--lw">
      <div className="section-head">
        <h2 className="h2">{t.lw}</h2>
        <span className="muted">{t.lwSummary(longWeekends.length)}</span>
      </div>
      <div className="card list list--fill">
        <div className="list__sub muted small">{t.lwSub}</div>
        {longWeekends.length === 0 ? (
          <div className="list__empty muted">{t.noLw}</div>
        ) : (
          <ul className="list__items">
            {longWeekends.map((lw) => (
              <li key={lw.monday} className="lw">
                <span className="opp__week">{t.week} {isoWeek(lw.monday)}</span>
                <span className="stack-2">
                  <span className="lw__name">{t.holidayList(lw.holidays)}</span>
                  <span className="muted small">{t.offRange(lw.a, lw.b)}</span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
