export type MinhagProfile = 'chabad' | 'ashkenaz' | 'sefarad';

export type ZmanimOpinion = 'baalHatanya' | 'gra' | 'mga';

export type IsraelMode = 'auto' | 'israel' | 'diaspora';

export interface BilingualText {
  pt: string;
  he: string;
}

export interface CityPreset {
  id: string;
  name: string;
  stateOrRegion?: string;
  country: string;
  latitude: number;
  longitude: number;
  elevation: number;
  timezone: string; // IANA timezone identifier (e.g. America/Sao_Paulo)
  inIsrael: boolean;
  defaultCandleLightingMins: number;
}

export interface LocationConfig {
  id?: string;
  name: string;
  country?: string;
  latitude: number;
  longitude: number;
  elevation: number; // Note: Baal HaTanya uses 0m (sea level) by default
  timezone: string;
  inIsrael: boolean;
  defaultCandleLightingMins: number;
  isGps?: boolean;
}

export interface LuachSettings {
  minhag: MinhagProfile;
  location: LocationConfig;
  israelMode: IsraelMode;
  zmanimOpinion: ZmanimOpinion;
  showOpinionComparison: boolean;
  customCandleLightingMins: number | null; // null = use city default
  showRabbeinuTam: boolean;
}

export interface HebrewDateInfo {
  day: number;
  month: number; // Hebcal month number (1 = Nisan ... 7 = Tishrei ... 13 = Adar II)
  monthNameEn: string;
  monthNamePt: string;
  monthNameHe: string;
  year: number;
  isLeapYear: boolean;
  formattedPt: string; // e.g. "13 de Tevet de 5787"
  formattedHe: string; // e.g. "י״ג טֵבֵת תשפ״ז"
  shortHe: string; // e.g. "י״ג טבת"
  dayGematriaHe: string; // e.g. "י״ג"
}

export interface GregorianDateInfo {
  isoDate: string; // YYYY-MM-DD in location timezone
  year: number;
  month: number; // 1-12
  day: number; // 1-31
  dayOfWeek: number; // 0 (Sun) - 6 (Sat)
  weekdayPt: string;
  weekdayShortPt: string;
  weekdayHe: string;
  formattedPt: string; // e.g. "Quarta-feira, 23 de dezembro de 2026"
}

export interface ZmanItem {
  id:
    | 'alot'
    | 'misheyakir'
    | 'netz'
    | 'sofZmanShma'
    | 'sofZmanTfila'
    | 'chatzot'
    | 'minchaGedola'
    | 'minchaKetana'
    | 'plagHaMincha'
    | 'candleLighting'
    | 'shkia'
    | 'tzeit'
    | 'tzeitShabat'
    | 'rabbeinuTam'
    | 'chatzotHaLaila';
  labelPt: string;
  labelHe: string;
  descriptionPt: string;
  isoTimestamp: string | null; // ISO-8601 with timezone offset
  formattedTime: string | null; // HH:mm in location timezone
  epochMs: number | null;
  isHighlight?: boolean;
  comparison?: {
    baalHatanya?: string | null;
    gra?: string | null;
    mga?: string | null;
  };
}

export interface ShabbatOrYomTovWindow {
  parashaPt: string | null;
  parashaHe: string | null;
  candleLightingIso: string | null;
  candleLightingTime: string | null;
  candleLightingDateIso: string | null;
  candleLightingLabelPt: string | null;
  havdalahIso: string | null;
  havdalahTime: string | null;
  havdalahDateIso: string | null;
  havdalahRabbeinuTamTime: string | null;
  isShabatToday: boolean;
  isYomTovToday: boolean;
  isErevShabatOrYomTov: boolean;
}

export interface TachanunNotice {
  morning: 'say' | 'omit';
  mincha: 'say' | 'omit';
  reasonPt?: string;
  minchaReasonPt?: string;
}

export interface BirkatHaLevanaNotice {
  isActive: boolean;
  windowStartIso: string | null;
  windowEndIso: string | null;
  windowStartFormattedPt: string | null;
  windowEndFormattedPt: string | null;
  notePt?: string;
}

export interface OmerNotice {
  dayCount: number; // 1..49 (during daytime)
  nightCount?: number; // evening count after tzeit
  labelPt: string;
  labelHe: string;
  weeksAndDaysPt: string;
}

export interface MoladNotice {
  upcomingMonthPt: string;
  upcomingMonthHe: string;
  weekdayPt: string;
  formattedTimePt: string; // e.g. "14h32 e 11 chalakim"
  chalakim: number;
}

export interface SpecialEventItem {
  id: string;
  category: 'yomTov' | 'roshChodesh' | 'fast' | 'minorHoliday' | 'chabad' | 'specialShabat';
  titlePt: string;
  titleHe: string;
  descriptionPt?: string;
  omitsTachanun?: boolean;
}

export interface LiturgicalNotices {
  tachanun: TachanunNotice;
  hallel: 'none' | 'half' | 'full';
  yaaleVeYavo: boolean;
  yaaleVeYavoReasonPt?: string;
  alHaNissim: 'none' | 'chanuka' | 'purim';
  geshemOrTal: 'mashivHaRuach' | 'moridHaTal';
  geshemOrTalTransitionPt?: string;
  talUMatar: 'vetenTalUMatar' | 'vetenBeracha';
  talUMatarTransitionPt?: string;
  birkatHaLevana: BirkatHaLevanaNotice;
  omer: OmerNotice | null;
  molad: MoladNotice | null;
  isShabatMevarechim: boolean;
  specialNotesPt: string[];
}

export interface DailyStudyItem {
  id: 'chumash' | 'tehillim' | 'tanya' | 'hayomYom' | 'rambam3' | 'rambam1' | 'seferHaMitzvot';
  group: 'chitas' | 'hayomYom' | 'rambam';
  titlePt: string;
  titleHe: string;
  portionPt: string;
  portionHe?: string;
  links: Array<{
    label: string;
    url: string;
  }>;
}

export type MoonPhaseId =
  | 'new'
  | 'waxingCrescent'
  | 'firstQuarter'
  | 'waxingGibbous'
  | 'full'
  | 'waningGibbous'
  | 'lastQuarter'
  | 'waningCrescent';

export interface MoonPhaseInfo {
  phase: MoonPhaseId;
  /** Fração do ciclo lunar [0..1): 0 = Lua Nova, 0.25 = Quarto Crescente, 0.5 = Lua Cheia, 0.75 = Quarto Minguante */
  phaseAngle: number;
  /** Percentual iluminado do disco lunar (0..100) */
  illuminationPct: number;
  /** Idade aproximada da lua em dias (0..29.53) */
  lunarAgeDays: number;
  labelPt: string;
  labelHe: string;
  /** Verdadeiro quando uma das 4 fases principais ocorre nesta data civil */
  isMajorPhase: boolean;
  majorPhaseId: 'new' | 'firstQuarter' | 'full' | 'lastQuarter' | null;
  majorPhaseLabelPt: string | null;
}

export interface DailyLuach {
  version: '1';
  gregorian: GregorianDateInfo;
  hebrew: HebrewDateInfo;
  nextHebrewDate: HebrewDateInfo; // Used cleanly for after-sunset (pós-Shkiá) banner
  effectiveInIsrael: boolean;
  location: LocationConfig;
  opinionUsed: ZmanimOpinion;
  candleLightingMinsUsed: number;
  moon: MoonPhaseInfo;
  shabat: ShabbatOrYomTovWindow;
  events: SpecialEventItem[];
  liturgical: LiturgicalNotices;
  zmanim: ZmanItem[];
  studies: DailyStudyItem[];
  sunsetEpochMs: number | null;
}

export interface MonthlyDayCell {
  isoDate: string;
  gregorianDay: number;
  isCurrentMonth: boolean;
  dayOfWeek: number;
  hebrewDay: number;
  hebrewDayGematriaHe: string;
  hebrewMonthPt: string;
  hebrewMonthHe: string;
  isShabat: boolean;
  isYomTov: boolean;
  isRoshChodesh: boolean;
  isFast: boolean;
  hasChabadEvent: boolean;
  parashaPt: string | null;
  moon: MoonPhaseInfo;
  badges: Array<{
    labelPt: string;
    category: SpecialEventItem['category'];
  }>;
}

export interface MonthlyCalendar {
  year: number;
  month: number; // 1-12
  monthNamePt: string;
  hebrewMonthsSpanPt: string;
  hebrewMonthsSpanHe: string;
  days: MonthlyDayCell[];
}

export interface DateConversionResult {
  gregorian: GregorianDateInfo;
  hebrew: HebrewDateInfo;
  afterSunsetApplied: boolean;
  events: SpecialEventItem[];
  parashaPt: string | null;
  parashaHe: string | null;
}

export type HolidayFilterCategory = 'yomTov' | 'minorHoliday' | 'fast' | 'roshChodesh' | 'chabad';

export interface YearlyHolidayItem {
  id: string;
  category: HolidayFilterCategory;
  titlePt: string;
  titleHe: string;
  descriptionPt?: string;
  startIsoDate: string; // YYYY-MM-DD (primeiro dia civil do feriado)
  endIsoDate: string; // YYYY-MM-DD (último dia civil)
  startsPreviousEvening: boolean; // true para feriados que iniciam ao pôr do sol da véspera
  gregorianRangePt: string; // ex.: "22–29 de abr de 2027" ou "15 de mar de 2027"
  hebrewRangePt: string; // ex.: "15–22 de Nissan de 5787"
  hebrewRangeHe: string;
  isMultiDay: boolean;
}

export interface YearlyHolidaysResult {
  hebrewYear: number;
  isLeapYear: boolean;
  effectiveInIsrael: boolean;
  gregorianSpanPt: string; // ex.: "2026–2027"
  items: YearlyHolidayItem[];
}
