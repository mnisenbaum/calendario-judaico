import { HDate, getSedra } from '@hebcal/core';
import {
  DailyRambam3Event,
  DailyRambamEvent,
  PsalmsEvent,
  SeferHaMitzvotEvent,
  TanyaYomiEvent,
  dailyPsalms,
  dailyRambam1,
  dailyRambam3,
  seferHaMitzvot,
  tanyaYomi,
  tanyaYomiSefariaRef,
} from '@hebcal/learning';
import { getLeyningForParsha } from '@hebcal/leyning';
import { translateParasha, translateRambamTreatise } from '@luach/i18n';
import type { DailyStudyItem } from '../types/index.js';
import { getHayomYomReference } from '../chabad/hayomYom.js';

const TORAH_BOOKS_PT: Record<string, string> = {
  Genesis: 'Bereshit',
  Exodus: 'Shemot',
  Leviticus: 'Vayikrá',
  Numbers: 'Bamidbar',
  Deuteronomy: 'Devarim',
};

const ALIYAH_NAMES_PT: Record<number, { pt: string; he: string }> = {
  1: { pt: '1ª Aliyá (Rishon)', he: 'רִאשׁוֹן' },
  2: { pt: '2ª Aliyá (Sheni)', he: 'שֵׁנִי' },
  3: { pt: '3ª Aliyá (Shlishi)', he: 'שְׁלִישִׁי' },
  4: { pt: '4ª Aliyá (Revií)', he: 'רְבִיעִי' },
  5: { pt: '5ª Aliyá (Chamishi)', he: 'חֲמִישִׁי' },
  6: { pt: '6ª Aliyá (Shishi)', he: 'שִׁשִּׁי' },
  7: { pt: '7ª Aliyá (Shvií)', he: 'שְׁבִיעִי' },
};

const TANYA_BOOKS_PT: Record<string, string> = {
  'Likkutei Amarim': 'Likkutei Amarim',
  "Sha'ar HaYichud VeHaEmunah": 'Shaar HaYichud VeHaEmuná',
  'Iggeret HaTeshuvah': 'Igeret HaTeshuvá',
  'Iggeret HaKodesh': 'Igeret HaKodesh',
  'Kuntres Acharon': 'Kuntres Acharon',
};

function buildChabadOrgDailyUrl(isoDate: string): string {
  // Chabad.org daily study portal accepts tdate=MM/DD/YYYY
  const [y, m, d] = isoDate.split('-');
  return `https://www.chabad.org/dailystudy/default_cdo/jewish/Daily-Study.htm#tdate=${m}/${d}/${y}`;
}

export function computeDailyStudies(
  hd: HDate,
  isoDate: string,
  inIsrael: boolean,
): DailyStudyItem[] {
  const studies: DailyStudyItem[] = [];
  const chabadDailyUrl = buildChabadOrgDailyUrl(isoDate);
  const beitChabadDailyUrl = 'https://pt.chabad.org/dailystudy/default_cdo/jewish/Estudo-Dirio.htm';
  const beitChabadTehillimUrl =
    'https://pt.chabad.org/dailystudy/tehillim_cdo/jewish/Tehillim-Salmos.htm';
  const beitChabadTanyaUrl = 'https://pt.chabad.org/dailystudy/tanya.htm';
  const beitChabadRambamUrl = 'https://pt.chabad.org/dailystudy/rambam.htm';
  const chabadHayomYomUrl = 'https://www.chabad.org/dailystudy/hayomyom.htm';
  const chabadSeferHaMitzvotUrl = 'https://www.chabad.org/dailystudy/seferhamitzvos.aspx';

  // 1. CHUMASH (7 Aliyot diárias: Domingo=1 .. Shabat=7)
  const sedra = getSedra(hd.getFullYear(), inIsrael);
  const upcomingShabbat = hd.onOrAfter(6);
  const sedraResult = sedra.lookup(upcomingShabbat);
  const aliyahNum = hd.getDay() + 1; // 0(Sun)->1 .. 6(Sat)->7
  const aliyahLabel = ALIYAH_NAMES_PT[aliyahNum];

  let chumashPortionPt = `${aliyahLabel.pt}`;
  let chumashPortionHe = aliyahLabel.he;
  let chumashSefariaUrl = 'https://www.sefaria.org/texts/Tanakh/Torah';

  if (!sedraResult.chag && sedraResult.parsha.length > 0) {
    const parshaRaw = sedraResult.parsha.join('-');
    const parshaLabel = translateParasha(parshaRaw);
    const leyning = getLeyningForParsha(sedraResult.parsha);
    const aliyahData = leyning?.fullkriyah?.[String(aliyahNum) as '1'];

    if (aliyahData) {
      const bookPt = TORAH_BOOKS_PT[aliyahData.k] ?? aliyahData.k;
      chumashPortionPt = `Parashat ${parshaLabel.pt} — ${aliyahLabel.pt} (${bookPt} ${aliyahData.b}–${aliyahData.e})`;
      chumashPortionHe = `פָּרָשַׁת ${parshaLabel.he} — ${aliyahLabel.he}`;
      chumashSefariaUrl = `https://www.sefaria.org/${encodeURIComponent(aliyahData.k)}.${aliyahData.b.replace(':', '.')}-${aliyahData.e.replace(':', '.')}`;
    } else {
      chumashPortionPt = `Parashat ${parshaLabel.pt} — ${aliyahLabel.pt}`;
      chumashPortionHe = `פָּרָשַׁת ${parshaLabel.he} — ${aliyahLabel.he}`;
    }
  } else {
    chumashPortionPt = 'Semana de Yom Tov — leitura festiva da Torá';
    chumashPortionHe = 'קְרִיאַת הַתּוֹרָה לְחַג';
  }

  studies.push({
    id: 'chumash',
    group: 'chitas',
    titlePt: 'Chumash (com Rashi)',
    titleHe: 'חוּמָּשׁ',
    portionPt: chumashPortionPt,
    portionHe: chumashPortionHe,
    links: [
      { label: 'Beit Chabad (PT)', url: beitChabadDailyUrl },
      { label: 'Chabad.org', url: chabadDailyUrl },
      { label: 'Sefaria', url: chumashSefariaUrl },
    ],
  });

  // 2. TEHILLIM (ciclo mensal — une dias 29 e 30 no dia 29 em meses de 29 dias)
  try {
    const psalmsRange = dailyPsalms(hd);
    const psalmsEv = new PsalmsEvent(hd, psalmsRange);
    const [pStart, pEnd] = psalmsRange;
    const psalmsPt =
      pStart === pEnd ? `Salmo ${pStart}` : `Salmos ${pStart}–${pEnd}`;
    const is29DayCombined = hd.getDate() === 29 && hd.daysInMonth() === 29;
    studies.push({
      id: 'tehillim',
      group: 'chitas',
      titlePt: 'Tehillim (Salmos)',
      titleHe: 'תְּהִלִּים',
      portionPt: is29DayCombined
        ? `${psalmsPt} (inclui porção do dia 30)`
        : psalmsPt,
      portionHe: psalmsEv.render('he'),
      links: [
        { label: 'Beit Chabad (PT)', url: beitChabadTehillimUrl },
        { label: 'Sefaria', url: `https://www.sefaria.org/Psalms.${pStart}` },
      ],
    });
  } catch {
    // Data fora do intervalo suportado pelo ciclo
  }

  // 3. TANYA (ciclo anual 19 Kislev -> 19 Kislev)
  try {
    const tanya = tanyaYomi(hd);
    if (tanya) {
      const tanyaEv = new TanyaYomiEvent(hd, tanya);
      const bookPt = TANYA_BOOKS_PT[tanya.book] ?? tanya.book;
      const sefariaRef = tanyaYomiSefariaRef(tanya);
      studies.push({
        id: 'tanya',
        group: 'chitas',
        titlePt: 'Tanya Diário',
        titleHe: 'תַּנְיָא יוֹמִי',
        portionPt: `${bookPt}, Cap. ${tanya.chap}${tanya.verse ? ` (trecho ${tanya.verse})` : ''}`,
        portionHe: tanyaEv.render('he'),
        links: [
          { label: 'Beit Chabad (PT)', url: beitChabadTanyaUrl },
          { label: 'Chabad.org', url: chabadDailyUrl },
          ...(sefariaRef
            ? [{ label: 'Sefaria', url: `https://www.sefaria.org/${encodeURIComponent(sefariaRef)}` }]
            : []),
        ],
      });
    }
  } catch {
    // Data fora do intervalo suportado pelo ciclo
  }

  // 4. HAYOM YOM
  const hayomYom = getHayomYomReference(hd);
  studies.push({
    id: 'hayomYom',
    group: 'hayomYom',
    titlePt: 'Hayom Yom',
    titleHe: 'הַיּוֹם יוֹם',
    portionPt: hayomYom.notePt
      ? `${hayomYom.portionPt} — ${hayomYom.notePt}`
      : hayomYom.portionPt,
    portionHe: hayomYom.portionHe,
    links: [
      { label: 'Chabad.org', url: chabadHayomYomUrl },
      { label: 'Beit Chabad (PT)', url: beitChabadDailyUrl },
    ],
  });

  // 5. RAMBAM 3 CAPÍTULOS (ciclo instituído pelo Rebe em 29/04/1984 — 27 Nissan 5744)
  try {
    const r3 = dailyRambam3(hd);
    const r3Ev = new DailyRambam3Event(hd, r3);
    const r3Groups: Array<{ namePt: string; chapters: Array<string | number> }> = [];
    for (const item of r3) {
      const namePt = translateRambamTreatise(item.name);
      const last = r3Groups[r3Groups.length - 1];
      if (last && last.namePt === namePt) {
        last.chapters.push(item.perek);
      } else {
        r3Groups.push({ namePt, chapters: [item.perek] });
      }
    }
    const r3PortionPt = r3Groups
      .map((g) => {
        if (g.chapters.length === 1) return `${g.namePt}, Cap. ${g.chapters[0]}`;
        return `${g.namePt}, Caps. ${g.chapters[0]}–${g.chapters[g.chapters.length - 1]}`;
      })
      .join('; ');

    studies.push({
      id: 'rambam3',
      group: 'rambam',
      titlePt: 'Rambam — 3 Capítulos',
      titleHe: 'רַמְבַּ״ם ג׳ פְּרָקִים',
      portionPt: r3PortionPt,
      portionHe: r3Ev.render('he'),
      links: [
        { label: 'Beit Chabad (PT)', url: beitChabadRambamUrl },
        { label: 'Chabad.org', url: chabadDailyUrl },
        { label: 'Sefaria', url: 'https://www.sefaria.org/texts/Halakhah/Mishneh%20Torah' },
      ],
    });
  } catch {
    // Ciclo de Rambam 3 capítulos só existe a partir de 29/04/1984
  }

  // 6. RAMBAM 1 CAPÍTULO (ciclo instituído em 29/04/1984)
  try {
    const r1 = dailyRambam1(hd);
    const r1Ev = new DailyRambamEvent(hd, r1);
    const r1NamePt = translateRambamTreatise(r1.name);
    studies.push({
      id: 'rambam1',
      group: 'rambam',
      titlePt: 'Rambam — 1 Capítulo',
      titleHe: 'רַמְבַּ״ם פֶּרֶק אֶחָד',
      portionPt: `${r1NamePt}, Cap. ${r1.perek}`,
      portionHe: r1Ev.render('he'),
      links: [
        { label: 'Beit Chabad (PT)', url: beitChabadRambamUrl },
        { label: 'Chabad.org', url: chabadDailyUrl },
        { label: 'Sefaria', url: 'https://www.sefaria.org/texts/Halakhah/Mishneh%20Torah' },
      ],
    });
  } catch {
    // Ciclo de Rambam 1 capítulo só existe a partir de 29/04/1984
  }

  // 7. SEFER HAMITZVOT (ciclo instituído em 29/04/1984)
  try {
    const sm = seferHaMitzvot(hd);
    const smEv = new SeferHaMitzvotEvent(hd, sm);
    const smPt = smEv
      .render('en')
      .replace('Day ', 'Dia ')
      .replace('Positive Commandment', 'Mitzvá Positiva')
      .replace('Negative Commandment', 'Mitzvá Negativa')
      .replace('Positive Commandments', 'Mitzvot Positivas')
      .replace('Negative Commandments', 'Mitzvot Negativas');
    studies.push({
      id: 'seferHaMitzvot',
      group: 'rambam',
      titlePt: 'Sefer HaMitzvot',
      titleHe: 'סֵפֶר הַמִּצְווֹת',
      portionPt: smPt,
      portionHe: `יוֹם ${sm.day}`,
      links: [
        { label: 'Chabad.org', url: chabadSeferHaMitzvotUrl },
        { label: 'Sefaria', url: 'https://www.sefaria.org/Sefer_HaMitzvot' },
      ],
    });
  } catch {
    // Ciclo de Sefer HaMitzvot só existe a partir de 29/04/1984
  }

  return studies;
}
