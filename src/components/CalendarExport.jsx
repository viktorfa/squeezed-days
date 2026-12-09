import { useState } from 'react';
import { buildIcs, feedFile } from '../lib/ics';

function download(filename, text) {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/calendar;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function CalendarExport({ t, s, set, year, shift }) {
  const [copied, setCopied] = useState(false);
  const include = { squeezed: s.calSq, holidays: s.calHol, longWeekends: s.calLw };
  const nothing = !include.squeezed && !include.holidays && !include.longWeekends;
  const custom = !!shift || s.xmas || s.nye || s.ewed;

  const feedPath = `/kalender/${feedFile(s.n, s.calHol)}`;
  const httpsUrl = `${window.location.origin}${feedPath}`;
  const webcalUrl = httpsUrl.replace(/^https?:/, 'webcal:');
  const google = `https://calendar.google.com/calendar/r?cid=${encodeURIComponent(webcalUrl)}`;
  const outlook =
    `https://outlook.live.com/calendar/0/addfromweb?url=${encodeURIComponent(httpsUrl)}` +
    `&name=${encodeURIComponent(t.calName(s.n))}`;

  const onDownload = () => {
    const text = buildIcs({
      t,
      years: [year],
      settings: { n: s.n, extra: { xmas: s.xmas, nye: s.nye, ewed: s.ewed }, shift },
      include,
      name: `${t.brand} ${year}`,
    });
    download(`inneklemte-dager-${year}.ics`, text);
  };

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(httpsUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      window.prompt(t.calCopy, httpsUrl);
    }
  };

  return (
    <section id="eksport" className="card export">
      <div className="export__head">
        <h2 className="h2">{t.calTitle}</h2>
        <p className="muted small lh">{t.calIntro}</p>
        <div className="export__include">
          <span className="muted small">{t.calInclude}</span>
          {[['calSq', t.calSq], ['calHol', t.calHol], ['calLw', t.calLw]].map(([k, label]) => (
            <label key={k} className="check">
              <input type="checkbox" checked={!!s[k]} onChange={() => set({ [k]: !s[k] })} />
              {label}
            </label>
          ))}
        </div>
      </div>

      <div className="export__options">
        <div className="export__box">
          <h3 className="h3">{t.calDlTitle}</h3>
          <p className="muted small lh">{t.calDlNote}</p>
          <button type="button" className="btn btn--primary" onClick={onDownload} disabled={nothing}>
            {t.calDlButton(year)}
          </button>
          {nothing && <span className="muted small">{t.calNothing}</span>}
        </div>

        <div className="export__box">
          <h3 className="h3">{t.calSubTitle}</h3>
          <p className="muted small lh">{t.calSubNote(s.n, s.calHol, custom)}</p>
          <div className="chips">
            <a className="btn" href={google} target="_blank" rel="noopener noreferrer">Google</a>
            <a className="btn" href={outlook} target="_blank" rel="noopener noreferrer">Outlook</a>
            <a className="btn" href={webcalUrl}>{t.calOther}</a>
          </div>
          <div className="export__url">
            <input className="date-input" readOnly value={httpsUrl} aria-label={t.calSubTitle} onFocus={(e) => e.target.select()} />
            <button type="button" className="btn" onClick={onCopy}>{copied ? t.calCopied : t.calCopy}</button>
          </div>
        </div>
      </div>
    </section>
  );
}
