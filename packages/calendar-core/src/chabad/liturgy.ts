import { HDate, Molad, hallel, months, tachanun } from '@hebcal/core';
import { DateTime as KzDateTime, JewishCalendar } from 'kosher-zmanim';
import { WEEKDAYS, translateHebrewMonth } from '@luach/i18n';
import type {
  BirkatHaLevanaNotice,
  LiturgicalNotices,
  MoladNotice,
  OmerNotice,
  TachanunNotice,
} from '../types/index.js';
import { isChabadNoTachanunDay } from './specialDays.js';

function isErevRoshHashana(hd: HDate): boolean {
  return hd.getMonth() === months.ELUL && hd.getDate() === 29;
}

function isErevYomKippur(hd: HDate): boolean {
  return hd.getMonth() === months.TISHREI && hd.getDate() === 9;
}

/**
 * Avalia se não se diz Tachanun na manhã de um determinado dia segundo Minhag Chabad / Tehilat Hashem.
 */
function checkMorningNoTachanunChabad(
  hd: HDate,
  inIsrael: boolean,
): { omit: boolean; reasonPt?: string } {
  const m = hd.getMonth();
  const d = hd.getDate();
  const dow = hd.getDay();

  if (dow === 6) {
    return { omit: true, reasonPt: 'Shabat' };
  }

  // Todo o mês de Nissan
  if (m === months.NISAN) {
    return { omit: true, reasonPt: 'Mês de Nissan' };
  }

  // Rosh Chodesh (exceto 1 Tishrei que é Rosh Hashaná)
  if (d === 1 || d === 30) {
    return { omit: true, reasonPt: m === months.TISHREI && d === 1 ? 'Rosh Hashaná' : 'Rosh Chodesh' };
  }

  // De Erev Yom Kipur (9 Tishrei) até o fim de Tishrei (Minhag Chabad / Tehilat Hashem)
  if (m === months.TISHREI && d >= 9) {
    if (d === 9) return { omit: true, reasonPt: 'Véspera de Yom Kipur' };
    if (d === 10) return { omit: true, reasonPt: 'Yom Kipur' };
    if (d >= 15 && d <= 23) return { omit: true, reasonPt: 'Sucot / Shmini Atzeret / Simchat Torá' };
    return { omit: true, reasonPt: 'Período entre Yom Kipur e o fim de Tishrei (Minhag Chabad)' };
  }

  // Erev Rosh Hashaná (29 Elul)
  if (isErevRoshHashana(hd)) {
    return { omit: true, reasonPt: 'Véspera de Rosh Hashaná' };
  }

  // 1-12 Sivan (inclusive Isru Chag até 12 Sivan)
  if (m === months.SIVAN && d <= 12) {
    return { omit: true, reasonPt: 'De Rosh Chodesh Sivan até 12 de Sivan' };
  }

  // Pesach Sheni (14 Iyar) e Lag BaOmer (18 Iyar)
  if (m === months.IYYAR && d === 14) {
    return { omit: true, reasonPt: 'Pesach Sheni' };
  }
  if (m === months.IYYAR && d === 18) {
    return { omit: true, reasonPt: 'Lag BaOmer' };
  }

  // Tishá BeAv e 15 Av
  if (m === months.AV && (d === 9 || (d === 10 && dow === 0))) {
    return { omit: true, reasonPt: 'Tishá BeAv' };
  }
  if (m === months.AV && d === 15) {
    return { omit: true, reasonPt: 'Tu BeAv (15 de Av)' };
  }

  // Tu BiShvat
  if (m === months.SHVAT && d === 15) {
    return { omit: true, reasonPt: 'Tu BiShvat' };
  }

  // Purim Katan / Purim / Shushan Purim
  if ((m === months.ADAR_I || m === months.ADAR_II) && (d === 14 || d === 15)) {
    return {
      omit: true,
      reasonPt: hd.isLeapYear() && m === months.ADAR_I ? 'Purim Katan' : 'Purim / Shushan Purim',
    };
  }

  // Datas Chabad em que se omite Tachanun (10 Kislev, 19-20 Kislev, 12-13 Tamuz)
  const chabadDay = isChabadNoTachanunDay(hd);
  if (chabadDay.omit) {
    return chabadDay;
  }

  // Fallback Hebcal (ex.: Chanucá, Rosh Hashaná 2º dia, feriados)
  const hcTach = tachanun(hd, inIsrael);
  if (!hcTach.shacharit) {
    if (m === months.KISLEV && d >= 25) return { omit: true, reasonPt: 'Chanucá' };
    if (m === months.TEVET && d <= 3) return { omit: true, reasonPt: 'Chanucá' };
    if (m === months.TISHREI && d === 2) return { omit: true, reasonPt: 'Rosh Hashaná' };
    return { omit: true, reasonPt: 'Dia festivo' };
  }

  return { omit: false };
}

function computeTachanunChabad(hd: HDate, inIsrael: boolean): TachanunNotice {
  const morningCheck = checkMorningNoTachanunChabad(hd, inIsrael);
  const dow = hd.getDay();

  // Sexta-feira na Minchá nunca se diz Tachanun (Erev Shabat)
  if (dow === 5) {
    return {
      morning: morningCheck.omit ? 'omit' : 'say',
      mincha: 'omit',
      reasonPt: morningCheck.reasonPt,
      minchaReasonPt: 'Véspera de Shabat',
    };
  }

  if (morningCheck.omit) {
    return {
      morning: 'omit',
      mincha: 'omit',
      reasonPt: morningCheck.reasonPt,
      minchaReasonPt: morningCheck.reasonPt,
    };
  }

  // Verificar o dia seguinte para Minchá da véspera
  const tomorrow = hd.next();

  // Exceções do Sidur Tehilat Hashem onde SE DIZ Tachanun na Minchá da véspera:
  // - 28 de Elul (véspera de Erev Rosh Hashaná)
  // - 8 de Tishrei (véspera de Erev Yom Kipur)
  if (isErevRoshHashana(tomorrow) || isErevYomKippur(tomorrow)) {
    return {
      morning: 'say',
      mincha: 'say',
    };
  }

  const tomorrowCheck = checkMorningNoTachanunChabad(tomorrow, inIsrael);
  if (tomorrowCheck.omit) {
    return {
      morning: 'say',
      mincha: 'omit',
      minchaReasonPt: `Véspera de ${tomorrowCheck.reasonPt}`,
    };
  }

  return {
    morning: 'say',
    mincha: 'say',
  };
}

function computeYaaleVeYavo(
  hd: HDate,
  inIsrael: boolean,
): { active: boolean; reasonPt?: string } {
  const m = hd.getMonth();
  const d = hd.getDate();

  // Rosh Chodesh (exceto Rosh Hashaná)
  if ((d === 1 && m !== months.TISHREI) || d === 30) {
    return { active: true, reasonPt: 'Rosh Chodesh' };
  }
  // Pesach (15-21 Israel; 15-22 Diáspora)
  if (m === months.NISAN && d >= 15 && d <= (inIsrael ? 21 : 22)) {
    return { active: true, reasonPt: 'Pesach' };
  }
  // Shavuot (6 Israel; 6-7 Diáspora)
  if (m === months.SIVAN && (d === 6 || (!inIsrael && d === 7))) {
    return { active: true, reasonPt: 'Shavuot' };
  }
  // Rosh Hashaná (1-2 Tishrei)
  if (m === months.TISHREI && (d === 1 || d === 2)) {
    return { active: true, reasonPt: 'Rosh Hashaná' };
  }
  // Yom Kipur (10 Tishrei)
  if (m === months.TISHREI && d === 10) {
    return { active: true, reasonPt: 'Yom Kipur' };
  }
  // Sucot + Shmini Atzeret + Simchat Torá (15-22 Israel; 15-23 Diáspora)
  if (m === months.TISHREI && d >= 15 && d <= (inIsrael ? 22 : 23)) {
    return { active: true, reasonPt: d <= 21 ? 'Sucot' : 'Shmini Atzeret / Simchat Torá' };
  }

  return { active: false };
}

function computeAlHaNissim(hd: HDate, jc: JewishCalendar): 'none' | 'chanuka' | 'purim' {
  if (jc.isChanukah()) return 'chanuka';
  const m = hd.getMonth();
  const d = hd.getDate();
  const isPurimMonth = hd.isLeapYear() ? m === months.ADAR_II : m === months.ADAR_I;
  if (isPurimMonth && d === 14) return 'purim';
  return 'none';
}

function computeGeshemOrTal(hd: HDate): {
  mode: 'mashivHaRuach' | 'moridHaTal';
  transitionPt?: string;
} {
  const m = hd.getMonth();
  const d = hd.getDate();

  // Em Sidur Tehilat Hashem (Nusach Ari):
  // Mashiv HaRuach começa em Musaf de Shmini Atzeret (22 Tishrei) até Shacharit de 15 Nissan.
  // Morid HaTal começa em Musaf de 15 Nissan até Shacharit de 22 Tishrei.
  if (m === months.TISHREI && d === 22) {
    return {
      mode: 'mashivHaRuach',
      transitionPt: 'A partir de Musaf hoje: começa-se Mashiv HaRuach UMorid HaGeshem.',
    };
  }
  if (m === months.NISAN && d === 15) {
    return {
      mode: 'moridHaTal',
      transitionPt: 'A partir de Musaf hoje: passa-se a dizer Morid HaTal.',
    };
  }

  // Meses de inverno: 23 Tishrei até 14 Nissan
  // Lembrete dos números dos meses no Hebcal: Nisan=1..Elul=6, Tishrei=7..Adar II=13
  const isWinter =
    (m === months.TISHREI && d > 22) ||
    m >= months.CHESHVAN ||
    (m === months.NISAN && d < 15);

  return { mode: isWinter ? 'mashivHaRuach' : 'moridHaTal' };
}

function computeTalUMatar(
  hd: HDate,
  jc: JewishCalendar,
  inIsrael: boolean,
): { mode: 'vetenTalUMatar' | 'vetenBeracha'; transitionPt?: string } {
  const m = hd.getMonth();
  const d = hd.getDate();

  // Verão: de Pesach (15 Nissan) em diante até a data de início do inverno
  const isSummerMonths = m >= months.NISAN && m <= months.TISHREI && !(m === months.NISAN && d < 15);
  if (isSummerMonths) {
    if (m === months.NISAN && d === 15) {
      return {
        mode: 'vetenBeracha',
        transitionPt: 'Passa-se a dizer Veten Berachá (em Chol HaMoed / dias úteis após Pesach).',
      };
    }
    return { mode: 'vetenBeracha' };
  }

  if (inIsrael) {
    if (m === months.CHESHVAN && d < 7) {
      return { mode: 'vetenBeracha' };
    }
    if (m === months.CHESHVAN && d === 7) {
      return {
        mode: 'vetenTalUMatar',
        transitionPt: 'Em Israel, inicia-se Veten Tal UMatar LiVrachá em Maariv de 7 de Cheshvan.',
      };
    }
    return { mode: 'vetenTalUMatar' };
  }

  // Diáspora (incluindo Brasil segundo Tehilat Hashem): 60º dia após Tekufat Tishrei.
  // Em KosherJava/kosher-zmanim, getTekufasTishreiElapsedDays() usa offset juliano-gregoriano
  // onde 47 corresponde exatamente ao 1º dia completo (5/dez ou 6/dez antes de ano civil bissexto)
  // e 46 corresponde à véspera em cujo Maariv inicia-se Veten Tal UMatar.
  const elapsed = jc.getTekufasTishreiElapsedDays();
  if (elapsed >= 47) {
    return {
      mode: 'vetenTalUMatar',
      transitionPt:
        elapsed === 47
          ? 'Primeiro dia completo de Veten Tal UMatar LiVrachá na Diáspora (iniciado em Maariv de ontem à noite).'
          : undefined,
    };
  }
  if (elapsed === 46) {
    return {
      mode: 'vetenBeracha',
      transitionPt:
        'Hoje à noite (Maariv) inicia-se Veten Tal UMatar LiVrachá na Diáspora (60º dia após Tekufat Tishrei).',
    };
  }
  return { mode: 'vetenBeracha' };
}

function computeBirkatHaLevana(
  hd: HDate,
  jc: JewishCalendar,
  timezone: string,
  isoDate: string,
): BirkatHaLevanaNotice {
  const m = hd.getMonth();
  const d = hd.getDate();

  const start7d = jc.getTchilasZmanKidushLevana7Days()?.setZone(timezone) ?? null;
  const endMolad = jc.getSofZmanKidushLevanaBetweenMoldos()?.setZone(timezone) ?? null;

  if (!start7d || !endMolad) {
    return {
      isActive: false,
      windowStartIso: null,
      windowEndIso: null,
      windowStartFormattedPt: null,
      windowEndFormattedPt: null,
    };
  }

  const [y, mo, da] = isoDate.split('-').map(Number);
  const dayStart = KzDateTime.fromObject({ year: y, month: mo, day: da, hour: 0, minute: 0 }, { zone: timezone });
  const dayEnd = dayStart.plus({ hours: 23, minutes: 59, seconds: 59 });

  let isActive = dayEnd >= start7d && dayStart <= endMolad;
  let notePt: string | undefined;

  // Exceções Minhag Chabad:
  // Em Tishrei só após Yom Kipur (noite de 10 para 11 Tishrei)
  if (m === months.TISHREI && d < 11) {
    if (d === 10) {
      notePt = 'Em Tishrei, faz-se Birkat HaLevaná hoje à noite, após o término de Yom Kipur.';
    } else if (isActive) {
      isActive = false;
      notePt = 'Em Tishrei, aguarda-se o término de Yom Kipur para recitar Birkat HaLevaná.';
    }
  }

  // Em Av só após Tishá BeAv
  if (m === months.AV && d <= 9) {
    if (isActive) {
      isActive = false;
      notePt = 'Em Av, aguarda-se o término de Tishá BeAv para recitar Birkat HaLevaná.';
    }
  }

  return {
    isActive,
    windowStartIso: start7d.toISO(),
    windowEndIso: endMolad.toISO(),
    windowStartFormattedPt: start7d.toFormat("dd/MM 'às' HH:mm"),
    windowEndFormattedPt: endMolad.toFormat("dd/MM 'às' HH:mm"),
    notePt,
  };
}

function formatWeeksAndDays(omerDay: number): string {
  const weeks = Math.floor(omerDay / 7);
  const days = omerDay % 7;
  if (weeks === 0) {
    return omerDay === 1 ? '1 dia do Omer' : `${omerDay} dias do Omer`;
  }
  const wStr = weeks === 1 ? '1 semana' : `${weeks} semanas`;
  if (days === 0) return `${omerDay} dias — ${wStr}`;
  const dStr = days === 1 ? '1 dia' : `${days} dias`;
  return `${omerDay} dias — ${wStr} e ${dStr}`;
}

function computeOmer(jc: JewishCalendar): OmerNotice | null {
  const dayCount = jc.getDayOfOmer();
  if (dayCount < 1 || dayCount > 49) return null;

  return {
    dayCount,
    nightCount: dayCount < 49 ? dayCount + 1 : undefined,
    labelPt: `${dayCount}º dia do Omer`,
    labelHe: `יוֹם ${dayCount} לָעוֹמֶר`,
    weeksAndDaysPt: formatWeeksAndDays(dayCount),
  };
}

function computeMoladIfMevarechim(hd: HDate): {
  isShabatMevarechim: boolean;
  molad: MoladNotice | null;
} {
  // Shabat Mevarechim: Shabat entre 23 e 29 de qualquer mês, exceto Elul (não se abençoa Tishrei)
  const isShabatMevarechim =
    hd.getDay() === 6 &&
    hd.getMonth() !== months.ELUL &&
    hd.getDate() >= 23 &&
    hd.getDate() <= 29;

  if (!isShabatMevarechim) {
    return { isShabatMevarechim: false, molad: null };
  }

  // Próximo mês hebraico
  const nextMonthDate = new HDate(1, hd.getMonth(), hd.getFullYear()).add(32, 'days');
  const upcomingMonthNum = nextMonthDate.getMonth();
  const upcomingYear = nextMonthDate.getFullYear();
  const molad = new Molad(upcomingYear, upcomingMonthNum);

  const monthLabel = translateHebrewMonth(nextMonthDate.getMonthName());
  const weekday = WEEKDAYS[molad.getDow()];
  const hh = String(molad.getHour()).padStart(2, '0');
  const mm = String(molad.getMinutes()).padStart(2, '0');
  const chalakim = molad.getChalakim();

  return {
    isShabatMevarechim: true,
    molad: {
      upcomingMonthPt: monthLabel.pt,
      upcomingMonthHe: monthLabel.he,
      weekdayPt: weekday.pt,
      formattedTimePt: `${weekday.pt}, ${hh}h${mm} e ${chalakim} chalakim`,
      chalakim,
    },
  };
}

export function computeLiturgicalNotices(
  hd: HDate,
  isoDate: string,
  timezone: string,
  inIsrael: boolean,
): LiturgicalNotices {
  const [y, m, d] = isoDate.split('-').map(Number);
  const jc = new JewishCalendar(KzDateTime.fromObject({ year: y, month: m, day: d }, { zone: timezone }));
  jc.setInIsrael(inIsrael);

  const tachanunNotice = computeTachanunChabad(hd, inIsrael);
  const hallelVal = hallel(hd, inIsrael);
  const hallelMode: 'none' | 'half' | 'full' =
    hallelVal === 2 ? 'full' : hallelVal === 1 ? 'half' : 'none';

  const yaale = computeYaaleVeYavo(hd, inIsrael);
  const alHaNissim = computeAlHaNissim(hd, jc);
  const geshemOrTal = computeGeshemOrTal(hd);
  const talUMatar = computeTalUMatar(hd, jc, inIsrael);
  const birkatHaLevana = computeBirkatHaLevana(hd, jc, timezone, isoDate);
  const omer = computeOmer(jc);
  const { isShabatMevarechim, molad } = computeMoladIfMevarechim(hd);

  const specialNotesPt: string[] = [];

  if (isShabatMevarechim && molad) {
    specialNotesPt.push(
      `Shabat Mevarechim ${molad.upcomingMonthPt} — lê-se todo o livro de Tehillim antes de Shacharit (Minhag Chabad).`,
    );
  }
  if (hd.getMonth() === months.ELUL && hd.getDate() >= 1 && hd.getDate() <= 28) {
    specialNotesPt.push('Mês de Elul: acrescenta-se o Salmo 27 (LeDavid) e 3 capítulos diários de Tehillim.');
  }
  if (hd.getMonth() === months.TISHREI && hd.getDate() >= 1 && hd.getDate() <= 10) {
    specialNotesPt.push('Aseret Yemei Teshuvá: alterações na Amidá (HaMelech HaKadosh, Zochrenu, Avinu Malkenu).');
  }
  if (geshemOrTal.transitionPt) {
    specialNotesPt.push(geshemOrTal.transitionPt);
  }
  if (talUMatar.transitionPt) {
    specialNotesPt.push(talUMatar.transitionPt);
  }

  return {
    tachanun: tachanunNotice,
    hallel: hallelMode,
    yaaleVeYavo: yaale.active,
    yaaleVeYavoReasonPt: yaale.reasonPt,
    alHaNissim,
    geshemOrTal: geshemOrTal.mode,
    geshemOrTalTransitionPt: geshemOrTal.transitionPt,
    talUMatar: talUMatar.mode,
    talUMatarTransitionPt: talUMatar.transitionPt,
    birkatHaLevana,
    omer,
    molad,
    isShabatMevarechim,
    specialNotesPt,
  };
}
