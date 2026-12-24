import { HDate, getSedra, months } from '@hebcal/core';
import { DateTime as KzDateTime, JewishCalendar } from 'kosher-zmanim';
import { translateParasha } from '@luach/i18n';
import type {
  DailyLuach,
  DateConversionResult,
  LuachSettings,
  MonthlyCalendar,
  MonthlyDayCell,
  ShabbatOrYomTovWindow,
} from './types/index.js';
import { DEFAULT_CITY } from './locations/cities.js';
import {
  addDaysIso,
  buildGregorianDateInfo,
  buildHebrewDateInfo,
  getPtMonthName,
  toLocalJsDate,
} from './utils/date.js';
import { calculateZmanimForDate } from './zmanim/calculator.js';
import { getEventsForDate } from './calendar/events.js';
import { computeLiturgicalNotices } from './chabad/liturgy.js';
import { computeDailyStudies } from './studies/dailyStudies.js';
import { computeMoonPhase } from './calendar/moon.js';

export * from './types/index.js';
export * from './locations/cities.js';
export { getTodayIsoDate } from './utils/date.js';
export { computeMoonPhase } from './calendar/moon.js';
export {
  getHolidaysForHebrewYear,
  getHolidaysForHebrewYearWithSettings,
} from './calendar/holidays.js';

export function getDefaultSettings(): LuachSettings {
  return {
    minhag: 'chabad',
    location: { ...DEFAULT_CITY },
    israelMode: 'auto',
    zmanimOpinion: 'baalHatanya',
    showOpinionComparison: false,
    customCandleLightingMins: null,
    showRabbeinuTam: false,
  };
}

export function getEffectiveInIsrael(settings: LuachSettings): boolean {
  if (settings.israelMode === 'israel') return true;
  if (settings.israelMode === 'diaspora') return false;
  return settings.location.inIsrael;
}

function makeJewishCalendar(isoDate: string, timezone: string, inIsrael: boolean): JewishCalendar {
  const [y, m, d] = isoDate.split('-').map(Number);
  const jc = new JewishCalendar(
    KzDateTime.fromObject({ year: y, month: m, day: d }, { zone: timezone }),
  );
  jc.setInIsrael(inIsrael);
  return jc;
}

function getParashaForShabbat(hd: HDate, inIsrael: boolean): { pt: string | null; he: string | null } {
  const shabbatHd = hd.onOrAfter(6);
  const sedra = getSedra(shabbatHd.getFullYear(), inIsrael);
  const lookup = sedra.lookup(shabbatHd);
  if (lookup.chag || lookup.parsha.length === 0) {
    return { pt: null, he: null };
  }
  const translated = translateParasha(lookup.parsha.join('-'));
  return { pt: translated.pt, he: translated.he };
}

function computeShabbatWindow(
  isoDate: string,
  hd: HDate,
  settings: LuachSettings,
  inIsrael: boolean,
): ShabbatOrYomTovWindow {
  const tz = settings.location.timezone;
  const jcToday = makeJewishCalendar(isoDate, tz, inIsrael);
  const parasha = getParashaForShabbat(hd, inIsrael);

  const isShabatToday = hd.getDay() === 6;
  const isYomTovToday = jcToday.isYomTovAssurBemelacha();
  const isErevShabatOrYomTov = jcToday.hasCandleLighting();

  // Encontrar o próximo dia de acendimento de velas (hoje ou nos próximos 6 dias)
  let candleDateIso: string | null = null;
  let candleLabelPt: string | null = null;
  for (let offset = 0; offset <= 6; offset++) {
    const candidateIso = addDaysIso(isoDate, offset);
    const jcCand = makeJewishCalendar(candidateIso, tz, inIsrael);
    if (jcCand.hasCandleLighting()) {
      candleDateIso = candidateIso;
      const candDate = buildGregorianDateInfo(candidateIso, tz);
      candleLabelPt =
        offset === 0
          ? 'Hoje'
          : offset === 1
            ? 'Amanhã'
            : `${candDate.weekdayShortPt}, ${String(candDate.day).padStart(2, '0')}/${String(candDate.month).padStart(2, '0')}`;
      break;
    }
  }

  // Encontrar o dia de saída (Havdalá) correspondente
  let havdalahDateIso: string | null = null;
  const searchStart = candleDateIso ?? isoDate;
  for (let offset = 0; offset <= 7; offset++) {
    const candidateIso = addDaysIso(searchStart, offset);
    const jcCand = makeJewishCalendar(candidateIso, tz, inIsrael);
    if (jcCand.isAssurBemelacha() && jcCand.isTonightMutarBemelacha()) {
      havdalahDateIso = candidateIso;
      break;
    }
  }

  const candleCalc = candleDateIso
    ? calculateZmanimForDate(candleDateIso, settings, {
        hasCandleLighting: true,
        hasShabatOrYomTovExit: false,
      })
    : null;

  const havdalahCalc = havdalahDateIso
    ? calculateZmanimForDate(havdalahDateIso, settings, {
        hasCandleLighting: false,
        hasShabatOrYomTovExit: true,
      })
    : null;

  return {
    parashaPt: parasha.pt,
    parashaHe: parasha.he,
    candleLightingIso: candleCalc?.candleLighting.iso ?? null,
    candleLightingTime: candleCalc?.candleLighting.hhmm ?? null,
    candleLightingDateIso: candleDateIso,
    candleLightingLabelPt: candleLabelPt,
    havdalahIso: havdalahCalc?.tzeitShabat.iso ?? null,
    havdalahTime: havdalahCalc?.tzeitShabat.hhmm ?? null,
    havdalahDateIso,
    havdalahRabbeinuTamTime: havdalahCalc?.rabbeinuTam.hhmm ?? null,
    isShabatToday,
    isYomTovToday,
    isErevShabatOrYomTov,
  };
}

export function getDailyLuach(isoDate: string, settings: LuachSettings): DailyLuach {
  const effectiveInIsrael = getEffectiveInIsrael(settings);
  const tz = settings.location.timezone;
  const gregorian = buildGregorianDateInfo(isoDate, tz);
  const hd = new HDate(toLocalJsDate(isoDate));
  const hebrew = buildHebrewDateInfo(hd);
  const nextHebrewDate = buildHebrewDateInfo(hd.next());

  const jcToday = makeJewishCalendar(isoDate, tz, effectiveInIsrael);
  const hasCandleLighting = jcToday.hasCandleLighting();
  const hasShabatOrYomTovExit = jcToday.isAssurBemelacha() && jcToday.isTonightMutarBemelacha();

  const zmanimCalc = calculateZmanimForDate(isoDate, settings, {
    hasCandleLighting,
    hasShabatOrYomTovExit,
  });

  const includeChabad = settings.minhag === 'chabad';
  const events = getEventsForDate(hd, effectiveInIsrael, includeChabad);
  const liturgical = computeLiturgicalNotices(hd, isoDate, tz, effectiveInIsrael);
  const studies = computeDailyStudies(hd, isoDate, effectiveInIsrael);
  const shabat = computeShabbatWindow(isoDate, hd, settings, effectiveInIsrael);
  const moon = computeMoonPhase(isoDate, tz);

  const candleLightingMinsUsed =
    settings.customCandleLightingMins ?? settings.location.defaultCandleLightingMins;

  return {
    version: '1',
    gregorian,
    hebrew,
    nextHebrewDate,
    effectiveInIsrael,
    location: settings.location,
    opinionUsed: settings.zmanimOpinion,
    candleLightingMinsUsed,
    moon,
    shabat,
    events,
    liturgical,
    zmanim: zmanimCalc.items,
    studies,
    sunsetEpochMs: zmanimCalc.sunsetEpochMs,
  };
}

export function getMonthlyCalendar(
  year: number,
  month: number,
  settings: LuachSettings,
): MonthlyCalendar {
  const effectiveInIsrael = getEffectiveInIsrael(settings);
  const includeChabad = settings.minhag === 'chabad';

  const firstOfMonth = new Date(year, month - 1, 1, 12, 0, 0);
  const startDow = firstOfMonth.getDay(); // 0 (Sun) .. 6 (Sat)
  const daysInGregMonth = new Date(year, month, 0).getDate();
  const totalCells = Math.ceil((startDow + daysInGregMonth) / 7) * 7;

  const firstIso = `${year}-${String(month).padStart(2, '0')}-01`;
  const gridStartIso = addDaysIso(firstIso, -startDow);

  const days: MonthlyDayCell[] = [];
  const hebrewMonthsPtSet = new Set<string>();
  const hebrewMonthsHeSet = new Set<string>();

  for (let i = 0; i < totalCells; i++) {
    const cellIso = addDaysIso(gridStartIso, i);
    const [cy, cm, cd] = cellIso.split('-').map(Number);
    const isCurrentMonth = cm === month && cy === year;
    const jsDate = toLocalJsDate(cellIso);
    const hd = new HDate(jsDate);
    const hebrew = buildHebrewDateInfo(hd);
    const dow = hd.getDay();

    if (isCurrentMonth) {
      hebrewMonthsPtSet.add(`${hebrew.monthNamePt} ${hebrew.year}`);
      hebrewMonthsHeSet.add(hebrew.monthNameHe);
    }

    const events = getEventsForDate(hd, effectiveInIsrael, includeChabad);
    const parasha = dow === 6 ? getParashaForShabbat(hd, effectiveInIsrael) : { pt: null, he: null };
    const moon = computeMoonPhase(cellIso, settings.location.timezone);

    const isYomTov = events.some((e) => e.category === 'yomTov');
    const isRoshChodesh = events.some((e) => e.category === 'roshChodesh');
    const isFast = events.some((e) => e.category === 'fast');
    const hasChabadEvent = events.some((e) => e.category === 'chabad');

    const badges = events.slice(0, 2).map((e) => ({
      labelPt: e.titlePt,
      category: e.category,
    }));

    days.push({
      isoDate: cellIso,
      gregorianDay: cd,
      isCurrentMonth,
      dayOfWeek: dow,
      hebrewDay: hebrew.day,
      hebrewDayGematriaHe: hebrew.dayGematriaHe,
      hebrewMonthPt: hebrew.monthNamePt,
      hebrewMonthHe: hebrew.monthNameHe,
      isShabat: dow === 6,
      isYomTov,
      isRoshChodesh,
      isFast,
      hasChabadEvent,
      parashaPt: parasha.pt,
      moon,
      badges,
    });
  }

  return {
    year,
    month,
    monthNamePt: getPtMonthName(month),
    hebrewMonthsSpanPt: Array.from(hebrewMonthsPtSet).join(' – '),
    hebrewMonthsSpanHe: Array.from(hebrewMonthsHeSet).join(' – '),
    days,
  };
}

export function convertGregorianToHebrew(
  isoDate: string,
  afterSunset: boolean,
  inIsrael: boolean,
  timezone: string = DEFAULT_CITY.timezone,
): DateConversionResult {
  const baseHd = new HDate(toLocalJsDate(isoDate));
  const targetHd = afterSunset ? baseHd.next() : baseHd;
  const gregorian = buildGregorianDateInfo(isoDate, timezone);
  const hebrew = buildHebrewDateInfo(targetHd);
  const events = getEventsForDate(targetHd, inIsrael, true);
  const parasha = getParashaForShabbat(targetHd, inIsrael);

  return {
    gregorian,
    hebrew,
    afterSunsetApplied: afterSunset,
    events,
    parashaPt: parasha.pt,
    parashaHe: parasha.he,
  };
}

export function convertHebrewToGregorian(
  year: number,
  month: number,
  day: number,
  inIsrael: boolean,
  timezone: string = DEFAULT_CITY.timezone,
): DateConversionResult {
  const isLeap = HDate.isLeapYear(year);
  const safeMonth = !isLeap && month === months.ADAR_II ? months.ADAR_I : month;
  const maxDays = HDate.daysInMonth(safeMonth, year);
  const safeDay = Math.min(Math.max(1, day), maxDays);

  const hd = new HDate(safeDay, safeMonth, year);
  const gDate = hd.greg();
  const isoDate = `${gDate.getFullYear()}-${String(gDate.getMonth() + 1).padStart(2, '0')}-${String(gDate.getDate()).padStart(2, '0')}`;

  const gregorian = buildGregorianDateInfo(isoDate, timezone);
  const hebrew = buildHebrewDateInfo(hd);
  const events = getEventsForDate(hd, inIsrael, true);
  const parasha = getParashaForShabbat(hd, inIsrael);

  return {
    gregorian,
    hebrew,
    afterSunsetApplied: false,
    events,
    parashaPt: parasha.pt,
    parashaHe: parasha.he,
  };
}

export function getHebrewMonthsForYear(year: number): Array<{
  month: number;
  namePt: string;
  nameHe: string;
  daysInMonth: number;
}> {
  const isLeap = HDate.isLeapYear(year);
  const orderedMonths = isLeap
    ? [
        months.TISHREI,
        months.CHESHVAN,
        months.KISLEV,
        months.TEVET,
        months.SHVAT,
        months.ADAR_I,
        months.ADAR_II,
        months.NISAN,
        months.IYYAR,
        months.SIVAN,
        months.TAMUZ,
        months.AV,
        months.ELUL,
      ]
    : [
        months.TISHREI,
        months.CHESHVAN,
        months.KISLEV,
        months.TEVET,
        months.SHVAT,
        months.ADAR_I,
        months.NISAN,
        months.IYYAR,
        months.SIVAN,
        months.TAMUZ,
        months.AV,
        months.ELUL,
      ];

  return orderedMonths.map((m) => {
    const hd = new HDate(1, m, year);
    const info = buildHebrewDateInfo(hd);
    return {
      month: m,
      namePt: info.monthNamePt,
      nameHe: info.monthNameHe,
      daysInMonth: HDate.daysInMonth(m, year),
    };
  });
}
