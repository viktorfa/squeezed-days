import { describe, expect, it } from 'vitest';
import { dn, easter, isoWeek, parts } from './dates';
import { computeYear, holidays } from './squeeze';

const iso = (n) => {
  const p = parts(n);
  return `${p.y}-${String(p.m + 1).padStart(2, '0')}-${String(p.d).padStart(2, '0')}`;
};

describe('easter', () => {
  it('matches known dates', () => {
    expect(iso(easter(2018))).toBe('2018-04-01');
    expect(iso(easter(2024))).toBe('2024-03-31');
    expect(iso(easter(2026))).toBe('2026-04-05');
    expect(iso(easter(2027))).toBe('2027-03-28');
    expect(iso(easter(2038))).toBe('2038-04-25');
  });
});

describe('isoWeek', () => {
  it('handles year boundaries', () => {
    expect(isoWeek(dn(2027, 0, 1))).toBe(53); // Fri 1 Jan 2027 is in week 53 of 2026
    expect(isoWeek(dn(2027, 0, 4))).toBe(1);
    expect(isoWeek(dn(2026, 4, 14))).toBe(20);
  });
});

describe('holidays', () => {
  it('has the 13 Norwegian holidays, and optional extras', () => {
    expect(Object.keys(holidays(2026)).length).toBe(13);
    // 2027: Constitution Day falls on Whit Monday
    expect(Object.keys(holidays(2027)).length).toBe(12);
    const H = holidays(2027, { xmas: true, nye: true, ewed: true });
    expect(H[dn(2027, 11, 24)]).toEqual(['christmasEve']);
    expect(H[dn(2027, 2, 24)]).toEqual(['easterWednesday']);
  });
  it('merges days with two holidays', () => {
    // 2008: Ascension Day fell on 1 May
    expect(holidays(2008)[dn(2008, 4, 1)].sort()).toEqual(['ascension', 'labourDay']);
  });
});

describe('computeYear', () => {
  it('finds the Friday after Ascension Day as a single squeezed day', () => {
    const r = computeYear({ year: 2026, n: 1 });
    // Ascension Day 2026 is Thursday 14 May
    const fri = dn(2026, 4, 15);
    expect(r.squeezed[fri]).toBe(true);
    const o = r.opportunities.find((x) => x.start === fri);
    // …and Constitution Day is the Sunday after
    expect(o).toMatchObject({ leave: 1, total: 4, holidays: ['ascension', 'constitutionDay'] });
  });

  it('counts the days between Christmas and New Year with a higher limit', () => {
    const r = computeYear({ year: 2026, n: 3 });
    // 2026: Christmas Day Fri 25, Boxing Day Sat 26, Sun 27; Mon 28 – Thu 31 are 4 workdays
    expect(r.squeezed[dn(2026, 11, 28)]).toBeUndefined();
    const r4 = computeYear({ year: 2026, n: 4 });
    expect(r4.squeezed[dn(2026, 11, 28)]).toBe(true);
    // With New Year's Eve off, only 3 remain
    const rNye = computeYear({ year: 2026, n: 3, extra: { nye: true } });
    expect(rNye.squeezed[dn(2026, 11, 30)]).toBe(true);
  });

  it('lists long weekends', () => {
    const r = computeYear({ year: 2027, n: 3 });
    // 2027: Whit Monday is 17 May (also Constitution Day) → long weekend in week 19
    const lw = r.longWeekends.find((x) => x.a <= dn(2027, 4, 17) && x.b >= dn(2027, 4, 17));
    expect(lw).toBeTruthy();
    expect(lw.holidays).toEqual(expect.arrayContaining(['constitutionDay', 'whitMonday']));
  });

  it('uses a shift pattern instead of weekends', () => {
    const start = dn(2026, 0, 5); // a Monday
    const pattern = Array(7).fill(0); // works every day
    const r = computeYear({ year: 2026, n: 3, shift: { length: 1, start, pattern, holidaysOff: false } });
    expect(r.opportunities.length).toBe(0);
    expect(r.isOff(dn(2026, 4, 17))).toBe(false);
  });
});

describe('buildIcs', async () => {
  const { buildIcs, FEEDS } = await import('./ics');
  const { makeT } = await import('../i18n');
  const t = makeT('no');
  const stamp = new Date(Date.UTC(2026, 11, 9));

  it('writes a valid calendar of squeezed days only, by default', () => {
    const ics = buildIcs({ t, years: [2026], settings: { n: 1 }, include: { squeezed: true }, name: 'Test', stamp });
    expect(ics.startsWith('BEGIN:VCALENDAR\r\n')).toBe(true);
    expect(ics.endsWith('END:VCALENDAR\r\n')).toBe(true);
    expect(ics).toContain('DTSTART;VALUE=DATE:20260515\r\nDTEND;VALUE=DATE:20260516');
    expect(ics).toContain('SUMMARY:Inneklemt: 1 feriedag → 4 dager fri');
    expect(ics).not.toContain('SUMMARY:Grunnlovsdag');
    // every line is at most 75 octets
    ics.split('\r\n').forEach((l) => expect(new TextEncoder().encode(l).length).toBeLessThanOrEqual(75));
  });

  it('adds holidays and long weekends when asked, once each across years', () => {
    const ics = buildIcs({
      t, years: [2026, 2027], settings: { n: 3 },
      include: { squeezed: true, holidays: true, longWeekends: true }, name: 'Test', stamp,
    });
    expect(ics).toContain('SUMMARY:Grunnlovsdag og 2. pinsedag');
    expect(ics).toContain('SUMMARY:Langhelg: Langfredag og 2. påskedag');
    const uids = ics.match(/^UID:.*$/gm);
    expect(new Set(uids).size).toBe(uids.length);
  });

  it('has ten feeds', () => {
    expect(FEEDS.length).toBe(10);
  });
});
