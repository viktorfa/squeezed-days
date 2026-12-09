import { parts } from './dates';
import { computeYear } from './squeeze';

// iCalendar (RFC 5545) for squeezed days, public holidays and long weekends.

const ymd = (n) => {
  const p = parts(n);
  return `${p.y}${String(p.m + 1).padStart(2, '0')}${String(p.d).padStart(2, '0')}`;
};

const escape = (s) => String(s).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');

// Lines longer than 75 octets are folded: CRLF followed by one space.
function fold(line) {
  const bytes = new TextEncoder().encode(line);
  if (bytes.length <= 75) return line;
  const out = [];
  let cur = '', len = 0;
  for (const ch of line) {
    const l = new TextEncoder().encode(ch).length;
    if (len + l > (out.length ? 74 : 75)) {
      out.push(cur);
      cur = '';
      len = 0;
    }
    cur += ch;
    len += l;
  }
  out.push(cur);
  return out.join('\r\n ');
}

function event({ uid, start, end, summary, description, stamp }) {
  return [
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${ymd(start)}`,
    `DTEND;VALUE=DATE:${ymd(end + 1)}`,
    `SUMMARY:${escape(summary)}`,
    description ? `DESCRIPTION:${escape(description)}` : null,
    'TRANSP:TRANSPARENT',
    'END:VEVENT',
  ].filter(Boolean);
}

/**
 * Build a calendar.
 *
 * t: translations from makeT()
 * years: list of years to include
 * settings: as for computeYear, minus year
 * include: { squeezed, holidays, longWeekends }
 * name: calendar name shown in the calendar app
 * stamp: a Date, for DTSTAMP (fixed in tests and builds)
 */
export function buildIcs({ t, years, settings, include, name, stamp = new Date() }) {
  const st = stamp.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//inneklemtedager.no//Inneklemte dager//NO',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escape(name)}`,
    'X-WR-TIMEZONE:Europe/Oslo',
    'REFRESH-INTERVAL;VALUE=DURATION:P1D',
    'X-PUBLISHED-TTL:P1D',
  ];
  // An event near New Year can turn up in two neighbouring years: add it once.
  const seen = new Set();
  const add = (e) => {
    if (seen.has(e.uid)) return;
    seen.add(e.uid);
    lines.push(...event({ ...e, stamp: st }));
  };

  years.forEach((year) => {
    const data = computeYear({ year, ...settings });

    if (include.squeezed) {
      data.opportunities.forEach((o) => {
        add({
          uid: `sq-${ymd(o.start)}-${ymd(o.end)}@inneklemtedager.no`,
          start: o.start,
          end: o.end,
          summary: `${t.icsSqueezed}: ${t.daysOfLeave(o.leave)} → ${t.daysOff(o.total)}`,
          description: `${t.offSpan(o.offFrom, o.offTo)} · ${t.holidayList(o.holidays, ', ')}\n\nhttps://www.inneklemtedager.no/`,
        });
      });
    }

    if (include.holidays) {
      Object.keys(data.holidays).map(Number).sort((a, b) => a - b).forEach((n) => {
        if (parts(n).y !== year) return;
        add({
          uid: `hd-${ymd(n)}@inneklemtedager.no`,
          start: n,
          end: n,
          summary: t.holidayList(data.holidays[n]),
        });
      });
    }

    if (include.longWeekends) {
      data.longWeekends.forEach((lw) => {
        if (parts(lw.a).y !== year && parts(lw.b).y !== year) return;
        add({
          uid: `lw-${ymd(lw.a)}@inneklemtedager.no`,
          start: lw.a,
          end: lw.b,
          summary: `${t.icsLongWeekend}: ${t.holidayList(lw.holidays)}`,
        });
      });
    }
  });

  lines.push('END:VCALENDAR');
  return lines.map(fold).join('\r\n') + '\r\n';
}

/** The ready-made subscription feeds, one per bridge-day setting, with or without holidays. */
export const FEEDS = [1, 2, 3, 4, 5].flatMap((n) => [
  { n, holidays: false, file: `inneklemt-${n}.ics` },
  { n, holidays: true, file: `inneklemt-${n}-helligdager.ics` },
]);

export const feedFile = (n, holidays) => FEEDS.find((f) => f.n === n && f.holidays === holidays).file;
