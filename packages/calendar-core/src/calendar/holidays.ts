import { HDate, HebrewCalendar, flags, months } from '@hebcal/core';
import { translateHebrewMonth } from '@luach/i18n';
import type {
  HolidayFilterCategory,
  LuachSettings,
  YearlyHolidayItem,
  YearlyHolidaysResult,
} from '../types/index.js';
import { CHABAD_SPECIAL_DAYS } from '../chabad/specialDays.js';
import { buildHebrewDateInfo } from '../utils/date.js';

const PT_SHORT_MONTHS = [
  'jan',
  'fev',
  'mar',
  'abr',
  'mai',
  'jun',
  'jul',
  'ago',
  'set',
  'out',
  'nov',
  'dez',
];

function hdateToIso(hd: HDate): string {
  const g = hd.greg();
  return `${g.getFullYear()}-${String(g.getMonth() + 1).padStart(2, '0')}-${String(g.getDate()).padStart(2, '0')}`;
}

function formatGregRangePt(startIso: string, endIso: string): string {
  const [sy, sm, sd] = startIso.split('-').map(Number);
  const [ey, em, ed] = endIso.split('-').map(Number);
  const sMon = PT_SHORT_MONTHS[sm - 1];
  const eMon = PT_SHORT_MONTHS[em - 1];

  if (startIso === endIso) {
    return `${sd} de ${sMon} de ${sy}`;
  }
  if (sy === ey && sm === em) {
    return `${sd}–${ed} de ${sMon} de ${sy}`;
  }
  if (sy === ey) {
    return `${sd} de ${sMon} – ${ed} de ${eMon} de ${sy}`;
  }
  return `${sd}/${sMon}/${sy} – ${ed}/${eMon}/${ey}`;
}

function formatHebrewRange(startHd: HDate, endHd: HDate): { pt: string; he: string } {
  const sInfo = buildHebrewDateInfo(startHd);
  const eInfo = buildHebrewDateInfo(endHd);

  if (startHd.abs() === endHd.abs()) {
    return {
      pt: `${sInfo.day} de ${sInfo.monthNamePt} de ${sInfo.year}`,
      he: sInfo.shortHe,
    };
  }
  if (sInfo.month === eInfo.month && sInfo.year === eInfo.year) {
    return {
      pt: `${sInfo.day}–${eInfo.day} de ${sInfo.monthNamePt} de ${sInfo.year}`,
      he: `${sInfo.dayGematriaHe}–${eInfo.dayGematriaHe} ${sInfo.monthNameHe}`,
    };
  }
  return {
    pt: `${sInfo.day} de ${sInfo.monthNamePt} – ${eInfo.day} de ${eInfo.monthNamePt} de ${eInfo.year}`,
    he: `${sInfo.shortHe} – ${eInfo.shortHe}`,
  };
}

function makeItem(params: {
  id: string;
  category: HolidayFilterCategory;
  titlePt: string;
  titleHe: string;
  descriptionPt?: string;
  startHd: HDate;
  endHd?: HDate;
  startsPreviousEvening: boolean;
}): YearlyHolidayItem {
  const endHd = params.endHd ?? params.startHd;
  const startIsoDate = hdateToIso(params.startHd);
  const endIsoDate = hdateToIso(endHd);
  const hebRange = formatHebrewRange(params.startHd, endHd);

  return {
    id: params.id,
    category: params.category,
    titlePt: params.titlePt,
    titleHe: params.titleHe,
    descriptionPt: params.descriptionPt,
    startIsoDate,
    endIsoDate,
    startsPreviousEvening: params.startsPreviousEvening,
    gregorianRangePt: formatGregRangePt(startIsoDate, endIsoDate),
    hebrewRangePt: hebRange.pt,
    hebrewRangeHe: hebRange.he,
    isMultiDay: startIsoDate !== endIsoDate,
  };
}

/**
 * Retorna a lista estruturada de feriados, jejuns, Rosh Chodesh e datas Chabad
 * para um ano hebraico completo (1 de Tishrei até 29 de Elul).
 */
export function getHolidaysForHebrewYear(
  hebrewYear: number,
  effectiveInIsrael: boolean,
  includeChabad: boolean = true,
): YearlyHolidaysResult {
  const isLeapYear = HDate.isLeapYear(hebrewYear);
  const startOfYear = new HDate(1, months.TISHREI, hebrewYear);
  const endOfYear = new HDate(29, months.ELUL, hebrewYear);
  const items: YearlyHolidayItem[] = [];

  // Consultar eventos oficiais do ano no Hebcal para capturar adiamentos exatos de jejuns (Shabat) e duração de Kislev
  const hebcalEvents = HebrewCalendar.calendar({
    year: hebrewYear,
    isHebrewYear: true,
    il: effectiveInIsrael,
    noModern: true,
    noSpecialShabbat: true,
    noMinorFast: false,
  });

  const findHebcalDate = (predicate: (desc: string, f: number) => boolean): HDate | null => {
    const ev = hebcalEvents.find((e) => predicate(e.getDesc(), e.getFlags()));
    return ev ? ev.getDate() : null;
  };

  // --- TISHREI ---
  items.push(
    makeItem({
      id: `rh-${hebrewYear}`,
      category: 'yomTov',
      titlePt: 'Rosh Hashaná',
      titleHe: 'רֹאשׁ הַשָּׁנָה',
      descriptionPt: 'Ano Novo Judaico (2 dias — em Israel e na Diáspora). Toque do Shofar.',
      startHd: new HDate(1, months.TISHREI, hebrewYear),
      endHd: new HDate(2, months.TISHREI, hebrewYear),
      startsPreviousEvening: true,
    }),
  );

  const gedaliah = findHebcalDate((d) => d === 'Tzom Gedaliah');
  if (gedaliah) {
    items.push(
      makeItem({
        id: `gedaliah-${hebrewYear}`,
        category: 'fast',
        titlePt: 'Jejum de Guedaliá',
        titleHe: 'צוֹם גְּדַלְיָה',
        descriptionPt: 'Jejum diurno (da alvorada ao sair das estrelas).',
        startHd: gedaliah,
        startsPreviousEvening: false,
      }),
    );
  }

  items.push(
    makeItem({
      id: `yk-${hebrewYear}`,
      category: 'yomTov',
      titlePt: 'Yom Kipur',
      titleHe: 'יוֹם כִּפּוּר',
      descriptionPt: 'Dia do Perdão — jejum completo de 25 horas (inicia antes do pôr do sol da véspera).',
      startHd: new HDate(10, months.TISHREI, hebrewYear),
      startsPreviousEvening: true,
    }),
  );

  items.push(
    makeItem({
      id: `sukkot-${hebrewYear}`,
      category: 'yomTov',
      titlePt: 'Sucot (Festa das Cabanas)',
      titleHe: 'סֻכּוֹת',
      descriptionPt: effectiveInIsrael
        ? '1º dia de Yom Tov seguido de Chol HaMoed até Hoshaná Rabá (7º dia).'
        : '2 primeiros dias de Yom Tov, seguidos de Chol HaMoed até Hoshaná Rabá (7º dia).',
      startHd: new HDate(15, months.TISHREI, hebrewYear),
      endHd: new HDate(21, months.TISHREI, hebrewYear),
      startsPreviousEvening: true,
    }),
  );

  if (effectiveInIsrael) {
    items.push(
      makeItem({
        id: `shmini-simchat-${hebrewYear}`,
        category: 'yomTov',
        titlePt: 'Shmini Atzeret e Simchat Torá',
        titleHe: 'שְׁמִינִי עֲצֶרֶת וְשִׂמְחַת תּוֹרָה',
        descriptionPt: 'Celebrados juntos em Eretz Yisrael. Início de Mashiv HaRuach em Musaf.',
        startHd: new HDate(22, months.TISHREI, hebrewYear),
        startsPreviousEvening: true,
      }),
    );
  } else {
    items.push(
      makeItem({
        id: `shmini-${hebrewYear}`,
        category: 'yomTov',
        titlePt: 'Shmini Atzeret',
        titleHe: 'שְׁמִינִי עֲצֶרֶת',
        descriptionPt: 'Yizkor e início de Mashiv HaRuach UMorid HaGeshem em Musaf.',
        startHd: new HDate(22, months.TISHREI, hebrewYear),
        startsPreviousEvening: true,
      }),
    );
    items.push(
      makeItem({
        id: `simchat-${hebrewYear}`,
        category: 'yomTov',
        titlePt: 'Simchat Torá',
        titleHe: 'שִׂמְחַת תּוֹרָה',
        descriptionPt: 'Alegria da Torá — conclusão e reinício do ciclo anual da leitura da Torá.',
        startHd: new HDate(23, months.TISHREI, hebrewYear),
        startsPreviousEvening: true,
      }),
    );
  }

  // --- CHANUCÁ (25 Kislev até 2 ou 3 Tevet conforme tamanho de Kislev) ---
  const chanukahStart = new HDate(25, months.KISLEV, hebrewYear);
  const chanukahEnd = chanukahStart.add(7, 'days'); // 8 dias completos
  items.push(
    makeItem({
      id: `chanuka-${hebrewYear}`,
      category: 'minorHoliday',
      titlePt: 'Chanucá (Festa das Luzes)',
      titleHe: 'חֲנֻכָּה',
      descriptionPt: '8 dias de acendimento da Chanukiá (1ª vela na noite da véspera), Hallel Completo e Al HaNissim.',
      startHd: chanukahStart,
      endHd: chanukahEnd,
      startsPreviousEvening: true,
    }),
  );

  // --- 10 DE TEVET ---
  const asaraBTevet = findHebcalDate((d) => d === "Asara B'Tevet");
  if (asaraBTevet) {
    items.push(
      makeItem({
        id: `10-tevet-${hebrewYear}`,
        category: 'fast',
        titlePt: 'Jejum de 10 de Tevet',
        titleHe: 'עֲשָׂרָה בְּטֵבֵת',
        descriptionPt: 'Jejum diurno relembrando o cerco a Jerusalém.',
        startHd: asaraBTevet,
        startsPreviousEvening: false,
      }),
    );
  }

  // --- TU BISHVAT ---
  items.push(
    makeItem({
      id: `tubishvat-${hebrewYear}`,
      category: 'minorHoliday',
      titlePt: 'Tu BiShvat',
      titleHe: 'ט״ו בִּשְׁבָט',
      descriptionPt: 'Ano Novo das Árvores — não se diz Tachanun; costume saborear frutas da Terra de Israel.',
      startHd: new HDate(15, months.SHVAT, hebrewYear),
      startsPreviousEvening: true,
    }),
  );

  // --- PURIM KATAN (anos bissextos) ---
  if (isLeapYear) {
    items.push(
      makeItem({
        id: `purim-katan-${hebrewYear}`,
        category: 'minorHoliday',
        titlePt: 'Purim Katan',
        titleHe: 'פּוּרִים קָטָן',
        descriptionPt: '14 e 15 de Adar I (ano bissexto) — não se diz Tachanun.',
        startHd: new HDate(14, months.ADAR_I, hebrewYear),
        endHd: new HDate(15, months.ADAR_I, hebrewYear),
        startsPreviousEvening: true,
      }),
    );
  }

  // --- JEJUM DE ESTER, PURIM E SHUSHAN PURIM ---
  const purimMonth = isLeapYear ? months.ADAR_II : months.ADAR_I;
  const taanitEsther = findHebcalDate((d) => d === "Ta'anit Esther");
  if (taanitEsther) {
    items.push(
      makeItem({
        id: `esther-${hebrewYear}`,
        category: 'fast',
        titlePt: 'Jejum de Ester',
        titleHe: 'תַּעֲנִית אֶסְתֵּר',
        descriptionPt: 'Jejum diurno na véspera de Purim (adiantado para quinta-feira quando 13 de Adar cai no Shabat).',
        startHd: taanitEsther,
        startsPreviousEvening: false,
      }),
    );
  }

  items.push(
    makeItem({
      id: `purim-${hebrewYear}`,
      category: 'minorHoliday',
      titlePt: 'Purim',
      titleHe: 'פּוּרִים',
      descriptionPt: 'Leitura da Meguilat Ester, Mishloach Manot, Matanot LaEvyonim, Seudá e Al HaNissim.',
      startHd: new HDate(14, purimMonth, hebrewYear),
      startsPreviousEvening: true,
    }),
  );

  items.push(
    makeItem({
      id: `shushan-purim-${hebrewYear}`,
      category: 'minorHoliday',
      titlePt: 'Shushan Purim',
      titleHe: 'שׁוּשַׁן פּוּרִים',
      descriptionPt: 'Celebrado em Jerusalém (cidades muradas desde Yehoshua); em todo lugar não se diz Tachanun.',
      startHd: new HDate(15, purimMonth, hebrewYear),
      startsPreviousEvening: true,
    }),
  );

  // --- PESACH ---
  items.push(
    makeItem({
      id: `pesach-${hebrewYear}`,
      category: 'yomTov',
      titlePt: 'Pesach (Festa da Liberdade)',
      titleHe: 'פֶּסַח',
      descriptionPt: effectiveInIsrael
        ? '7 dias em Eretz Yisrael (1º e 7º dias são Yom Tov; noites de Seder no 1º dia). Morid HaTal inicia em Musaf do 1º dia.'
        : '8 dias na Diáspora (1º, 2º, 7º e 8º dias são Yom Tov; duas noites de Seder). Morid HaTal inicia em Musaf do 1º dia.',
      startHd: new HDate(15, months.NISAN, hebrewYear),
      endHd: new HDate(effectiveInIsrael ? 21 : 22, months.NISAN, hebrewYear),
      startsPreviousEvening: true,
    }),
  );

  // --- PESACH SHENI & LAG BAOMER ---
  items.push(
    makeItem({
      id: `pesach-sheni-${hebrewYear}`,
      category: 'minorHoliday',
      titlePt: 'Pesach Sheni',
      titleHe: 'פֶּסַח שֵׁנִי',
      descriptionPt: 'Segunda oportunidade de Pesach — costume comer Matzá e não se diz Tachanun.',
      startHd: new HDate(14, months.IYYAR, hebrewYear),
      startsPreviousEvening: true,
    }),
  );

  items.push(
    makeItem({
      id: `lag-baomer-${hebrewYear}`,
      category: 'minorHoliday',
      titlePt: 'Lag BaOmer',
      titleHe: 'ל״ג בָּעוֹמֶר',
      descriptionPt: '33º dia do Omer — Hilulá de Rabi Shimon bar Yochai; não se diz Tachanun.',
      startHd: new HDate(18, months.IYYAR, hebrewYear),
      startsPreviousEvening: true,
    }),
  );

  // --- SHAVUOT ---
  items.push(
    makeItem({
      id: `shavuot-${hebrewYear}`,
      category: 'yomTov',
      titlePt: 'Shavuot (Outorga da Torá)',
      titleHe: 'שָׁבוּעוֹת',
      descriptionPt: effectiveInIsrael
        ? '1 dia de Yom Tov em Eretz Yisrael — leitura dos Dez Mandamentos.'
        : '2 dias de Yom Tov na Diáspora — leitura dos Dez Mandamentos e Yizkor no 2º dia.',
      startHd: new HDate(6, months.SIVAN, hebrewYear),
      endHd: new HDate(effectiveInIsrael ? 6 : 7, months.SIVAN, hebrewYear),
      startsPreviousEvening: true,
    }),
  );

  // --- 17 TAMUZ, TISHÁ BEAV, TU BEAV ---
  const tzomTamuz = findHebcalDate((d) => d === 'Tzom Tammuz');
  if (tzomTamuz) {
    items.push(
      makeItem({
        id: `17-tamuz-${hebrewYear}`,
        category: 'fast',
        titlePt: 'Jejum de 17 de Tamuz',
        titleHe: 'שִׁבְעָה עָשָׂר בְּתַמּוּז',
        descriptionPt: 'Jejum diurno que marca o início das Três Semanas (Bein HaMetzarim).',
        startHd: tzomTamuz,
        startsPreviousEvening: false,
      }),
    );
  }

  const tishaBav = findHebcalDate((d, f) => Boolean(f & flags.MAJOR_FAST) && d.includes("Tish'a B'Av"));
  if (tishaBav) {
    items.push(
      makeItem({
        id: `tisha-bav-${hebrewYear}`,
        category: 'fast',
        titlePt: 'Tishá BeAv (Jejum)',
        titleHe: 'תִּשְׁעָה בְּאָב',
        descriptionPt: 'Jejum completo de 25 horas (inicia ao pôr do sol da véspera) — leitura de Eichá.',
        startHd: tishaBav,
        startsPreviousEvening: true,
      }),
    );
  }

  items.push(
    makeItem({
      id: `tu-bav-${hebrewYear}`,
      category: 'minorHoliday',
      titlePt: 'Tu BeAv (15 de Av)',
      titleHe: 'ט״ו בְּאָב',
      descriptionPt: 'Dia de alegria e intensificação do estudo da Torá; não se diz Tachanun.',
      startHd: new HDate(15, months.AV, hebrewYear),
      startsPreviousEvening: true,
    }),
  );

  // --- ROSH CHODESH DE TODOS OS MESES (Cheshvan até Elul) ---
  const rcMonths = isLeapYear
    ? [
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

  for (const m of rcMonths) {
    const day1 = new HDate(1, m, hebrewYear);
    const prevDay = day1.prev();
    const isTwoDays = prevDay.getDate() === 30;
    const monthLabel = translateHebrewMonth(day1.getMonthName());

    items.push(
      makeItem({
        id: `rc-${m}-${hebrewYear}`,
        category: 'roshChodesh',
        titlePt: `Rosh Chodesh ${monthLabel.pt}`,
        titleHe: `רֹאשׁ חֹדֶשׁ ${monthLabel.he}`,
        descriptionPt: isTwoDays
          ? 'Rosh Chodesh de 2 dias — Meio Hallel, Yaalê VeYavô e Musaf; sem Tachanun.'
          : 'Rosh Chodesh de 1 dia — Meio Hallel, Yaalê VeYavô e Musaf; sem Tachanun.',
        startHd: isTwoDays ? prevDay : day1,
        endHd: day1,
        startsPreviousEvening: true,
      }),
    );
  }

  // --- DATAS CHASSÍDICAS CHABAD (Yomei dePagra) ---
  if (includeChabad) {
    for (const rule of CHABAD_SPECIAL_DAYS) {
      let targetMonth = rule.month;
      if (rule.adarMain) {
        targetMonth = isLeapYear ? months.ADAR_II : months.ADAR_I;
      } else if (rule.adarIOnly && !isLeapYear) {
        continue;
      }
      const hd = new HDate(rule.day, targetMonth, hebrewYear);
      items.push(
        makeItem({
          id: `${rule.id}-${hebrewYear}`,
          category: 'chabad',
          titlePt: rule.titlePt,
          titleHe: rule.titleHe,
          descriptionPt: rule.descriptionPt,
          startHd: hd,
          startsPreviousEvening: true,
        }),
      );
    }
  }

  // Ordenar cronologicamente (com desempate por prioridade visual: Yom Tov > Jejum > Menor > Chabad > Rosh Chodesh)
  const categoryOrder: Record<HolidayFilterCategory, number> = {
    yomTov: 1,
    fast: 2,
    minorHoliday: 3,
    chabad: 4,
    roshChodesh: 5,
  };

  items.sort((a, b) => {
    if (a.startIsoDate !== b.startIsoDate) {
      return a.startIsoDate.localeCompare(b.startIsoDate);
    }
    return categoryOrder[a.category] - categoryOrder[b.category];
  });

  const startGregYear = startOfYear.greg().getFullYear();
  const endGregYear = endOfYear.greg().getFullYear();

  return {
    hebrewYear,
    isLeapYear,
    effectiveInIsrael,
    gregorianSpanPt: startGregYear === endGregYear ? String(startGregYear) : `${startGregYear}–${endGregYear}`,
    items,
  };
}

export function getHolidaysForHebrewYearWithSettings(
  hebrewYear: number,
  settings: LuachSettings,
): YearlyHolidaysResult {
  const effectiveInIsrael =
    settings.israelMode === 'israel'
      ? true
      : settings.israelMode === 'diaspora'
        ? false
        : settings.location.inIsrael;
  return getHolidaysForHebrewYear(hebrewYear, effectiveInIsrael, settings.minhag === 'chabad');
}
