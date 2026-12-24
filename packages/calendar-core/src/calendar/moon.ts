import { DateTime } from 'luxon';
import type { MoonPhaseId, MoonPhaseInfo } from '../types/index.js';

/**
 * Constantes astronômicas do mês sinódico (Meeus):
 * Lua Nova de referência: 6 de janeiro de 2000 às 18:14 UTC
 * Duração média da lunação: 29,530588853 dias
 */
const SYNODIC_MONTH_DAYS = 29.530588853;
const REF_NEW_MOON_MS = Date.UTC(2000, 0, 6, 18, 14, 0);
const MS_PER_DAY = 86_400_000;

const PHASE_LABELS: Record<MoonPhaseId, { pt: string; he: string }> = {
  new: { pt: 'Lua Nova', he: 'מוֹלָד / יָרֵחַ חָדָשׁ' },
  waxingCrescent: { pt: 'Lua Crescente', he: 'יָרֵחַ מִתְמַלֵּא' },
  firstQuarter: { pt: 'Quarto Crescente', he: 'רֶבַע רִאשׁוֹן' },
  waxingGibbous: { pt: 'Crescente Gibosa', he: 'יָרֵחַ כִּמְעַט מָלֵא' },
  full: { pt: 'Lua Cheia', he: 'יָרֵחַ מָלֵא' },
  waningGibbous: { pt: 'Minguante Gibosa', he: 'יָרֵחַ מִתְמַעֵט' },
  lastQuarter: { pt: 'Quarto Minguante', he: 'רֶבַע אַחֲרוֹן' },
  waningCrescent: { pt: 'Lua Minguante', he: 'סוֹף הַחֹדֶשׁ' },
};

function rawLunarCycles(epochMs: number): number {
  return (epochMs - REF_NEW_MOON_MS) / (SYNODIC_MONTH_DAYS * MS_PER_DAY);
}

function normalizedPhase(epochMs: number): number {
  const c = rawLunarCycles(epochMs);
  return ((c % 1) + 1) % 1;
}

function classifyPhase(angle: number): MoonPhaseId {
  if (angle < 0.03 || angle >= 0.97) return 'new';
  if (angle < 0.22) return 'waxingCrescent';
  if (angle < 0.28) return 'firstQuarter';
  if (angle < 0.47) return 'waxingGibbous';
  if (angle < 0.53) return 'full';
  if (angle < 0.72) return 'waningGibbous';
  if (angle < 0.78) return 'lastQuarter';
  return 'waningCrescent';
}

function detectMajorPhaseCrossing(
  startMs: number,
  endMs: number,
): 'new' | 'firstQuarter' | 'full' | 'lastQuarter' | null {
  const cStart = rawLunarCycles(startMs);
  const cEnd = rawLunarCycles(endMs);

  const quarters: Array<{ offset: number; id: 'new' | 'firstQuarter' | 'full' | 'lastQuarter' }> = [
    { offset: 0.0, id: 'new' },
    { offset: 0.25, id: 'firstQuarter' },
    { offset: 0.5, id: 'full' },
    { offset: 0.75, id: 'lastQuarter' },
  ];

  for (const q of quarters) {
    const kStart = Math.floor(cStart - q.offset);
    const kEnd = Math.floor(cEnd - q.offset);
    if (kEnd > kStart) {
      return q.id;
    }
  }
  return null;
}

/**
 * Calcula a fase lunar, percentual de iluminação e se há uma das 4 fases principais
 * para uma data civil (YYYY-MM-DD) no fuso horário IANA informado.
 */
export function computeMoonPhase(isoDate: string, timezone: string): MoonPhaseInfo {
  const [y, m, d] = isoDate.split('-').map(Number);
  const startOfDay = DateTime.fromObject({ year: y, month: m, day: d, hour: 0, minute: 0, second: 0 }, { zone: timezone });
  const endOfDay = startOfDay.plus({ days: 1 });
  const middayMs = startOfDay.plus({ hours: 12 }).toMillis();

  const phaseAngle = normalizedPhase(middayMs);
  const illuminationPct = Math.round(((1 - Math.cos(2 * Math.PI * phaseAngle)) / 2) * 100);
  const lunarAgeDays = Number((phaseAngle * SYNODIC_MONTH_DAYS).toFixed(1));

  const majorPhaseId = detectMajorPhaseCrossing(startOfDay.toMillis(), endOfDay.toMillis());
  const effectivePhase: MoonPhaseId = majorPhaseId ?? classifyPhase(phaseAngle);
  const labels = PHASE_LABELS[effectivePhase];

  return {
    phase: effectivePhase,
    phaseAngle: Number(phaseAngle.toFixed(4)),
    illuminationPct,
    lunarAgeDays,
    labelPt: labels.pt,
    labelHe: labels.he,
    isMajorPhase: majorPhaseId !== null,
    majorPhaseId,
    majorPhaseLabelPt: majorPhaseId ? PHASE_LABELS[majorPhaseId].pt : null,
  };
}
