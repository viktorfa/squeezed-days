// Dates are handled as whole day numbers (days since 1970-01-01, UTC) so that
// arithmetic is simple and free of time zone and DST surprises.

export const dn = (y, m, d) => Math.floor(Date.UTC(y, m, d) / 864e5);

export const parts = (n) => {
  const t = new Date(n * 864e5);
  return { y: t.getUTCFullYear(), m: t.getUTCMonth(), d: t.getUTCDate(), w: t.getUTCDay() };
};

/** Today's date in the visitor's own time zone, as a day number. */
export const today = () => {
  const t = new Date();
  return dn(t.getFullYear(), t.getMonth(), t.getDate());
};

/** Monday on or before day n. */
export const mondayOf = (n) => n - ((parts(n).w + 6) % 7);

/** Easter Sunday (Gregorian, anonymous algorithm). */
export function easter(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const mm = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * mm + 114) / 31) - 1;
  const day = ((h + l - 7 * mm + 114) % 31) + 1;
  return dn(y, month, day);
}

/** ISO 8601 week number. */
export function isoWeek(n) {
  const th = mondayOf(n) + 3;
  return Math.floor((th - dn(parts(th).y, 0, 1)) / 7) + 1;
}

export const toIso = (n) => {
  const p = parts(n), pad = (x) => String(x).padStart(2, '0');
  return `${p.y}-${pad(p.m + 1)}-${pad(p.d)}`;
};

export const fromIso = (s) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
  return m ? dn(+m[1], +m[2] - 1, +m[3]) : null;
};
