import { parts } from './lib/dates';

const HOLIDAYS = {
  newYear: ['1. nyttårsdag', "New Year's Day"],
  palmSunday: ['Palmesøndag', 'Palm Sunday'],
  maundyThursday: ['Skjærtorsdag', 'Maundy Thursday'],
  goodFriday: ['Langfredag', 'Good Friday'],
  easterSunday: ['1. påskedag', 'Easter Sunday'],
  easterMonday: ['2. påskedag', 'Easter Monday'],
  labourDay: ['Arbeidernes dag', 'Labour Day'],
  constitutionDay: ['Grunnlovsdag', 'Constitution Day'],
  ascension: ['Kristi himmelfart', 'Ascension Day'],
  whitSunday: ['1. pinsedag', 'Whit Sunday'],
  whitMonday: ['2. pinsedag', 'Whit Monday'],
  christmasDay: ['1. juledag', 'Christmas Day'],
  boxingDay: ['2. juledag', 'Boxing Day'],
  christmasEve: ['Julaften', 'Christmas Eve'],
  newYearsEve: ['Nyttårsaften', "New Year's Eve"],
  easterWednesday: ['Onsdag før skjærtorsdag', 'Wednesday before Easter'],
};

const STRINGS = {
  no: {
    brand: 'Inneklemte dager',
    navOpp: 'Muligheter', lw: 'Langhelger', navCal: 'Kalender', navExport: 'Legg til i kalender',
    h1: 'Inneklemte dager i',
    intro: 'Finn dagene som ligger klemt mellom helger og helligdager, og se hvor lite ferie som skal til for lange fridager.',
    q: 'Hva regner du som inneklemt?', qSub: 'Antall arbeidsdager mellom to fridager',
    alsoOff: 'Har du også fri:',
    shiftCheck: 'Jeg jobber turnus', shiftTitle: 'Din turnus',
    shiftIntro: 'Trykk på dagene for å veksle mellom jobb og fri. Turnusen gjentas fra startdatoen, og inneklemte dager regnes ut fra den i stedet for vanlige helger.',
    shiftLen: 'Turnuslengde', shiftStart: 'Uke 1 i turnusen starter', shiftHol: 'Jeg har fri på røde dager',
    quick: 'Hurtigvalg:', saved: 'Lagres på denne enheten',
    days7: ['Man', 'Tir', 'Ons', 'Tor', 'Fre', 'Lør', 'Søn'],
    daysLong: ['mandag', 'tirsdag', 'onsdag', 'torsdag', 'fredag', 'lørdag', 'søndag'],
    cal8: ['U', 'M', 'T', 'O', 'T', 'F', 'L', 'S'],
    allOpp: 'Alle muligheter',
    none: 'Ingen inneklemte dager med denne innstillingen. Prøv et høyere tall.',
    lwSub: 'Uker som slutter med langhelg – fredag eller mandagen etter er fri',
    week: 'Uke', noLw: 'Ingen langhelger dette året.', whole: 'Hele',
    legSq: 'Inneklemt', legHol: 'Helligdag', legLw: 'Langhelg-uke', legWeekend: 'Helg', legShiftOff: 'Fri i turnus',
    prevYear: 'Forrige år', nextYear: 'Neste år', langLabel: 'Språk',
    xmas: 'Julaften', nye: 'Nyttårsaften', ewed: 'Onsdag før påske',
    presetAll: 'Alle helger fri', presetEvery: 'Annenhver helg', presetReset: 'Nullstill',
    squeezedDay: 'Inneklemt dag', workday: 'Arbeidsdag', weekend: 'Helg', shiftOff: 'Fri i turnus', shiftWork: ' (jobb i turnus)',
    work: 'Jobb', off: 'Fri',
    months: ['Januar', 'Februar', 'Mars', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Desember'],
    monthsShort: ['jan', 'feb', 'mar', 'apr', 'mai', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'des'],
    weekdaysShort: ['søn', 'man', 'tir', 'ons', 'tor', 'fre', 'lør'],
    footer: 'Kildekode på',
    icsSqueezed: 'Inneklemt', icsLongWeekend: 'Langhelg',
    calTitle: 'Legg til i kalenderen',
    calIntro: 'Få dagene rett inn i Google Kalender, Apple Kalender eller Outlook.',
    calInclude: 'Ta med:', calSq: 'Inneklemte dager', calHol: 'Helligdager', calLw: 'Langhelger',
    calDlTitle: 'Last ned', calDlNote: 'Bruker alle innstillingene dine, også turnus og egne fridager. Filen endrer seg ikke, så last ned på nytt hvis du endrer noe.',
    calSubTitle: 'Abonner', calCopy: 'Kopier lenke', calCopied: 'Kopiert', calOther: 'Apple Kalender og andre',
    calNothing: 'Velg minst én ting å ta med.',
    and: ' og ',
  },
  en: {
    brand: 'Bridge days',
    navOpp: 'Opportunities', lw: 'Long weekends', navCal: 'Calendar', navExport: 'Add to calendar',
    h1: 'Bridge days in',
    intro: 'Find the workdays squeezed between weekends and public holidays, and see how little leave it takes to get long breaks.',
    q: 'What counts as a bridge day for you?', qSub: 'Number of workdays between two days off',
    alsoOff: 'Also off on:',
    shiftCheck: 'I work shifts', shiftTitle: 'Your shift pattern',
    shiftIntro: 'Tap a day to switch between work and off. The pattern repeats from the start date, and bridge days are calculated from it instead of regular weekends.',
    shiftLen: 'Rotation length', shiftStart: 'Week 1 of the rotation starts', shiftHol: 'I have public holidays off',
    quick: 'Quick set:', saved: 'Saved on this device',
    days7: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    daysLong: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    cal8: ['W', 'M', 'T', 'W', 'T', 'F', 'S', 'S'],
    allOpp: 'All opportunities',
    none: 'No bridge days with this setting. Try a higher number.',
    lwSub: 'Weeks ending in a long weekend – Friday or the following Monday is off',
    week: 'Week', noLw: 'No long weekends this year.', whole: 'All of',
    legSq: 'Bridge day', legHol: 'Public holiday', legLw: 'Long-weekend week', legWeekend: 'Weekend', legShiftOff: 'Off (shift)',
    prevYear: 'Previous year', nextYear: 'Next year', langLabel: 'Language',
    xmas: 'Christmas Eve', nye: "New Year's Eve", ewed: 'Wednesday before Easter',
    presetAll: 'All weekends off', presetEvery: 'Every other weekend', presetReset: 'Reset',
    squeezedDay: 'Bridge day', workday: 'Workday', weekend: 'Weekend', shiftOff: 'Off (shift)', shiftWork: ' (work shift)',
    work: 'Work', off: 'Off',
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    monthsShort: ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'],
    weekdaysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    footer: 'Source code on',
    icsSqueezed: 'Bridge day', icsLongWeekend: 'Long weekend',
    calTitle: 'Add to your calendar',
    calIntro: 'Get the days straight into Google Calendar, Apple Calendar or Outlook.',
    calInclude: 'Include:', calSq: 'Bridge days', calHol: 'Public holidays', calLw: 'Long weekends',
    calDlTitle: 'Download', calDlNote: "Uses all your settings, shift pattern and extra days off included. The file doesn't change, so download it again if you change anything.",
    calSubTitle: 'Subscribe', calCopy: 'Copy link', calCopied: 'Copied', calOther: 'Apple Calendar and others',
    calNothing: 'Pick at least one thing to include.',
    and: ' and ',
  },
};

export function makeT(lang) {
  const en = lang === 'en';
  const S = STRINGS[en ? 'en' : 'no'];
  const MonCap = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const plural = (k, one, many) => k + (k === 1 ? one : many);

  const fmt = (n, withMonth = true) => {
    const p = parts(n);
    if (en) return `${S.weekdaysShort[p.w]} ${p.d}${withMonth ? ' ' + MonCap[p.m] : ''}`;
    return `${S.weekdaysShort[p.w]} ${p.d}.${withMonth ? ' ' + S.monthsShort[p.m] : ''}`;
  };
  const range = (a, b) => {
    if (a === b) return fmt(a);
    return fmt(a, parts(a).m !== parts(b).m) + ' – ' + fmt(b);
  };
  const holiday = (key) => HOLIDAYS[key][en ? 1 : 0];
  // "Grunnlovsdag og kristi himmelfart" / "Constitution Day and Ascension Day"
  const holidayList = (keys, sep = S.and) =>
    keys.map((k, i) => (i === 0 || en || sep !== S.and ? holiday(k) : holiday(k).toLowerCase())).join(sep);

  return {
    ...S,
    lang: en ? 'en' : 'no',
    fmt,
    range,
    holiday,
    holidayList,
    daysOfLeave: (k) => (en ? plural(k, ' day of leave', ' days of leave') : plural(k, ' feriedag', ' feriedager')),
    daysOff: (k) => k + (en ? ' days off' : ' dager fri'),
    calDlButton: (y) => (en ? `Download ${y} (.ics)` : `Last ned ${y} (.ics)`),
    calName: (n) => (en ? `Bridge days (${n} ${n === 1 ? 'day' : 'days'})` : `Inneklemte dager (${n} ${n === 1 ? 'dag' : 'dager'})`),
    calSubNote: (n, hol, custom) =>
      (en
        ? `Updates by itself every year. Uses your choice of ${n} ${n === 1 ? 'day' : 'days'}${hol ? ', with public holidays' : ''}, and regular weekends.`
        : `Oppdateres av seg selv, år etter år. Bruker valget ditt på ${n} ${n === 1 ? 'dag' : 'dager'}${hol ? ', med helligdager' : ''}, og vanlige helger.`) +
      (custom ? (en ? ' Shift patterns and extra days off are only in the download.' : ' Turnus og egne fridager kommer bare med i nedlastingen.') : ''),
    offSpan: (a, b) => (en ? 'Off ' : 'Fri ') + fmt(a) + ' – ' + fmt(b),
    offRange: (a, b) => (en ? 'Off ' : 'Fri ') + range(a, b),
    optSub: (v) => (en ? (v === 1 ? 'day' : 'days') : v === 1 ? 'dag' : 'dager'),
    explain: (n) =>
      n === 1
        ? en ? 'Only single days squeezed between two days off.' : 'Bare enkeltdager klemt mellom to fridager.'
        : en ? `Up to ${n} workdays between days off count as bridge days.` : `Opptil ${n} arbeidsdager mellom fridager regnes som inneklemt.`,
    summary: (count, days) =>
      (en ? plural(count, ' opportunity', ' opportunities') : plural(count, ' mulighet', ' muligheter')) +
      ' · ' + days + (en ? ' days of leave' : ' feriedager'),
    lwSummary: (k) => (en ? plural(k, ' long weekend', ' long weekends') : plural(k, ' langhelg', ' langhelger')),
    next: (diff) =>
      diff <= 0
        ? en ? 'Next · now' : 'Neste · nå'
        : (en ? 'Next · in ' : 'Neste · om ') + diff + (en ? (diff === 1 ? ' day' : ' days') : diff === 1 ? ' dag' : ' dager'),
    weeks: (v) => v + (en ? (v === 1 ? ' week' : ' weeks') : v === 1 ? ' uke' : ' uker'),
    shiftSummary: (offCount, cycle, len) =>
      offCount + (en ? ' of ' : ' av ') + cycle + (en ? ' days off · repeats ' : ' dager fri · gjentas ') +
      (len === 1 ? (en ? 'every week' : 'hver uke') : en ? `every ${len} weeks` : `hver ${len}. uke`),
    shiftStartInfo: (n, wk) => (en ? 'Monday ' : 'Mandag ') + fmt(n).replace(/^\S+ /, '') + (en ? ' · calendar week ' : ' · kalenderuke ') + wk,
  };
}
