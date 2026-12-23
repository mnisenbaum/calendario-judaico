import { HDate, months } from '@hebcal/core';
import { translateHebrewMonth } from '@luach/i18n';

export interface HayomYomReference {
  portionPt: string;
  portionHe: string;
  notePt?: string;
}

/**
 * Mapeia a data hebraica atual para a entrada correspondente do Hayom Yom.
 * O Hayom Yom foi compilado pelo Rebe para o ano 5703 (ano bissexto, iniciando em 19 Kislev).
 * - Em anos bissextos: corresponde diretamente ao dia/mês atual (Adar I e Adar II possuem entradas próprias).
 * - Em anos comuns (não-bissextos): durante o mês de Adar, segundo o índice oficial Chabad,
 *   lê-se a entrada de Adar I e também a de Adar II correspondente (e em meses de 29 dias como
 *   Cheshvan/Kislev quando há 30 em 5703, ou vice-versa, indica-se a referência do dia).
 */
export function getHayomYomReference(hd: HDate): HayomYomReference {
  const day = hd.getDate();
  const m = hd.getMonth();
  const isLeap = hd.isLeapYear();

  if (!isLeap && m === months.ADAR_I) {
    // Em ano comum, Adar (m === ADAR_I em Hebcal) corresponde às entradas de Adar I e Adar II do ano 5703
    if (day === 30) {
      return {
        portionPt: '30 de Adar I (ano comum)',
        portionHe: 'ל׳ אֲדָר א׳',
        notePt: 'Mapeamento de ano não-bissexto',
      };
    }
    return {
      portionPt: `${day} de Adar I e ${day} de Adar II`,
      portionHe: `${hd.renderGematriya().split(' ')[0]} אֲדָר א׳ וְאֲדָר ב׳`,
      notePt: 'Em anos comuns lê-se ambas as entradas de Adar do Hayom Yom (5703)',
    };
  }

  const monthLabel = translateHebrewMonth(hd.getMonthName());
  const dayHe = hd.renderGematriya().split(' ')[0];

  // Em 5703 Cheshvan teve 29 dias e Kislev teve 30 dias
  if (m === months.CHESHVAN && day === 30) {
    return {
      portionPt: '30 de Cheshvan (1º dia de Rosh Chodesh Kislev)',
      portionHe: `${dayHe} ${monthLabel.he}`,
      notePt: 'Em 5703 Cheshvan teve 29 dias; consulte as entradas de 29 Cheshvan / 1 Kislev',
    };
  }

  if (m === months.KISLEV && day === 29 && hd.daysInMonth() === 29) {
    return {
      portionPt: '29 e 30 de Kislev',
      portionHe: `כ״ט–ל׳ ${monthLabel.he}`,
      notePt: 'Mês de Kislev com 29 dias — lê-se também a entrada de 30 de Kislev',
    };
  }

  return {
    portionPt: `${day} de ${monthLabel.pt}`,
    portionHe: `${dayHe} ${monthLabel.he}`,
  };
}
