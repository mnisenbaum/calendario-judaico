import { describe, expect, it } from 'vitest';
import {
  convertGregorianToHebrew,
  convertHebrewToGregorian,
  getCityById,
  getDailyLuach,
  getDefaultSettings,
  getHolidaysForHebrewYearWithSettings,
  getMonthlyCalendar,
} from '../src/index.js';
import { months } from '@hebcal/core';

describe('@luach/calendar-core — Validação Haláchica e Técnica', () => {
  const spSettings = getDefaultSettings();
  const jerusalemCity = getCityById('il-jerusalem')!;
  const jerusalemSettings = {
    ...spSettings,
    location: { ...jerusalemCity },
  };
  const nyCity = getCityById('us-new-york')!;
  const nySettings = {
    ...spSettings,
    location: { ...nyCity },
  };

  it('calcula Zmanim Baal HaTanya ao nível do mar (0m) para São Paulo com precisão astronômica', () => {
    // Sexta-feira 25/12/2026 (15 Tevet 5787) em São Paulo
    const luach = getDailyLuach('2026-12-25', {
      ...spSettings,
      showOpinionComparison: true,
      showRabbeinuTam: true,
    });

    expect(luach.location.id).toBe('br-sao-paulo');
    expect(luach.effectiveInIsrael).toBe(false);
    expect(luach.candleLightingMinsUsed).toBe(18);
    expect(luach.hebrew.day).toBe(15);
    expect(luach.hebrew.monthNamePt).toBe('Tevet');
    expect(luach.hebrew.year).toBe(5787);

    const byId = Object.fromEntries(luach.zmanim.map((z) => [z.id, z]));
    expect(byId.netz.formattedTime).toBe('05:18');
    expect(byId.shkia.formattedTime).toBe('18:54');
    // 18 min antes da shkiá (18:54:17 -> 18:36:17)
    expect(byId.candleLighting.formattedTime).toBe('18:36');
    // Sof Zman Kriat Shemá: Baal HaTanya < GRA e MGA < Baal HaTanya
    expect(byId.sofZmanShma.formattedTime).toBe('08:40');
    expect(byId.sofZmanShma.comparison?.baalHatanya).toBe('08:40');
    expect(byId.sofZmanShma.comparison?.gra).toBe('08:42');
    expect(byId.sofZmanShma.comparison?.mga).toBe('08:06');
    expect(byId.rabbeinuTam.formattedTime).toBe('20:06');
  });

  it('aplica 40 minutos de acendimento de velas e modo Israel automático em Jerusalém', () => {
    const luach = getDailyLuach('2026-12-25', jerusalemSettings);
    expect(luach.effectiveInIsrael).toBe(true);
    expect(luach.candleLightingMinsUsed).toBe(40);

    const byId = Object.fromEntries(luach.zmanim.map((z) => [z.id, z]));
    expect(byId.candleLighting).toBeDefined();
    expect(byId.shkia.epochMs! - byId.candleLighting.epochMs!).toBe(40 * 60 * 1000);
  });

  it('respeita horário de verão (IANA) em Nova York no verão vs inverno', () => {
    const winter = getDailyLuach('2026-12-25', nySettings);
    const summer = getDailyLuach('2026-07-03', nySettings);

    const winterShkia = winter.zmanim.find((z) => z.id === 'shkia')!;
    const summerShkia = summer.zmanim.find((z) => z.id === 'shkia')!;

    expect(winterShkia.isoTimestamp).toContain('-05:00');
    expect(summerShkia.isoTimestamp).toContain('-04:00');
    expect(summerShkia.formattedTime!.startsWith('20:')).toBe(true);
  });

  it('diferencia Israel vs. Diáspora para Veten Tal UMatar (7 Cheshvan vs 60º dia pós-Tekufat Tishrei)', () => {
    // 7 de Cheshvan de 5787 = 18 de outubro de 2026
    const conv = convertHebrewToGregorian(5787, months.CHESHVAN, 7, true);
    const ilLuach = getDailyLuach(conv.gregorian.isoDate, jerusalemSettings);
    const brLuach = getDailyLuach(conv.gregorian.isoDate, spSettings);

    expect(ilLuach.liturgical.talUMatar).toBe('vetenTalUMatar');
    expect(brLuach.liturgical.talUMatar).toBe('vetenBeracha');

    // 4/dez/2026: véspera (inicia em Maariv hoje à noite); 5/dez/2026: 1º dia completo na Diáspora
    const brDec4 = getDailyLuach('2026-12-04', spSettings);
    const brDec5 = getDailyLuach('2026-12-05', spSettings);
    expect(brDec4.liturgical.talUMatar).toBe('vetenBeracha');
    expect(brDec4.liturgical.talUMatarTransitionPt).toContain('Maariv');
    expect(brDec5.liturgical.talUMatar).toBe('vetenTalUMatar');

    // Antes de ano civil bissexto (dez/2027 antes de 2028): 5/dez ainda é véspera, 6/dez é 1º dia completo
    expect(getDailyLuach('2027-12-05', spSettings).liturgical.talUMatar).toBe('vetenBeracha');
    expect(getDailyLuach('2027-12-06', spSettings).liturgical.talUMatar).toBe('vetenTalUMatar');
  });

  it('trata corretamente Mashiv HaRuach e Morid HaTal nas transições de Shmini Atzeret e Pesach', () => {
    const shmini = convertHebrewToGregorian(5787, months.TISHREI, 22, false);
    const shminiLuach = getDailyLuach(shmini.gregorian.isoDate, spSettings);
    expect(shminiLuach.liturgical.geshemOrTal).toBe('mashivHaRuach');
    expect(shminiLuach.liturgical.geshemOrTalTransitionPt).toContain('Musaf');

    const pesach1 = convertHebrewToGregorian(5787, months.NISAN, 15, false);
    const pesachLuach = getDailyLuach(pesach1.gregorian.isoDate, spSettings);
    expect(pesachLuach.liturgical.geshemOrTal).toBe('moridHaTal');
    expect(pesachLuach.liturgical.geshemOrTalTransitionPt).toContain('Morid HaTal');
  });

  it('aplica regras de Minhag Chabad para Tachanun e Yomei dePagra (19 Kislev, 12 Tamuz, exceções Tehilat Hashem)', () => {
    // 19 de Kislev (Yud-Tet Kislev)
    const yudTet = convertHebrewToGregorian(5787, months.KISLEV, 19, false);
    const yudTetLuach = getDailyLuach(yudTet.gregorian.isoDate, spSettings);
    expect(yudTetLuach.events.some((e) => e.id === 'chabad-19-kislev')).toBe(true);
    expect(yudTetLuach.liturgical.tachanun.morning).toBe('omit');

    // 18 de Kislev (véspera de 19 Kislev) -> Minchá sem Tachanun
    const eve19 = convertHebrewToGregorian(5787, months.KISLEV, 18, false);
    const eve19Luach = getDailyLuach(eve19.gregorian.isoDate, spSettings);
    expect(eve19Luach.liturgical.tachanun.mincha).toBe('omit');

    // 12 de Tamuz (Chag HaGeulá) -> sem Tachanun
    const yudBetTamuz = convertHebrewToGregorian(5787, months.TAMUZ, 12, false);
    const yudBetLuach = getDailyLuach(yudBetTamuz.gregorian.isoDate, spSettings);
    expect(yudBetLuach.liturgical.tachanun.morning).toBe('omit');

    // Todo o mês de Nissan -> sem Tachanun (ex.: 5 Nissan)
    const nissan5 = convertHebrewToGregorian(5787, months.NISAN, 5, false);
    const nissanLuach = getDailyLuach(nissan5.gregorian.isoDate, spSettings);
    expect(nissanLuach.liturgical.tachanun.morning).toBe('omit');

    // Fim de Tishrei (25 Tishrei) -> Minhag Chabad omite Tachanun até fim de Tishrei
    const tishrei25 = convertHebrewToGregorian(5787, months.TISHREI, 25, false);
    const tishrei25Luach = getDailyLuach(tishrei25.gregorian.isoDate, spSettings);
    expect(tishrei25Luach.liturgical.tachanun.morning).toBe('omit');

    // Exceção Sidur Tehilat Hashem: 8 de Tishrei (véspera de Erev Yom Kipur) -> DIZ Tachanun na Minchá (se não for sexta/shabat)
    // Em 5787, 8 Tishrei cai em sábado (19/09/2026); usar 5786 onde 8 Tishrei = terça-feira 30/09/2025
    const tishrei8_5786 = convertHebrewToGregorian(5786, months.TISHREI, 8, false);
    const tishrei8Luach = getDailyLuach(tishrei8_5786.gregorian.isoDate, spSettings);
    expect(tishrei8Luach.gregorian.dayOfWeek).not.toBe(5);
    expect(tishrei8Luach.gregorian.dayOfWeek).not.toBe(6);
    expect(tishrei8Luach.liturgical.tachanun.mincha).toBe('say');
  });

  it('aplica exceção de Birkat HaLevaná em Tishrei (somente após Yom Kipur) e janela de 7 dias', () => {
    const tishrei9 = convertHebrewToGregorian(5787, months.TISHREI, 9, false);
    const tishrei9Luach = getDailyLuach(tishrei9.gregorian.isoDate, spSettings);
    expect(tishrei9Luach.liturgical.birkatHaLevana.isActive).toBe(false);

    const tishrei12 = convertHebrewToGregorian(5787, months.TISHREI, 12, false);
    const tishrei12Luach = getDailyLuach(tishrei12.gregorian.isoDate, spSettings);
    expect(tishrei12Luach.liturgical.birkatHaLevana.isActive).toBe(true);
  });

  it('calcula estudos diários completos (Chitas, Hayom Yom, Rambam) incluindo junção de Tehillim em mês de 29 dias', () => {
    // 29 de Tevet 5787 (Tevet sempre tem 29 dias -> Tehillim 140-150 unindo dias 29 e 30)
    const tevet29 = convertHebrewToGregorian(5787, months.TEVET, 29, false);
    const luach = getDailyLuach(tevet29.gregorian.isoDate, spSettings);

    const ids = luach.studies.map((s) => s.id);
    expect(ids).toEqual([
      'chumash',
      'tehillim',
      'tanya',
      'hayomYom',
      'rambam3',
      'rambam1',
      'seferHaMitzvot',
    ]);

    const tehillim = luach.studies.find((s) => s.id === 'tehillim')!;
    expect(tehillim.portionPt).toContain('150');
    expect(tehillim.portionPt).toContain('dia 30');

    // Rambam 1 e 3 capítulos traduzidos/transliterados para português (Hilchot...) e links diretos Beit Chabad
    const rambam3 = luach.studies.find((s) => s.id === 'rambam3')!;
    const rambam1 = luach.studies.find((s) => s.id === 'rambam1')!;
    const tanya = luach.studies.find((s) => s.id === 'tanya')!;
    const hayomYomStudy = luach.studies.find((s) => s.id === 'hayomYom')!;
    const seferHaMitzvotStudy = luach.studies.find((s) => s.id === 'seferHaMitzvot')!;

    expect(rambam3.portionPt).toMatch(/Hilchot|Mitzvot|Introdução|Visão Geral|Seder/);
    expect(rambam1.portionPt).toMatch(/Hilchot|Mitzvot|Introdução|Visão Geral|Seder/);
    expect(tehillim.links[0]).toEqual({
      label: 'Beit Chabad (PT)',
      url: 'https://pt.chabad.org/dailystudy/tehillim_cdo/jewish/Tehillim-Salmos.htm',
    });
    expect(tanya.links[0]).toEqual({
      label: 'Beit Chabad (PT)',
      url: 'https://pt.chabad.org/dailystudy/tanya.htm',
    });
    expect(hayomYomStudy.links[0]).toEqual({
      label: 'Chabad.org',
      url: 'https://www.chabad.org/dailystudy/hayomyom.htm',
    });
    expect(rambam3.links[0]).toEqual({
      label: 'Beit Chabad (PT)',
      url: 'https://pt.chabad.org/dailystudy/rambam.htm',
    });
    expect(rambam1.links[0]).toEqual({
      label: 'Beit Chabad (PT)',
      url: 'https://pt.chabad.org/dailystudy/rambam.htm',
    });
    expect(seferHaMitzvotStudy.links[0]).toEqual({
      label: 'Chabad.org',
      url: 'https://www.chabad.org/dailystudy/seferhamitzvos.aspx',
    });

    // Hayom Yom em ano não-bissexto (5786) durante Adar combina Adar I e Adar II
    const adar10_5786 = convertHebrewToGregorian(5786, months.ADAR_I, 10, false);
    const adarLuach = getDailyLuach(adar10_5786.gregorian.isoDate, spSettings);
    const hayomYom = adarLuach.studies.find((s) => s.id === 'hayomYom')!;
    expect(hayomYom.portionPt).toContain('Adar I');
    expect(hayomYom.portionPt).toContain('Adar II');
  });

  it('calcula Sefirat HaOmer, Hallel e Yaalê VeYavô corretamente', () => {
    // 18 de Iyar (Lag BaOmer = 33º dia do Omer)
    const lag = convertHebrewToGregorian(5787, months.IYYAR, 18, false);
    const lagLuach = getDailyLuach(lag.gregorian.isoDate, spSettings);
    expect(lagLuach.liturgical.omer?.dayCount).toBe(33);
    expect(lagLuach.liturgical.omer?.weeksAndDaysPt).toContain('4 semanas e 5 dias');

    // 1º dia de Chanucá (25 Kislev) -> Hallel completo + Al HaNissim
    const chanuka = convertHebrewToGregorian(5787, months.KISLEV, 25, false);
    const chanukaLuach = getDailyLuach(chanuka.gregorian.isoDate, spSettings);
    expect(chanukaLuach.liturgical.hallel).toBe('full');
    expect(chanukaLuach.liturgical.alHaNissim).toBe('chanuka');

    // Rosh Chodesh Shvat (1 Shvat) -> Meio Hallel + Yaalê VeYavô
    const rcShvat = convertHebrewToGregorian(5787, months.SHVAT, 1, false);
    const rcLuach = getDailyLuach(rcShvat.gregorian.isoDate, spSettings);
    expect(rcLuach.liturgical.hallel).toBe('half');
    expect(rcLuach.liturgical.yaaleVeYavo).toBe(true);
  });

  it('converte Gregoriano <-> Hebraico tratando a opção após o pôr do sol', () => {
    const beforeSunset = convertGregorianToHebrew('2026-12-23', false, false);
    const afterSunset = convertGregorianToHebrew('2026-12-23', true, false);

    expect(beforeSunset.hebrew.day).toBe(13);
    expect(afterSunset.hebrew.day).toBe(14);
    expect(afterSunset.afterSunsetApplied).toBe(true);

    const roundTrip = convertHebrewToGregorian(
      beforeSunset.hebrew.year,
      beforeSunset.hebrew.month,
      beforeSunset.hebrew.day,
      false,
    );
    expect(roundTrip.gregorian.isoDate).toBe('2026-12-23');
  });

  it('gera grade mensal híbrida e mantém saída 100% serializável em JSON (pronta para ESP32)', () => {
    const cal = getMonthlyCalendar(2026, 12, spSettings);
    expect(cal.days.length % 7).toBe(0);
    expect(cal.monthNamePt).toBe('Dezembro');

    const luach = getDailyLuach('2026-12-23', spSettings);
    const cloned = JSON.parse(JSON.stringify(luach));
    expect(cloned).toEqual(luach);
  });

  it('suporta datas históricas anteriores a 1984 (ex.: 14/03/1966) sem erro no Rambam Diário', () => {
    const luach1966 = getDailyLuach('1966-03-14', spSettings);
    expect(luach1966.hebrew.day).toBe(22);
    expect(luach1966.hebrew.monthNamePt).toBe('Adar');
    expect(luach1966.hebrew.year).toBe(5726);
    expect(luach1966.zmanim.length).toBeGreaterThan(8);
    expect(luach1966.studies.some((s) => s.id === 'chumash')).toBe(true);
    expect(luach1966.studies.some((s) => s.id === 'tehillim')).toBe(true);
    expect(luach1966.studies.some((s) => s.id === 'tanya')).toBe(true);
    expect(luach1966.studies.some((s) => s.id === 'hayomYom')).toBe(true);
    // Rambam diário só foi instituído em 29/04/1984
    expect(luach1966.studies.some((s) => s.group === 'rambam')).toBe(false);

    // Data bem antiga também não deve lançar exceção
    const luach1900 = getDailyLuach('1900-01-01', spSettings);
    expect(luach1900.hebrew.year).toBe(5660);
  });

  it('gera lista anual completa de feriados (Israel vs Diáspora, ano bissexto e datas Chabad)', () => {
    // 5787 é ano bissexto -> tem Purim Katan
    const br5787 = getHolidaysForHebrewYearWithSettings(5787, spSettings);
    const il5787 = getHolidaysForHebrewYearWithSettings(5787, jerusalemSettings);

    expect(br5787.isLeapYear).toBe(true);
    expect(br5787.items.some((i) => i.id === 'purim-katan-5787')).toBe(true);
    expect(br5787.items.some((i) => i.id === 'simchat-5787')).toBe(true);
    expect(il5787.items.some((i) => i.id === 'shmini-simchat-5787')).toBe(true);
    expect(il5787.items.some((i) => i.id === 'simchat-5787')).toBe(false);

    // Pesach: 8 dias na Diáspora (15-22 Nissan), 7 dias em Israel (15-21 Nissan)
    const brPesach = br5787.items.find((i) => i.id === 'pesach-5787')!;
    const ilPesach = il5787.items.find((i) => i.id === 'pesach-5787')!;
    expect(brPesach.hebrewRangePt).toContain('15–22 de Nissan');
    expect(ilPesach.hebrewRangePt).toContain('15–21 de Nissan');

    // Inclui datas Chabad e Rosh Chodesh, ordenado cronologicamente
    expect(br5787.items.some((i) => i.category === 'chabad' && i.titlePt.includes('Yud-Tet Kislev'))).toBe(true);
    expect(br5787.items.some((i) => i.category === 'roshChodesh')).toBe(true);
    for (let i = 1; i < br5787.items.length; i++) {
      expect(br5787.items[i].startIsoDate >= br5787.items[i - 1].startIsoDate).toBe(true);
    }
  });

  it('calcula fases da lua alinhadas ao ciclo lunar hebraico (Lua Cheia em 14-15 e Lua Nova em Rosh Chodesh)', () => {
    // 24/12/2026 = 14 de Tevet de 5787 -> Lua Cheia (~99-100%)
    const fullMoonDay = getDailyLuach('2026-12-24', spSettings);
    expect(fullMoonDay.moon.illuminationPct).toBeGreaterThanOrEqual(95);
    expect(fullMoonDay.moon.labelPt).toBe('Lua Cheia');

    // 09/12/2026 = 29 de Kislev de 5787 -> Lua Nova (~0-3%)
    const newMoonDay = getDailyLuach('2026-12-09', spSettings);
    expect(newMoonDay.moon.illuminationPct).toBeLessThanOrEqual(5);

    // Em dezembro/2026 devem ocorrer 4 fases principais dentro do mês civil
    const dec2026 = getMonthlyCalendar(2026, 12, spSettings);
    const majorPhasesInMonth = dec2026.days.filter((d) => d.isCurrentMonth && d.moon.isMajorPhase);
    expect(majorPhasesInMonth.length).toBeGreaterThanOrEqual(4);
  });
});
