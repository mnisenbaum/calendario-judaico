import { useMemo, useState } from 'react';
import {
  buildGpsLocation,
  searchCities,
  type CityPreset,
  type LocationConfig,
} from '@luach/calendar-core';
import { Check, LocateFixed, MapPin, Search, X } from 'lucide-react';

interface LocationModalProps {
  open: boolean;
  currentLocation: LocationConfig;
  onSelect: (location: LocationConfig) => void;
  onClose: () => void;
}

export function LocationModal({
  open,
  currentLocation,
  onSelect,
  onClose,
}: LocationModalProps) {
  const [query, setQuery] = useState('');
  const [gpsStatus, setGpsStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [gpsError, setGpsError] = useState<string | null>(null);

  const filtered = useMemo(() => searchCities(query), [query]);

  const grouped = useMemo(() => {
    const brazil: CityPreset[] = [];
    const israel: CityPreset[] = [];
    const world: CityPreset[] = [];

    for (const city of filtered) {
      if (city.country === 'Brasil') brazil.push(city);
      else if (city.inIsrael) israel.push(city);
      else world.push(city);
    }
    return { brazil, israel, world };
  }, [filtered]);

  if (!open) return null;

  const handleUseGps = () => {
    if (!('geolocation' in navigator)) {
      setGpsStatus('error');
      setGpsError('Geolocalização não disponível neste navegador.');
      return;
    }

    setGpsStatus('loading');
    setGpsError(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/Sao_Paulo';
        const loc = buildGpsLocation(pos.coords.latitude, pos.coords.longitude, tz);
        setGpsStatus('idle');
        onSelect(loc);
        onClose();
      },
      () => {
        setGpsStatus('error');
        setGpsError('Não foi possível obter o GPS. Selecione uma cidade na lista abaixo.');
      },
      { enableHighAccuracy: false, timeout: 8000 },
    );
  };

  const renderGroup = (title: string, items: CityPreset[]) => {
    if (items.length === 0) return null;
    return (
      <div className="mb-4 last:mb-0">
        <h3
          className="px-2 pb-1.5 text-xs font-semibold uppercase tracking-wider"
          style={{ color: 'var(--text-muted)' }}
        >
          {title}
        </h3>
        <div className="space-y-1">
          {items.map((city) => {
            const isSelected = currentLocation.id === city.id && !currentLocation.isGps;
            return (
              <button
                key={city.id}
                type="button"
                onClick={() => {
                  onSelect({ ...city });
                  onClose();
                }}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors"
                style={{
                  backgroundColor: isSelected ? 'var(--color-primary-soft)' : 'transparent',
                }}
              >
                <div>
                  <div className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                    {city.name}
                    {city.stateOrRegion ? `, ${city.stateOrRegion}` : ''}
                  </div>
                  <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    {city.country} · Velas: {city.defaultCandleLightingMins} min ·{' '}
                    {city.inIsrael ? 'Israel' : 'Diáspora'}
                  </div>
                </div>
                {isSelected && <Check className="h-4 w-4 shrink-0" style={{ color: 'var(--color-primary)' }} />}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Selecionar localização"
      onClick={onClose}
    >
      <div
        className="flex max-h-[86dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl sm:rounded-2xl"
        style={{
          backgroundColor: 'var(--bg-surface-elevated)',
          border: '1px solid var(--border-subtle)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center justify-between border-b px-5 py-4"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-2">
            <MapPin className="h-5 w-5" style={{ color: 'var(--color-primary)' }} />
            <h2 className="font-serif-editorial text-lg font-semibold">Selecionar Cidade</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 transition-opacity hover:opacity-75"
            aria-label="Fechar"
          >
            <X className="h-5 w-5" style={{ color: 'var(--text-secondary)' }} />
          </button>
        </div>

        <div className="space-y-3 border-b p-4" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
              style={{ color: 'var(--text-muted)' }}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar cidade (ex.: São Paulo, Jerusalém, Nova York)..."
              className="w-full rounded-xl py-2.5 pl-9 pr-3 text-sm outline-none"
              style={{
                backgroundColor: 'var(--bg-primary)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
              autoFocus
            />
          </div>

          <button
            type="button"
            onClick={handleUseGps}
            disabled={gpsStatus === 'loading'}
            className="flex w-full items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-opacity hover:opacity-90 disabled:opacity-60"
            style={{
              backgroundColor: 'var(--color-primary)',
              color: '#FAF8F4',
            }}
          >
            <LocateFixed className="h-4 w-4" />
            {gpsStatus === 'loading'
              ? 'Obtendo localização via GPS...'
              : 'Usar minha localização atual (GPS)'}
          </button>

          {gpsError && (
            <p className="text-xs" style={{ color: 'var(--color-warning)' }}>
              {gpsError}
            </p>
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm" style={{ color: 'var(--text-secondary)' }}>
              Nenhuma cidade encontrada para &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <>
              {renderGroup('Brasil', grouped.brazil)}
              {renderGroup('Israel', grouped.israel)}
              {renderGroup('Comunidades Internacionais', grouped.world)}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
