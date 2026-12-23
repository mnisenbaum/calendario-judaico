import { Event, HDate, HebrewCalendar, flags, months } from '@hebcal/core';
import { translateHebrewMonth } from '@luach/i18n';
import type { SpecialEventItem } from '../types/index.js';
import { getChabadSpecialDays } from '../chabad/specialDays.js';

const HOLIDAY_TRANSLATIONS_PT: Record<string, string> = {
  'Erev Rosh Hashana': 'Véspera de Rosh Hashaná',
  'Rosh Hashana': 'Rosh Hashaná',
  'Rosh Hashana II': 'Rosh Hashaná — 2º dia',
  'Tzom Gedaliah': 'Jejum de Guedaliá',
  'Erev Yom Kippur': 'Véspera de Yom Kipur',
  'Yom Kippur': 'Yom Kipur',
  'Erev Sukkot': 'Véspera de Sucot',
  'Sukkot I': 'Sucot — 1º dia',
  'Sukkot II': 'Sucot — 2º dia',
  'Sukkot II (CH\'\'M)': 'Sucot — 2º dia (Chol HaMoed)',
  'Sukkot III (CH\'\'M)': 'Sucot — 3º dia (Chol HaMoed)',
  'Sukkot IV (CH\'\'M)': 'Sucot — 4º dia (Chol HaMoed)',
  'Sukkot V (CH\'\'M)': 'Sucot — 5º dia (Chol HaMoed)',
  'Sukkot VI (CH\'\'M)': 'Sucot — 6º dia (Chol HaMoed)',
  'Sukkot VII (Hoshana Raba)': 'Hoshaná Rabá (7º dia de Sucot)',
  'Shmini Atzeret': 'Shmini Atzeret',
  'Simchat Torah': 'Simchat Torá',
  'Chanukah: 1 Candle': 'Chanucá — 1ª vela (à noite)',
  'Chanukah: 2 Candles': 'Chanucá — 1º dia (2ª vela à noite)',
  'Chanukah: 3 Candles': 'Chanucá — 2º dia (3ª vela à noite)',
  'Chanukah: 4 Candles': 'Chanucá — 3º dia (4ª vela à noite)',
  'Chanukah: 5 Candles': 'Chanucá — 4º dia (5ª vela à noite)',
  'Chanukah: 6 Candles': 'Chanucá — 5º dia (6ª vela à noite)',
  'Chanukah: 7 Candles': 'Chanucá — 6º dia (7ª vela à noite)',
  'Chanukah: 8 Candles': 'Chanucá — 7º dia (8ª vela à noite)',
  'Chanukah: 8th Day': 'Zot Chanucá — 8º dia',
  "Asara B'Tevet": '10 de Tevet (Jejum)',
  'Tu BiShvat': 'Tu BiShvat (Ano Novo das Árvores)',
  'Purim Katan': 'Purim Katan',
  'Shushan Purim Katan': 'Shushan Purim Katan',
  'Ta\'anit Esther': 'Jejum de Ester',
  'Erev Purim': 'Véspera de Purim',
  Purim: 'Purim',
  'Shushan Purim': 'Shushan Purim',
  'Ta\'anit Bechorot': 'Jejum dos Primogênitos',
  'Erev Pesach': 'Véspera de Pesach',
  'Pesach I': 'Pesach — 1º dia',
  'Pesach II': 'Pesach — 2º dia',
  'Pesach II (CH\'\'M)': 'Pesach — 2º dia (Chol HaMoed)',
  'Pesach III (CH\'\'M)': 'Pesach — 3º dia (Chol HaMoed)',
  'Pesach IV (CH\'\'M)': 'Pesach — 4º dia (Chol HaMoed)',
  'Pesach V (CH\'\'M)': 'Pesach — 5º dia (Chol HaMoed)',
  'Pesach VI (CH\'\'M)': 'Pesach — 6º dia (Chol HaMoed)',
  'Pesach VII': 'Pesach — 7º dia',
  'Pesach VIII': 'Pesach — 8º dia (Acharon shel Pesach)',
  'Pesach Sheni': 'Pesach Sheni',
  'Lag BaOmer': 'Lag BaOmer',
  'Erev Shavuot': 'Véspera de Shavuot',
  'Shavuot I': 'Shavuot — 1º dia',
  'Shavuot II': 'Shavuot — 2º dia',
  Shavuot: 'Shavuot',
  'Tzom Tammuz': 'Jejum de 17 de Tamuz',
  "Erev Tish'a B'Av": 'Véspera de Tishá BeAv',
  "Tish'a B'Av": 'Tishá BeAv (Jejum)',
  "Tish'a B'Av (observed)": 'Tishá BeAv (adiado)',
  "Tu B'Av": 'Tu BeAv (15 de Av)',
  'Shabbat Shekalim': 'Shabat Shekalim',
  'Shabbat Zachor': 'Shabat Zachor',
  'Shabbat Parah': 'Shabat Pará',
  'Shabbat HaChodesh': 'Shabat HaChodesh',
  'Shabbat HaGadol': 'Shabat HaGadol',
  'Shabbat Chazon': 'Shabat Chazon',
  'Shabbat Nachamu': 'Shabat Nachamu',
  'Shabbat Shuva': 'Shabat Shuvá',
  'Shabbat Shirah': 'Shabat Shirá',
  'Leil Selichot': 'Início das Selichot',
};

function translateEventTitlePt(ev: Event): string {
  const desc = ev.getDesc();

  if (desc.startsWith('Rosh Hashana ')) {
    // e.g. "Rosh Hashana 5787"
    const yearMatch = desc.match(/\d{4}/);
    return yearMatch ? `Rosh Hashaná ${yearMatch[0]} — 1º dia` : 'Rosh Hashaná — 1º dia';
  }

  if (desc.startsWith('Rosh Chodesh ')) {
    const rawMonth = desc.replace('Rosh Chodesh ', '');
    const m = translateHebrewMonth(rawMonth);
    return `Rosh Chodesh ${m.pt}`;
  }

  if (desc.startsWith('Shabbat Mevarechim')) {
    return 'Shabat Mevarechim';
  }

  if (HOLIDAY_TRANSLATIONS_PT[desc]) {
    return HOLIDAY_TRANSLATIONS_PT[desc];
  }

  return ev.render('en');
}

function classifyHebcalEvent(ev: Event): SpecialEventItem['category'] | null {
  const f = ev.getFlags();
  // Filter out modern Israeli civic days by default for a classic Minhag Chabad Luach
  if (f & flags.MODERN_HOLIDAY) {
    return null;
  }
  if (f & (flags.CHAG | flags.CHOL_HAMOED | flags.EREV)) {
    return 'yomTov';
  }
  if (f & flags.ROSH_CHODESH) {
    return 'roshChodesh';
  }
  if (f & (flags.MAJOR_FAST | flags.MINOR_FAST)) {
    return 'fast';
  }
  if (f & flags.SPECIAL_SHABBAT) {
    return 'specialShabat';
  }
  if (f & (flags.MINOR_HOLIDAY | flags.CHANUKAH_CANDLES)) {
    return 'minorHoliday';
  }
  return null;
}

export function getEventsForDate(
  hd: HDate,
  inIsrael: boolean,
  includeChabad: boolean = true,
): SpecialEventItem[] {
  const result: SpecialEventItem[] = [];
  const rawEvents = HebrewCalendar.getHolidaysOnDate(hd, inIsrael) ?? [];

  for (const ev of rawEvents) {
    const category = classifyHebcalEvent(ev);
    if (!category) continue;
    const desc = ev.getDesc();
    // Skip Rosh Hashana LaBehemot or Yom HaAliyah if ever flagged as minor
    if (desc === 'Rosh Hashana LaBehemot' || desc === 'Yom HaAliyah' || desc === 'Sigd') {
      continue;
    }

    result.push({
      id: `hebcal-${desc.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      category,
      titlePt: translateEventTitlePt(ev),
      titleHe: ev.render('he'),
    });
  }

  // Ensure Rosh Chodesh is explicitly marked even if month is Tishrei? No, Tishrei 1 is Rosh Hashana.
  // Check Shmini Atzeret / Simchat Torah in Israel (combined on 22 Tishrei)
  if (inIsrael && hd.getMonth() === months.TISHREI && hd.getDate() === 22) {
    const hasSimchat = result.some((e) => e.titlePt.includes('Simchat'));
    if (!hasSimchat) {
      const shmini = result.find((e) => e.titlePt.includes('Shmini Atzeret'));
      if (shmini) {
        shmini.titlePt = 'Shmini Atzeret e Simchat Torá';
        shmini.titleHe = 'שְׁמִינִי עֲצֶרֶת וְשִׂמְחַת תּוֹרָה';
      }
    }
  }

  if (includeChabad) {
    const chabadEvents = getChabadSpecialDays(hd);
    result.push(...chabadEvents);
  }

  return result;
}
