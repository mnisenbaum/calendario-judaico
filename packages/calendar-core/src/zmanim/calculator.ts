import { ComprehensiveZmanimCalendar, DateTime as KzDateTime, GeoLocation } from 'kosher-zmanim';
import { ZMAN_LABELS } from '@luach/i18n';
import type { LuachSettings, ZmanItem, ZmanimOpinion } from '../types/index.js';
import { formatTimeInZone } from '../utils/date.js';

export interface ZmanimCalculationResult {
  items: ZmanItem[];
  sunsetEpochMs: number | null;
  candleLighting: { iso: string | null; hhmm: string | null; epochMs: number | null };
  tzeitShabat: { iso: string | null; hhmm: string | null; epochMs: number | null };
  rabbeinuTam: { iso: string | null; hhmm: string | null; epochMs: number | null };
}

function createCalendar(
  isoDate: string,
  settings: LuachSettings,
  useElevation: boolean,
): ComprehensiveZmanimCalendar {
  const { location } = settings;
  // Padrão Alter Rebbe / Luach Colel Chabad: nível do mar (0m)
  const elevation = useElevation ? Math.max(0, location.elevation) : 0;
  const geo = new GeoLocation(
    location.name,
    location.latitude,
    location.longitude,
    elevation,
    location.timezone,
  );

  const czc = new ComprehensiveZmanimCalendar(geo);
  const [y, m, d] = isoDate.split('-').map(Number);
  czc.setLocalDate(KzDateTime.fromObject({ year: y, month: m, day: d }, { zone: location.timezone }));
  return czc;
}

function selectByOpinion<T>(
  opinion: ZmanimOpinion,
  values: { baalHatanya: T; gra: T; mga: T },
): T {
  return values[opinion];
}

export function calculateZmanimForDate(
  isoDate: string,
  settings: LuachSettings,
  options: {
    hasCandleLighting: boolean;
    hasShabatOrYomTovExit: boolean;
  },
): ZmanimCalculationResult {
  const tz = settings.location.timezone;
  const opinion = settings.zmanimOpinion;
  const compare = settings.showOpinionComparison;

  // Baal HaTanya e padrão Chabad usam nível do mar (0m)
  const czc = createCalendar(isoDate, settings, false);

  const candleMins =
    settings.customCandleLightingMins ?? settings.location.defaultCandleLightingMins;

  // Raw times per opinion
  const alosBT = formatTimeInZone(czc.getAlosBaalHatanya(), tz);
  const alosGRA = formatTimeInZone(czc.getAlos16Point1Degrees(), tz);
  const alosMGA = formatTimeInZone(czc.getAlos72Minutes(), tz);

  const misheyakir = formatTimeInZone(czc.getMisheyakir10Point2Degrees(), tz);
  const netz = formatTimeInZone(czc.getSeaLevelSunrise(), tz);

  const shmaBT = formatTimeInZone(czc.getSofZmanShmaBaalHatanya(), tz);
  const shmaGRA = formatTimeInZone(czc.getSofZmanShmaGRA(), tz);
  const shmaMGA = formatTimeInZone(czc.getSofZmanShmaMGA72Minutes(), tz);

  const tfilaBT = formatTimeInZone(czc.getSofZmanTfilaBaalHatanya(), tz);
  const tfilaGRA = formatTimeInZone(czc.getSofZmanTfilaGRA(), tz);
  const tfilaMGA = formatTimeInZone(czc.getSofZmanTfilaMGA72Minutes(), tz);

  const chatzot = formatTimeInZone(czc.getChatzosHayom(), tz);

  const minchaGedolaBT = formatTimeInZone(czc.getMinchaGedolaBaalHatanya(), tz);
  const minchaGedolaGRA = formatTimeInZone(czc.getMinchaGedolaGRA(), tz);
  const minchaGedolaMGA = formatTimeInZone(czc.getMinchaGedola72Minutes(), tz);

  const minchaKetanaBT = formatTimeInZone(czc.getMinchaKetanaBaalHatanya(), tz);
  const minchaKetanaGRA = formatTimeInZone(czc.getMinchaKetanaGRA(), tz);
  const minchaKetanaMGA = formatTimeInZone(czc.getMinchaKetana72Minutes(), tz);

  const plagBT = formatTimeInZone(czc.getPlagHaminchaBaalHatanya(), tz);
  const plagGRA = formatTimeInZone(czc.getPlagHaminchaGRA(), tz);
  const plagMGA = formatTimeInZone(czc.getPlagHamincha72Minutes(), tz);

  const sunsetDt = czc.getSeaLevelSunset();
  const shkia = formatTimeInZone(sunsetDt, tz);

  const candleDt = sunsetDt ? sunsetDt.minus({ minutes: candleMins }) : null;
  const candleLighting = formatTimeInZone(candleDt, tz);

  const tzeitBT = formatTimeInZone(czc.getTzaisBaalHatanya(), tz);
  const tzeitGRA = formatTimeInZone(czc.getTzaisGeonim8Point5Degrees(), tz);
  const tzeitMGA = formatTimeInZone(czc.getTzais72Minutes(), tz);

  const tzeitShabat = formatTimeInZone(czc.getTzaisGeonim8Point5Degrees(), tz);
  const rabbeinuTam = formatTimeInZone(czc.getTzais72Minutes(), tz);
  const chatzotHaLaila = formatTimeInZone(czc.getChatzosHalayla(), tz);

  const makeItem = (
    id: ZmanItem['id'],
    selected: { iso: string | null; hhmm: string | null; epochMs: number | null },
    extra?: {
      isHighlight?: boolean;
      comparison?: ZmanItem['comparison'];
      descriptionOverride?: string;
    },
  ): ZmanItem => {
    const label = ZMAN_LABELS[id];
    return {
      id,
      labelPt: label.pt,
      labelHe: label.he,
      descriptionPt: extra?.descriptionOverride ?? label.descriptionPt,
      isoTimestamp: selected.iso,
      formattedTime: selected.hhmm,
      epochMs: selected.epochMs,
      isHighlight: extra?.isHighlight,
      comparison: compare ? extra?.comparison : undefined,
    };
  };

  const items: ZmanItem[] = [
    makeItem('alot', selectByOpinion(opinion, { baalHatanya: alosBT, gra: alosGRA, mga: alosMGA }), {
      comparison: { baalHatanya: alosBT.hhmm, gra: alosGRA.hhmm, mga: alosMGA.hhmm },
    }),
    makeItem('misheyakir', misheyakir),
    makeItem('netz', netz),
    makeItem(
      'sofZmanShma',
      selectByOpinion(opinion, { baalHatanya: shmaBT, gra: shmaGRA, mga: shmaMGA }),
      {
        isHighlight: true,
        comparison: { baalHatanya: shmaBT.hhmm, gra: shmaGRA.hhmm, mga: shmaMGA.hhmm },
      },
    ),
    makeItem(
      'sofZmanTfila',
      selectByOpinion(opinion, { baalHatanya: tfilaBT, gra: tfilaGRA, mga: tfilaMGA }),
      {
        comparison: { baalHatanya: tfilaBT.hhmm, gra: tfilaGRA.hhmm, mga: tfilaMGA.hhmm },
      },
    ),
    makeItem('chatzot', chatzot),
    makeItem(
      'minchaGedola',
      selectByOpinion(opinion, {
        baalHatanya: minchaGedolaBT,
        gra: minchaGedolaGRA,
        mga: minchaGedolaMGA,
      }),
      {
        comparison: {
          baalHatanya: minchaGedolaBT.hhmm,
          gra: minchaGedolaGRA.hhmm,
          mga: minchaGedolaMGA.hhmm,
        },
      },
    ),
    makeItem(
      'minchaKetana',
      selectByOpinion(opinion, {
        baalHatanya: minchaKetanaBT,
        gra: minchaKetanaGRA,
        mga: minchaKetanaMGA,
      }),
      {
        comparison: {
          baalHatanya: minchaKetanaBT.hhmm,
          gra: minchaKetanaGRA.hhmm,
          mga: minchaKetanaMGA.hhmm,
        },
      },
    ),
    makeItem(
      'plagHaMincha',
      selectByOpinion(opinion, { baalHatanya: plagBT, gra: plagGRA, mga: plagMGA }),
      {
        comparison: { baalHatanya: plagBT.hhmm, gra: plagGRA.hhmm, mga: plagMGA.hhmm },
      },
    ),
  ];

  if (options.hasCandleLighting) {
    items.push(
      makeItem('candleLighting', candleLighting, {
        isHighlight: true,
        descriptionOverride: `Acendimento de velas (${candleMins} min antes da Shkiá)`,
      }),
    );
  }

  items.push(makeItem('shkia', shkia, { isHighlight: true }));

  items.push(
    makeItem('tzeit', selectByOpinion(opinion, { baalHatanya: tzeitBT, gra: tzeitGRA, mga: tzeitMGA }), {
      comparison: { baalHatanya: tzeitBT.hhmm, gra: tzeitGRA.hhmm, mga: tzeitMGA.hhmm },
    }),
  );

  if (options.hasShabatOrYomTovExit) {
    items.push(makeItem('tzeitShabat', tzeitShabat, { isHighlight: true }));
  }

  if (settings.showRabbeinuTam) {
    items.push(makeItem('rabbeinuTam', rabbeinuTam));
  }

  items.push(makeItem('chatzotHaLaila', chatzotHaLaila));

  return {
    items,
    sunsetEpochMs: shkia.epochMs,
    candleLighting,
    tzeitShabat,
    rabbeinuTam,
  };
}
