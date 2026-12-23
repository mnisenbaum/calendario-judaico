import { HDate, months } from '@hebcal/core';
import type { SpecialEventItem } from '../types/index.js';

export interface ChabadDateRule {
  id: string;
  month: number;
  day: number;
  /** If set, applies specifically to Adar I in leap years */
  adarIOnly?: boolean;
  /** If true, in leap years falls in Adar II (and in regular years in Adar) */
  adarMain?: boolean;
  titlePt: string;
  titleHe: string;
  descriptionPt: string;
  omitsTachanun?: boolean;
  omitsPrevMincha?: boolean;
}

/**
 * Principais datas chassídicas (Yomei dePagra) segundo o Luach Colel Chabad.
 */
export const CHABAD_SPECIAL_DAYS: ChabadDateRule[] = [
  // Tishrei
  {
    id: 'chabad-6-tishrei',
    month: months.TISHREI,
    day: 6,
    titlePt: 'Yahrzeit da Rebetzin Chana',
    titleHe: 'ו׳ תשרי — יארצייט הרבנית חנה',
    descriptionPt: 'Aniversário de falecimento da Rebetzin Chana Schneerson (5725), mãe do Rebe.',
  },
  {
    id: 'chabad-13-tishrei',
    month: months.TISHREI,
    day: 13,
    titlePt: 'Hilulá do Rebe Maharash',
    titleHe: 'י״ג תשרי — הילולת אדמו״ר מהר״ש',
    descriptionPt: 'Aniversário de falecimento do 4º Rebe de Chabad, Rabi Shmuel (5643).',
  },
  // Cheshvan
  {
    id: 'chabad-20-cheshvan',
    month: months.CHESHVAN,
    day: 20,
    titlePt: 'Nascimento do Rebe Rashab',
    titleHe: 'כ׳ חשון — הולדת אדמו״ר הרש״ב',
    descriptionPt: 'Nascimento do 5º Rebe de Chabad, Rabi Sholom DovBer (5621).',
  },
  // Kislev
  {
    id: 'chabad-1-kislev',
    month: months.KISLEV,
    day: 1,
    titlePt: 'Rosh Chodesh Kislev (Chabad)',
    titleHe: 'א׳ כסלו — חג ההודאה',
    descriptionPt: 'Dia de gratidão pelo restabelecimento do Rebe em 5738 (1977).',
  },
  {
    id: 'chabad-9-kislev',
    month: months.KISLEV,
    day: 9,
    titlePt: 'Nascimento e Hilulá do Mitteler Rebe',
    titleHe: 'ט׳ כסלו — הולדת והילולת אדמו״ר האמצעי',
    descriptionPt: 'Nascimento (5534) e falecimento (5588) do 2º Rebe de Chabad, Rabi DovBer.',
  },
  {
    id: 'chabad-10-kislev',
    month: months.KISLEV,
    day: 10,
    titlePt: 'Chag HaGeulá — 10 de Kislev',
    titleHe: 'י׳ כסלו — חג הגאולה',
    descriptionPt: 'Libertação do Mitteler Rebe da prisão em Vitebsk (5587). Não se diz Tachanun.',
    omitsTachanun: true,
    omitsPrevMincha: true,
  },
  {
    id: 'chabad-14-kislev',
    month: months.KISLEV,
    day: 14,
    titlePt: '14 de Kislev — Casamento do Rebe',
    titleHe: 'י״ד כסלו — יום הנישואין של הרבי',
    descriptionPt: 'Casamento do Rebe e da Rebetzin Chaya Mushka em Varsóvia (5689).',
  },
  {
    id: 'chabad-19-kislev',
    month: months.KISLEV,
    day: 19,
    titlePt: 'Yud-Tet Kislev — Rosh Hashaná da Chassidut',
    titleHe: 'י״ט כסלו — ראש השנה לחסידות',
    descriptionPt: 'Libertação do Alter Rebbe (Baal HaTanya) em 5559 (1798). Início do novo ciclo anual do Tanya. Não se diz Tachanun.',
    omitsTachanun: true,
    omitsPrevMincha: true,
  },
  {
    id: 'chabad-20-kislev',
    month: months.KISLEV,
    day: 20,
    titlePt: '20 de Kislev — Segundo dia de Chag HaGeulá',
    titleHe: 'כ׳ כסלו — יום השני לחג הגאולה',
    descriptionPt: 'Continuação da celebração de Yud-Tet Kislev e impressão do Tanya. Não se diz Tachanun.',
    omitsTachanun: true,
    omitsPrevMincha: true,
  },
  // Tevet
  {
    id: 'chabad-5-tevet',
    month: months.TEVET,
    day: 5,
    titlePt: 'Hei Tevet — Didan Notzach',
    titleHe: 'ה׳ טבת — דידן נצח',
    descriptionPt: 'Vitória judicial pela biblioteca de Agudas Chassidei Chabad (5747). Costume adquirir livros sagrados.',
  },
  {
    id: 'chabad-24-tevet',
    month: months.TEVET,
    day: 24,
    titlePt: 'Hilulá do Alter Rebbe (Baal HaTanya)',
    titleHe: 'כ״ד טבת — הילולת אדמו״ר הזקן',
    descriptionPt: 'Aniversário de falecimento do 1º Rebe de Chabad, Rabi Shneur Zalman de Liadi (5573).',
  },
  // Shvat
  {
    id: 'chabad-10-shvat',
    month: months.SHVAT,
    day: 10,
    titlePt: 'Yud Shvat — Hilulá do Rebe Rayatz e Liderança do Rebe',
    titleHe: 'י׳ שבט — הילולת אדמו״ר הריי״צ וקבלת הנשיאות',
    descriptionPt: 'Hilulá do 6º Rebe (5710) e dia em que o 7º Rebe assumiu a liderança de Chabad-Lubavitch (5711).',
  },
  {
    id: 'chabad-22-shvat',
    month: months.SHVAT,
    day: 22,
    titlePt: 'Yahrzeit da Rebetzin Chaya Mushka',
    titleHe: 'כ״ב שבט — יארצייט הרבנית חי׳ מושקא',
    descriptionPt: 'Aniversário de falecimento da Rebetzin Chaya Mushka Schneerson (5748).',
  },
  // Adar
  {
    id: 'chabad-25-adar',
    month: months.ADAR_I,
    day: 25,
    adarMain: true,
    titlePt: 'Nascimento da Rebetzin Chaya Mushka',
    titleHe: 'כ״ה אדר — הולדת הרבנית חי׳ מושקא',
    descriptionPt: 'Aniversário de nascimento da Rebetzin Chaya Mushka Schneerson (5661).',
  },
  // Nissan
  {
    id: 'chabad-2-nissan',
    month: months.NISAN,
    day: 2,
    titlePt: 'Hilulá do Rebe Rashab',
    titleHe: 'ב׳ ניסן — הילולת אדמו״ר הרש״ב',
    descriptionPt: 'Aniversário de falecimento do 5º Rebe de Chabad, Rabi Sholom DovBer (5680).',
  },
  {
    id: 'chabad-11-nissan',
    month: months.NISAN,
    day: 11,
    titlePt: 'Yud-Alef Nissan — Nascimento do Rebe',
    titleHe: 'י״א ניסן — יום הולדת הרבי',
    descriptionPt: 'Aniversário de nascimento do Rebe, Rabi Menachem Mendel Schneerson (5662).',
  },
  {
    id: 'chabad-13-nissan',
    month: months.NISAN,
    day: 13,
    titlePt: 'Hilulá do Tzemach Tzedek',
    titleHe: 'י״ג ניסן — הילולת הצמח צדק',
    descriptionPt: 'Aniversário de falecimento do 3º Rebe de Chabad, Rabi Menachem Mendel (5626).',
  },
  // Iyar
  {
    id: 'chabad-2-iyar',
    month: months.IYYAR,
    day: 2,
    titlePt: 'Nascimento do Rebe Maharash',
    titleHe: 'ב׳ אייר — הולדת אדמו״ר מהר״ש',
    descriptionPt: 'Aniversário de nascimento do 4º Rebe de Chabad (5594) — "Tiferet shebeTiferet".',
  },
  // Sivan
  {
    id: 'chabad-28-sivan',
    month: months.SIVAN,
    day: 28,
    titlePt: '28 de Sivan — Chegada do Rebe aos EUA',
    titleHe: 'כ״ח סיון — יום הצלת הרבי והרבנית',
    descriptionPt: 'Salvamento da Europa ocupada e chegada do Rebe e da Rebetzin a Nova York (5701).',
  },
  // Tamuz
  {
    id: 'chabad-3-tamuz',
    month: months.TAMUZ,
    day: 3,
    titlePt: 'Gimmel Tamuz — Hilulá do Rebe',
    titleHe: 'ג׳ תמוז — יום ההילולא של הרבי',
    descriptionPt: 'Dia de Hilulá do Rebe, Rabi Menachem Mendel Schneerson (5754), e início da libertação do Rebe Rayatz (5687).',
  },
  {
    id: 'chabad-12-tamuz',
    month: months.TAMUZ,
    day: 12,
    titlePt: 'Yud-Bet Tamuz — Chag HaGeulá',
    titleHe: 'י״ב תמוז — חג הגאולה',
    descriptionPt: 'Libertação do 6º Rebe (Rebe Rayatz) do exílio soviético (5687) e seu aniversário de nascimento (5640). Não se diz Tachanun.',
    omitsTachanun: true,
    omitsPrevMincha: true,
  },
  {
    id: 'chabad-13-tamuz',
    month: months.TAMUZ,
    day: 13,
    titlePt: 'Yud-Gimmel Tamuz — Chag HaGeulá',
    titleHe: 'י״ג תמוז — חג הגאולה',
    descriptionPt: 'Segundo dia da celebração da libertação do Rebe Rayatz (5687). Não se diz Tachanun.',
    omitsTachanun: true,
    omitsPrevMincha: true,
  },
  // Av
  {
    id: 'chabad-20-av',
    month: months.AV,
    day: 20,
    titlePt: 'Yahrzeit de Rabi Levi Yitzchak',
    titleHe: 'כ׳ אב — יארצייט רבי לוי יצחק',
    descriptionPt: 'Aniversário de falecimento de Rabi Levi Yitzchak Schneerson (5704), pai do Rebe.',
  },
  // Elul
  {
    id: 'chabad-15-elul',
    month: months.ELUL,
    day: 15,
    titlePt: 'Fundação da Yeshivá Tomchei Temimim',
    titleHe: 'ט״ו אלול — ייסוד ישיבת תומכי תמימים',
    descriptionPt: 'Fundação da primeira Yeshivá Tomchei Temimim em Lubavitch pelo Rebe Rashab (5657).',
  },
  {
    id: 'chabad-18-elul',
    month: months.ELUL,
    day: 18,
    titlePt: 'Chai Elul — Baal Shem Tov e Alter Rebbe',
    titleHe: 'ח״י אלול — הולדת הבעש״ט ואדמו״ר הזקן',
    descriptionPt: 'Aniversário de nascimento do Baal Shem Tov (5458) e do Alter Rebbe (5505).',
  },
  {
    id: 'chabad-29-elul',
    month: months.ELUL,
    day: 29,
    titlePt: 'Nascimento do Tzemach Tzedek',
    titleHe: 'כ״ט אלול — הולדת הצמח צדק',
    descriptionPt: 'Aniversário de nascimento do 3º Rebe de Chabad, o Tzemach Tzedek (5549).',
  },
];

export function getChabadSpecialDays(hd: HDate): SpecialEventItem[] {
  const m = hd.getMonth();
  const d = hd.getDate();
  const isLeap = hd.isLeapYear();

  const matches: SpecialEventItem[] = [];

  for (const rule of CHABAD_SPECIAL_DAYS) {
    if (rule.day !== d) continue;

    let monthMatches = false;
    if (rule.adarMain) {
      monthMatches = isLeap ? m === months.ADAR_II : m === months.ADAR_I;
    } else if (rule.adarIOnly) {
      monthMatches = isLeap && m === months.ADAR_I;
    } else {
      monthMatches = m === rule.month;
    }

    if (monthMatches) {
      matches.push({
        id: rule.id,
        category: 'chabad',
        titlePt: rule.titlePt,
        titleHe: rule.titleHe,
        descriptionPt: rule.descriptionPt,
        omitsTachanun: rule.omitsTachanun,
      });
    }
  }

  return matches;
}

export function isChabadNoTachanunDay(hd: HDate): { omit: boolean; reasonPt?: string } {
  const m = hd.getMonth();
  const d = hd.getDate();
  for (const rule of CHABAD_SPECIAL_DAYS) {
    if (rule.omitsTachanun && rule.month === m && rule.day === d) {
      return { omit: true, reasonPt: rule.titlePt };
    }
  }
  return { omit: false };
}
