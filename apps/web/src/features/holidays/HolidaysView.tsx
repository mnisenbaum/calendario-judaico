import { useMemo, useState } from 'react';
import {
  getHolidaysForHebrewYearWithSettings,
  type HolidayFilterCategory,
  type LuachSettings,
  type YearlyHolidayItem,
} from '@luach/calendar-core';
import {
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Moon,
  Sparkles,
  Star,
} from 'lucide-react';

interface HolidaysViewProps {
  settings: LuachSettings;
  todayIso: string;
  currentHebrewYear: number;
  onOpenDateInLuach: (isoDate: string) => void;
}

type FilterOption = 'holidays' | 'all' | 'yomTov' | 'fast' | 'chabad' | 'roshChodesh';

function diffDaysIso(fromIso: string, toIso: string): number {
  const [fy, fm, fd] = fromIso.split('-').map(Number);
  const [ty, tm, td] = toIso.split('-').map(Number);
  const fromUtc = Date.UTC(fy, fm - 1, fd);
  const toUtc = Date.UTC(ty, tm - 1, td);
  return Math.round((toUtc - fromUtc) / 86_400_000);
}

function getRelativeBadge(item: YearlyHolidayItem, todayIso: string): {
  label: string;
  highlight: boolean;
  past: boolean;
} {
  if (todayIso >= item.startIsoDate && todayIso <= item.endIsoDate) {
    return { label: 'Agora', highlight: true, past: false };
  }
  const days = diffDaysIso(todayIso, item.startIsoDate);
  if (days < 0) {
    return { label: 'Já ocorreu', highlight: false, past: true };
  }
  if (days === 1) {
    return { label: 'Amanhã', highlight: true, past: false };
  }
  return { label: `em ${days} dias`, highlight: days <= 14, past: false };
}

function getCategoryBadge(category: HolidayFilterCategory): {
  label: string;
  bg: string;
  color: string;
} {
  switch (category) {
    case 'yomTov':
      return {
        label: 'Yom Tov',
        bg: 'var(--color-primary-soft)',
        color: 'var(--color-primary)',
      };
    case 'minorHoliday':
      return {
        label: 'Feriado',
        bg: 'var(--color-accent-soft)',
        color: 'var(--color-warning)',
      };
    case 'fast':
      return {
        label: 'Jejum',
        bg: 'var(--bg-secondary)',
        color: 'var(--text-primary)',
      };
    case 'chabad':
      return {
        label: 'Chabad',
        bg: 'var(--color-accent-soft)',
        color: 'var(--color-warning)',
      };
    case 'roshChodesh':
      return {
        label: 'Rosh Chodesh',
        bg: 'var(--bg-primary)',
        color: 'var(--color-success)',
      };
  }
}

export function HolidaysView({
  settings,
  todayIso,
  currentHebrewYear,
  onOpenDateInLuach,
}: HolidaysViewProps) {
  const [selectedYear, setSelectedYear] = useState<number>(currentHebrewYear);
  const [filter, setFilter] = useState<FilterOption>('holidays');

  const yearly = useMemo(
    () => getHolidaysForHebrewYearWithSettings(selectedYear, settings),
    [selectedYear, settings],
  );

  const filteredItems = useMemo(() => {
    return yearly.items.filter((item) => {
      if (filter === 'all') return true;
      if (filter === 'holidays') {
        return item.category === 'yomTov' || item.category === 'minorHoliday' || item.category === 'fast';
      }
      return item.category === filter;
    });
  }, [yearly.items, filter]);

  const nextUpcoming = useMemo(() => {
    return filteredItems.find((item) => item.endIsoDate >= todayIso) ?? null;
  }, [filteredItems, todayIso]);

  const filterButtons: Array<{ id: FilterOption; label: string }> = [
    { id: 'holidays', label: 'Feriados e Jejuns' },
    { id: 'yomTov', label: 'Yom Tov' },
    { id: 'chabad', label: 'Datas Chabad' },
    { id: 'roshChodesh', label: 'Rosh Chodesh' },
    { id: 'fast', label: 'Jejuns' },
    { id: 'all', label: 'Todos' },
  ];

  return (
    <div className="space-y-5">
      {/* Cabeçalho e seletor de ano hebraico */}
      <section className="luach-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-serif-editorial flex items-center gap-2 text-2xl font-semibold" style={{ color: 'var(--color-primary)' }}>
              <Star className="h-5 w-5" style={{ color: 'var(--color-accent)' }} />
              Feriados Judaicos
            </h1>
            <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
              Ano Hebraico <strong>{yearly.hebrewYear}</strong> ({yearly.gregorianSpanPt}) ·{' '}
              {yearly.isLeapYear ? 'Ano bissexto (Adar I e II)' : 'Ano comum'} ·{' '}
              {yearly.effectiveInIsrael ? 'Eretz Yisrael' : 'Diáspora'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedYear((y) => y - 1)}
              className="rounded-xl p-2 transition-colors"
              style={{
                backgroundColor: 'var(--bg-primary)',
                border: '1px solid var(--border-subtle)',
              }}
              aria-label="Ano hebraico anterior"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setSelectedYear(currentHebrewYear)}
              className="tabular-nums rounded-xl px-3.5 py-2 text-xs font-semibold"
              style={{
                backgroundColor: 'var(--bg-primary)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--color-primary)',
              }}
            >
              {selectedYear}
            </button>
            <button
              type="button"
              onClick={() => setSelectedYear((y) => y + 1)}
              className="rounded-xl p-2 transition-colors"
              style={{
                backgroundColor: 'var(--bg-primary)',
                border: '1px solid var(--border-subtle)',
              }}
              aria-label="Próximo ano hebraico"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Filtros por categoria */}
        <div className="mt-4 flex flex-wrap gap-2">
          {filterButtons.map((btn) => {
            const active = filter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFilter(btn.id)}
                className="rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors"
                style={{
                  backgroundColor: active ? 'var(--color-primary)' : 'var(--bg-primary)',
                  color: active ? '#FAF8F4' : 'var(--text-secondary)',
                  border: `1px solid ${active ? 'var(--color-primary)' : 'var(--border-subtle)'}`,
                }}
              >
                {btn.label}
              </button>
            );
          })}
        </div>

        <p className="mt-3 flex items-center gap-1.5 text-[11px]" style={{ color: 'var(--text-muted)' }}>
          <Moon className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--color-accent)' }} />
          Lembrete haláchico: feriados, Rosh Chodesh e datas Chabad começam ao pôr do sol da véspera; jejuns menores começam na alvorada do próprio dia.
        </p>
      </section>

      {/* Próximo destaque */}
      {nextUpcoming && selectedYear === currentHebrewYear && (
        <section
          className="flex flex-col justify-between gap-3 rounded-2xl p-4 sm:flex-row sm:items-center"
          style={{
            backgroundColor: 'var(--color-accent-soft)',
            border: '1px solid var(--color-accent)',
          }}
        >
          <div className="flex items-start gap-3">
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--color-warning)' }} />
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--color-warning)' }}>
                Próximo no Calendário · {getRelativeBadge(nextUpcoming, todayIso).label}
              </span>
              <h2 className="font-serif-editorial text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
                {nextUpcoming.titlePt}{' '}
                <span className="font-hebrew-sans ml-1 text-sm font-medium" style={{ color: 'var(--color-primary)' }}>
                  {nextUpcoming.titleHe}
                </span>
              </h2>
              <p className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                {nextUpcoming.gregorianRangePt} · {nextUpcoming.hebrewRangePt}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenDateInLuach(nextUpcoming.startIsoDate)}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-opacity hover:opacity-90"
            style={{ backgroundColor: 'var(--color-primary)', color: '#FAF8F4' }}
          >
            <CalendarCheck className="h-4 w-4" />
            Abrir Luach
          </button>
        </section>
      )}

      {/* Lista de feriados */}
      <section className="space-y-2.5">
        {filteredItems.map((item) => {
          const rel = getRelativeBadge(item, todayIso);
          const cat = getCategoryBadge(item.category);
          const isNext = nextUpcoming?.id === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenDateInLuach(item.startIsoDate)}
              className="luach-card flex w-full flex-col gap-2 p-4 text-left transition-all hover:opacity-95 sm:flex-row sm:items-center sm:justify-between"
              style={{
                borderColor: isNext ? 'var(--color-accent)' : 'var(--border-subtle)',
                opacity: rel.past && selectedYear === currentHebrewYear ? 0.7 : 1,
              }}
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
                    style={{ backgroundColor: cat.bg, color: cat.color }}
                  >
                    {cat.label}
                  </span>
                  <h3 className="font-serif-editorial text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {item.titlePt}
                  </h3>
                  <span className="font-hebrew-sans text-xs font-medium" style={{ color: 'var(--color-primary)' }}>
                    {item.titleHe}
                  </span>
                </div>

                {item.descriptionPt && (
                  <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {item.descriptionPt}
                  </p>
                )}
              </div>

              <div className="flex shrink-0 flex-row items-baseline justify-between gap-3 border-t pt-2 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0" style={{ borderColor: 'var(--border-subtle)' }}>
                <div className="sm:text-right">
                  <p className="tabular-nums text-sm font-semibold" style={{ color: 'var(--color-primary)' }}>
                    {item.gregorianRangePt}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    {item.hebrewRangePt}
                  </p>
                </div>

                {selectedYear === currentHebrewYear && (
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                    style={{
                      backgroundColor: rel.highlight ? 'var(--color-accent-soft)' : 'var(--bg-primary)',
                      color: rel.highlight ? 'var(--color-warning)' : 'var(--text-muted)',
                    }}
                  >
                    {rel.label}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </section>
    </div>
  );
}
