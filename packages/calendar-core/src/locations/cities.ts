import type { CityPreset, LocationConfig } from '../types/index.js';

export const CITIES: CityPreset[] = [
  // Brasil
  {
    id: 'br-sao-paulo',
    name: 'São Paulo',
    stateOrRegion: 'SP',
    country: 'Brasil',
    latitude: -23.5505,
    longitude: -46.6333,
    elevation: 760,
    timezone: 'America/Sao_Paulo',
    inIsrael: false,
    defaultCandleLightingMins: 18,
  },
  {
    id: 'br-rio-de-janeiro',
    name: 'Rio de Janeiro',
    stateOrRegion: 'RJ',
    country: 'Brasil',
    latitude: -22.9068,
    longitude: -43.1729,
    elevation: 11,
    timezone: 'America/Sao_Paulo',
    inIsrael: false,
    defaultCandleLightingMins: 18,
  },
  {
    id: 'br-porto-alegre',
    name: 'Porto Alegre',
    stateOrRegion: 'RS',
    country: 'Brasil',
    latitude: -30.0346,
    longitude: -51.2177,
    elevation: 10,
    timezone: 'America/Sao_Paulo',
    inIsrael: false,
    defaultCandleLightingMins: 18,
  },
  {
    id: 'br-belo-horizonte',
    name: 'Belo Horizonte',
    stateOrRegion: 'MG',
    country: 'Brasil',
    latitude: -19.9167,
    longitude: -43.9345,
    elevation: 852,
    timezone: 'America/Sao_Paulo',
    inIsrael: false,
    defaultCandleLightingMins: 18,
  },
  {
    id: 'br-curitiba',
    name: 'Curitiba',
    stateOrRegion: 'PR',
    country: 'Brasil',
    latitude: -25.4284,
    longitude: -49.2733,
    elevation: 935,
    timezone: 'America/Sao_Paulo',
    inIsrael: false,
    defaultCandleLightingMins: 18,
  },
  {
    id: 'br-brasilia',
    name: 'Brasília',
    stateOrRegion: 'DF',
    country: 'Brasil',
    latitude: -15.7975,
    longitude: -47.8919,
    elevation: 1172,
    timezone: 'America/Sao_Paulo',
    inIsrael: false,
    defaultCandleLightingMins: 18,
  },
  {
    id: 'br-salvador',
    name: 'Salvador',
    stateOrRegion: 'BA',
    country: 'Brasil',
    latitude: -12.9714,
    longitude: -38.5014,
    elevation: 8,
    timezone: 'America/Bahia',
    inIsrael: false,
    defaultCandleLightingMins: 18,
  },
  {
    id: 'br-recife',
    name: 'Recife',
    stateOrRegion: 'PE',
    country: 'Brasil',
    latitude: -8.0476,
    longitude: -34.877,
    elevation: 4,
    timezone: 'America/Recife',
    inIsrael: false,
    defaultCandleLightingMins: 18,
  },
  {
    id: 'br-fortaleza',
    name: 'Fortaleza',
    stateOrRegion: 'CE',
    country: 'Brasil',
    latitude: -3.7319,
    longitude: -38.5267,
    elevation: 16,
    timezone: 'America/Fortaleza',
    inIsrael: false,
    defaultCandleLightingMins: 18,
  },
  {
    id: 'br-campinas',
    name: 'Campinas',
    stateOrRegion: 'SP',
    country: 'Brasil',
    latitude: -22.9099,
    longitude: -47.0626,
    elevation: 685,
    timezone: 'America/Sao_Paulo',
    inIsrael: false,
    defaultCandleLightingMins: 18,
  },
  {
    id: 'br-florianopolis',
    name: 'Florianópolis',
    stateOrRegion: 'SC',
    country: 'Brasil',
    latitude: -27.5954,
    longitude: -48.548,
    elevation: 3,
    timezone: 'America/Sao_Paulo',
    inIsrael: false,
    defaultCandleLightingMins: 18,
  },
  {
    id: 'br-santos',
    name: 'Santos',
    stateOrRegion: 'SP',
    country: 'Brasil',
    latitude: -23.9608,
    longitude: -46.3336,
    elevation: 2,
    timezone: 'America/Sao_Paulo',
    inIsrael: false,
    defaultCandleLightingMins: 18,
  },
  {
    id: 'br-manaus',
    name: 'Manaus',
    stateOrRegion: 'AM',
    country: 'Brasil',
    latitude: -3.119,
    longitude: -60.0217,
    elevation: 92,
    timezone: 'America/Manaus',
    inIsrael: false,
    defaultCandleLightingMins: 18,
  },
  {
    id: 'br-belem',
    name: 'Belém',
    stateOrRegion: 'PA',
    country: 'Brasil',
    latitude: -1.4558,
    longitude: -48.4902,
    elevation: 10,
    timezone: 'America/Belem',
    inIsrael: false,
    defaultCandleLightingMins: 18,
  },
  {
    id: 'br-goiania',
    name: 'Goiânia',
    stateOrRegion: 'GO',
    country: 'Brasil',
    latitude: -16.6869,
    longitude: -49.2648,
    elevation: 749,
    timezone: 'America/Sao_Paulo',
    inIsrael: false,
    defaultCandleLightingMins: 18,
  },

  // Israel
  {
    id: 'il-jerusalem',
    name: 'Jerusalém',
    country: 'Israel',
    latitude: 31.7683,
    longitude: 35.2137,
    elevation: 754,
    timezone: 'Asia/Jerusalem',
    inIsrael: true,
    defaultCandleLightingMins: 40,
  },
  {
    id: 'il-tel-aviv',
    name: 'Tel Aviv',
    country: 'Israel',
    latitude: 32.0853,
    longitude: 34.7818,
    elevation: 5,
    timezone: 'Asia/Jerusalem',
    inIsrael: true,
    defaultCandleLightingMins: 20,
  },
  {
    id: 'il-kfar-chabad',
    name: 'Kfar Chabad',
    country: 'Israel',
    latitude: 31.9922,
    longitude: 34.8516,
    elevation: 35,
    timezone: 'Asia/Jerusalem',
    inIsrael: true,
    defaultCandleLightingMins: 20,
  },
  {
    id: 'il-tzfat',
    name: 'Tzfat (Safed)',
    country: 'Israel',
    latitude: 32.9646,
    longitude: 35.496,
    elevation: 840,
    timezone: 'Asia/Jerusalem',
    inIsrael: true,
    defaultCandleLightingMins: 30,
  },
  {
    id: 'il-haifa',
    name: 'Haifa',
    country: 'Israel',
    latitude: 32.794,
    longitude: 34.9896,
    elevation: 250,
    timezone: 'Asia/Jerusalem',
    inIsrael: true,
    defaultCandleLightingMins: 30,
  },
  {
    id: 'il-petach-tikva',
    name: 'Petach Tikva',
    country: 'Israel',
    latitude: 32.084,
    longitude: 34.8878,
    elevation: 50,
    timezone: 'Asia/Jerusalem',
    inIsrael: true,
    defaultCandleLightingMins: 40,
  },
  {
    id: 'il-beer-sheva',
    name: "Be'er Sheva",
    country: 'Israel',
    latitude: 31.2518,
    longitude: 34.7913,
    elevation: 260,
    timezone: 'Asia/Jerusalem',
    inIsrael: true,
    defaultCandleLightingMins: 20,
  },
  {
    id: 'il-raanana',
    name: "Ra'anana",
    country: 'Israel',
    latitude: 32.1848,
    longitude: 34.8713,
    elevation: 45,
    timezone: 'Asia/Jerusalem',
    inIsrael: true,
    defaultCandleLightingMins: 20,
  },

  // Comunidades Internacionais
  {
    id: 'us-new-york',
    name: 'Nova York (Crown Heights)',
    stateOrRegion: 'NY',
    country: 'Estados Unidos',
    latitude: 40.6694,
    longitude: -73.9422,
    elevation: 24,
    timezone: 'America/New_York',
    inIsrael: false,
    defaultCandleLightingMins: 18,
  },
  {
    id: 'us-miami',
    name: 'Miami',
    stateOrRegion: 'FL',
    country: 'Estados Unidos',
    latitude: 25.7617,
    longitude: -80.1918,
    elevation: 2,
    timezone: 'America/New_York',
    inIsrael: false,
    defaultCandleLightingMins: 18,
  },
  {
    id: 'us-los-angeles',
    name: 'Los Angeles',
    stateOrRegion: 'CA',
    country: 'Estados Unidos',
    latitude: 34.0522,
    longitude: -118.2437,
    elevation: 89,
    timezone: 'America/Los_Angeles',
    inIsrael: false,
    defaultCandleLightingMins: 18,
  },
  {
    id: 'ar-buenos-aires',
    name: 'Buenos Aires',
    country: 'Argentina',
    latitude: -34.6037,
    longitude: -58.3816,
    elevation: 25,
    timezone: 'America/Argentina/Buenos_Aires',
    inIsrael: false,
    defaultCandleLightingMins: 18,
  },
  {
    id: 'uy-montevideo',
    name: 'Montevidéu',
    country: 'Uruguai',
    latitude: -34.9011,
    longitude: -56.1645,
    elevation: 43,
    timezone: 'America/Montevideo',
    inIsrael: false,
    defaultCandleLightingMins: 18,
  },
  {
    id: 'cl-santiago',
    name: 'Santiago',
    country: 'Chile',
    latitude: -33.4489,
    longitude: -70.6693,
    elevation: 570,
    timezone: 'America/Santiago',
    inIsrael: false,
    defaultCandleLightingMins: 18,
  },
  {
    id: 'pt-lisboa',
    name: 'Lisboa',
    country: 'Portugal',
    latitude: 38.7223,
    longitude: -9.1393,
    elevation: 2,
    timezone: 'Europe/Lisbon',
    inIsrael: false,
    defaultCandleLightingMins: 18,
  },
  {
    id: 'gb-london',
    name: 'Londres',
    country: 'Reino Unido',
    latitude: 51.5072,
    longitude: -0.1276,
    elevation: 11,
    timezone: 'Europe/London',
    inIsrael: false,
    defaultCandleLightingMins: 18,
  },
  {
    id: 'fr-paris',
    name: 'Paris',
    country: 'França',
    latitude: 48.8566,
    longitude: 2.3522,
    elevation: 35,
    timezone: 'Europe/Paris',
    inIsrael: false,
    defaultCandleLightingMins: 18,
  },
  {
    id: 'be-antwerp',
    name: 'Antuérpia',
    country: 'Bélgica',
    latitude: 51.2194,
    longitude: 4.4025,
    elevation: 7,
    timezone: 'Europe/Brussels',
    inIsrael: false,
    defaultCandleLightingMins: 18,
  },
  {
    id: 'ca-toronto',
    name: 'Toronto',
    country: 'Canadá',
    latitude: 43.6532,
    longitude: -79.3832,
    elevation: 76,
    timezone: 'America/Toronto',
    inIsrael: false,
    defaultCandleLightingMins: 18,
  },
  {
    id: 'au-melbourne',
    name: 'Melbourne',
    country: 'Austrália',
    latitude: -37.8136,
    longitude: 144.9631,
    elevation: 31,
    timezone: 'Australia/Melbourne',
    inIsrael: false,
    defaultCandleLightingMins: 18,
  },
  {
    id: 'za-johannesburg',
    name: 'Joanesburgo',
    country: 'África do Sul',
    latitude: -26.2041,
    longitude: 28.0473,
    elevation: 1753,
    timezone: 'Africa/Johannesburg',
    inIsrael: false,
    defaultCandleLightingMins: 18,
  },
];

export const DEFAULT_CITY: CityPreset = CITIES[0]; // São Paulo, SP

export function getCityById(id: string): CityPreset | undefined {
  return CITIES.find((c) => c.id === id);
}

export function searchCities(query: string): CityPreset[] {
  const normalized = query
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  if (!normalized) return CITIES;

  return CITIES.filter((city) => {
    const haystack = `${city.name} ${city.stateOrRegion ?? ''} ${city.country}`
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
    return haystack.includes(normalized);
  });
}

/**
 * Heuristic bounding check for Israel when coordinates come from browser GPS.
 */
export function isCoordinateInIsrael(latitude: number, longitude: number): boolean {
  return latitude >= 29.45 && latitude <= 33.35 && longitude >= 34.2 && longitude <= 35.9;
}

export function findNearestCity(latitude: number, longitude: number): {
  city: CityPreset;
  distanceKm: number;
} {
  let best = CITIES[0];
  let bestDist = Number.POSITIVE_INFINITY;

  for (const city of CITIES) {
    const dLat = ((city.latitude - latitude) * Math.PI) / 180;
    const dLon = ((city.longitude - longitude) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((latitude * Math.PI) / 180) *
        Math.cos((city.latitude * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const dist = 6371 * c;
    if (dist < bestDist) {
      bestDist = dist;
      best = city;
    }
  }

  return { city: best, distanceKm: bestDist };
}

export function buildGpsLocation(
  latitude: number,
  longitude: number,
  timezone: string,
): LocationConfig {
  const nearest = findNearestCity(latitude, longitude);
  if (nearest.distanceKm <= 35) {
    return {
      ...nearest.city,
      latitude,
      longitude,
      timezone,
      isGps: true,
    };
  }
  const inIsrael = isCoordinateInIsrael(latitude, longitude);
  return {
    name: `Localização atual (${latitude.toFixed(2)}, ${longitude.toFixed(2)})`,
    country: inIsrael ? 'Israel' : undefined,
    latitude,
    longitude,
    elevation: 0,
    timezone,
    inIsrael,
    defaultCandleLightingMins: inIsrael ? 20 : 18,
    isGps: true,
  };
}
