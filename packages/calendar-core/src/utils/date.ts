import { HDate, gematriya } from '@hebcal/core';
import { DateTime } from 'luxon';
import { WEEKDAYS, translateHebrewMonth } from '@luach/i18n';
import type { GregorianDateInfo, HebrewDateInfo } from '../types/index.js';

const PT_MONTHS = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
];

export function parseIsoDateInZone(isoDate: string, timezone: string): DateTime {
  const [y, m, d] = isoDate.split('-').map(Number);
  return DateTime.fromObject({ year: y, month: m, day: d, hour: 12, minute: 0, second: 0 }, { zone: timezone });
}

export function getTodayIsoDate(timezone: string, now: Date = new Date()): string {
  return DateTime.fromJSDate(now, { zone: timezone }).toISODate() ?? '2026-01-01';
}

export function toLocalJsDate(isoDate: string): Date {
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(y, m - 1, d, 12, 0, 0);
}

export function addDaysIso(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = DateTime.utc(y, m, d).plus({ days });
  return dt.toISODate() ?? isoDate;
}

export function buildGregorianDateInfo(isoDate: string, timezone: string): GregorianDateInfo {
  const dt = parseIsoDateInZone(isoDate, timezone);
  // Luxon weekday: 1 (Mon) .. 7 (Sun). Convert to 0 (Sun) .. 6 (Sat)
  const dayOfWeek = dt.weekday === 7 ? 0 : dt.weekday;
  const weekdayInfo = WEEKDAYS[dayOfWeek];
  const monthPt = PT_MONTHS[dt.month - 1];

  return {
    isoDate,
    year: dt.year,
    month: dt.month,
    day: dt.day,
    dayOfWeek,
    weekdayPt: weekdayInfo.pt,
    weekdayShortPt: weekdayInfo.shortPt,
    weekdayHe: weekdayInfo.he,
    formattedPt: `${weekdayInfo.pt}, ${dt.day} de ${monthPt} de ${dt.year}`,
  };
}

export function buildHebrewDateInfo(hd: HDate): HebrewDateInfo {
  const monthNameEn = hd.getMonthName();
  const translated = translateHebrewMonth(monthNameEn);
  const day = hd.getDate();
  const year = hd.getFullYear();
  const dayGematriaHe = gematriya(day);

  return {
    day,
    month: hd.getMonth(),
    monthNameEn,
    monthNamePt: translated.pt,
    monthNameHe: translated.he,
    year,
    isLeapYear: hd.isLeapYear(),
    formattedPt: `${day} de ${translated.pt} de ${year}`,
    formattedHe: hd.renderGematriya(),
    shortHe: `${dayGematriaHe} ${translated.he}`,
    dayGematriaHe,
  };
}

export function getPtMonthName(month1To12: number): string {
  const name = PT_MONTHS[month1To12 - 1] ?? '';
  return name ? name.charAt(0).toUpperCase() + name.slice(1) : '';
}

export function formatTimeInZone(dt: DateTime | null | undefined, timezone: string): {
  iso: string | null;
  hhmm: string | null;
  epochMs: number | null;
} {
  if (!dt || !dt.isValid) {
    return { iso: null, hhmm: null, epochMs: null };
  }
  const zoned = dt.setZone(timezone);
  return {
    iso: zoned.toISO(),
    hhmm: zoned.toFormat('HH:mm'),
    epochMs: zoned.toMillis(),
  };
}
