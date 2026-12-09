import { dn, parts, easter } from './dates';

/**
 * Norwegian public holidays for one year, as { dayNumber: [holidayKey, …] }.
 * `extra` adds optional days some people have off: xmas (Christmas Eve),
 * nye (New Year's Eve) and ewed (the Wednesday before Easter).
 */
export function holidays(y, extra = {}, into = {}) {
  const e = easter(y);
  const list = [
    [dn(y, 0, 1), 'newYear'],
    [e - 7, 'palmSunday'],
    [e - 3, 'maundyThursday'],
    [e - 2, 'goodFriday'],
    [e, 'easterSunday'],
    [e + 1, 'easterMonday'],
    [dn(y, 4, 1), 'labourDay'],
    [dn(y, 4, 17), 'constitutionDay'],
    [e + 39, 'ascension'],
    [e + 49, 'whitSunday'],
    [e + 50, 'whitMonday'],
    [dn(y, 11, 25), 'christmasDay'],
    [dn(y, 11, 26), 'boxingDay'],
  ];
  if (extra.xmas) list.push([dn(y, 11, 24), 'christmasEve']);
  if (extra.nye) list.push([dn(y, 11, 31), 'newYearsEve']);
  if (extra.ewed) list.push([e - 4, 'easterWednesday']);
  list.forEach(([n, key]) => {
    (into[n] = into[n] || []).push(key);
  });
  return into;
}

/** The default shift pattern shown when someone first turns shifts on. */
export const DEFAULT_PATTERN = [
  0, 0, 0, 0, 0, 1, 1,
  0, 0, 1, 0, 0, 0, 0,
  1, 1, 0, 0, 0, 1, 1,
  0, 0, 0, 0, 0, 1, 1,
  0, 0, 0, 0, 0, 1, 1,
  0, 0, 0, 0, 0, 1, 1,
];

/**
 * Work out a whole year.
 *
 * settings: {
 *   year, n (max workdays between two days off that count as squeezed),
 *   extra: { xmas, nye, ewed },
 *   shift: null | { length (weeks), start (day number of a Monday), pattern (0/1 per day), holidaysOff }
 * }
 */
export function computeYear({ year, n, extra = {}, shift = null }) {
  const H = {};
  [year - 1, year, year + 1].forEach((y) => holidays(y, extra, H));

  const cycle = shift ? shift.length * 7 : 0;
  const restOff = shift
    ? (d) => shift.pattern[(((d - shift.start) % cycle) + cycle) % cycle] === 1
    : (d) => {
        const w = parts(d).w;
        return w === 0 || w === 6;
      };
  const holidayOff = !shift || shift.holidaysOff;
  const isOff = (d) => restOff(d) || (H[d] !== undefined && holidayOff);

  // Split the year (with a margin on both sides) into runs of off / work days.
  const y0 = dn(year, 0, 1), y1 = dn(year, 11, 31);
  const start = y0 - 21, end = y1 + 21;
  const runs = [];
  for (let d = start; d <= end; ) {
    const off = isOff(d);
    let j = d;
    while (j <= end && isOff(j) === off) j++;
    runs.push({ off, a: d, b: j - 1, len: j - d });
    d = j;
  }

  // A short run of workdays between two off runs, where at least one of the
  // off runs holds a public holiday, is a squeezed opportunity.
  const squeezed = {};
  const opportunities = [];
  for (let k = 1; k < runs.length - 1; k++) {
    const r = runs[k], L = runs[k - 1], R = runs[k + 1];
    if (r.off || r.len > n || r.b < y0 || r.a > y1) continue;
    const names = [];
    [L, R].forEach((blk) => {
      for (let x = blk.a; x <= blk.b; x++) {
        (H[x] || []).forEach((key) => names.indexOf(key) < 0 && names.push(key));
      }
    });
    if (!names.length) continue;
    for (let x = r.a; x <= r.b; x++) squeezed[x] = true;
    opportunities.push({
      start: r.a,
      end: r.b,
      leave: r.len,
      offFrom: L.a,
      offTo: R.b,
      total: L.len + r.len + R.len,
      holidays: names,
    });
  }

  // Weeks that end in a long weekend: a holiday on Friday, or on the Monday after.
  const longWeekends = [];
  Object.keys(H)
    .map(Number)
    .sort((a, b) => a - b)
    .forEach((d) => {
      const w = parts(d).w;
      if (w !== 1 && w !== 5) return;
      if (!isOff(d)) return;
      const mon = w === 1 ? d - 7 : d - 4;
      if (mon + 6 < y0 || mon > y1) return;
      let a = d, b = d;
      while (isOff(a - 1)) a--;
      while (isOff(b + 1)) b++;
      const prev = longWeekends.find((x) => x.monday === mon);
      if (prev) {
        prev.a = Math.min(prev.a, a);
        prev.b = Math.max(prev.b, b);
        H[d].forEach((key) => prev.holidays.indexOf(key) < 0 && prev.holidays.push(key));
        return;
      }
      longWeekends.push({ monday: mon, a, b, holidays: H[d].slice() });
    });

  return { holidays: H, squeezed, opportunities, longWeekends, restOff, isOff };
}
