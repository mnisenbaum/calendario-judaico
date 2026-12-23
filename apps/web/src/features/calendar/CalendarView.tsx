import { useMemo, useState } from 'react';
import { getMonthlyCalendar, type LuachSettings } from '@luach/calendar-core';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CalendarViewProps {
  settings: LuachSettings;
  todayIso: string;
  selectedIso: string;
  onSelectDate: (isoDate: string) => void;
}

const WEEKDAY_HEADERS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Shab'];

export function CalendarView({
  settings,
  todayIso,
  selectedIso,
  onSelectDate,
}: CalendarViewProps) {
  const [initialYear, initialMonth] = selectedIso.split('-').map(Number);
  const [viewYear, setViewYear] = useState(initialYear);
  const [viewMonth, setViewMonth] = useState(initialMonth);

  const calendar = useMemo(
    () => getMonthlyCalendar(viewYear, viewMonth, settings),
    [viewYear, viewMonth, settings],
  );

  const handlePrev = () => {
    if (viewMonth === 1) {
      setViewYear((y) => y - 1);
      setViewMonth(12);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNext = () => {
    if (viewMonth === 12) {
      setViewYear((y) => y + 1);
      setViewMonth(1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleGoCurrentMonth = () => {
    const [ty, tm] = todayIso.split('-').map(Number);
    setViewYear(ty);
    setViewMonth(tm);
  };

  return (
    <div className="space-y-4">
      <section className="luach-card p-4 sm:p-5">
        {/* Cabeçalho do mês */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-serif-editorial text-2xl font-semibold" style={{ color: 'var(--color-primary)' }}>
              {calendar.monthNamePt} {calendar.year}
            </h1>
            <p className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
              {calendar.hebrewMonthsSpanPt}{' '}
              <span className="font-hebrew-sans ml-1 font-medium" style={{ color: 'var(--color-primary)' }}>
                ({calendar.hebrewMonthsSpanHe})
              </span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              className="rounded-xl p-2 transition-colors"
              style={{
                backgroundColor: 'var(--bg-primary)',
                border: '1px solid var(--border-subtle)',
              }}
              aria-label="Mês anterior"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleGoCurrentMonth}
              className="rounded-xl px-3 py-2 text-xs font-semibold"
              style={{
                backgroundColor: 'var(--bg-primary)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--color-primary)',
              }}
            >
              Mês atual
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="rounded-xl p-2 transition-colors"
              style={{
                backgroundColor: 'var(--bg-primary)',
                border: '1px solid var(--border-subtle)',
              }}
              aria-label="Próximo mês"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Legenda */}
        <div className="mt-4 flex flex-wrap gap-3 text-[11px]" style={{ color: 'var(--text-secondary)' }}>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: 'var(--color-primary)' }} />
            Shabat / Yom Tov
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: 'var(--color-accent)' }} />
            Data Chabad (Yom dePagra)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: 'var(--color-success)' }} />
            Rosh Chodesh
          </span>
        </div>

        {/* Dias da semana */}
        <div className="mt-4 grid grid-cols-7 gap-1 sm:gap-2">
          {WEEKDAY_HEADERS.map((wd, i) => (
            <div
              key={wd}
              className="pb-1 text-center text-xs font-semibold"
              style={{
                color: i === 6 ? 'var(--color-primary)' : 'var(--text-muted)',
              }}
            >
              {wd}
            </div>
          ))}

          {/* Células */}
          {calendar.days.map((cell) => {
            const isToday = cell.isoDate === todayIso;
            const isSelected = cell.isoDate === selectedIso;

            return (
              <button
                key={cell.isoDate}
                type="button"
                onClick={() => onSelectDate(cell.isoDate)}
                className="flex min-h-[76px] flex-col justify-between rounded-xl p-1.5 text-left transition-all hover:opacity-95 sm:min-h-[96px] sm:p-2"
                style={{
                  backgroundColor: isSelected
                    ? 'var(--color-primary-soft)'
                    : cell.isYomTov
                      ? 'var(--color-accent-soft)'
                      : cell.isShabat
                        ? 'var(--bg-surface)'
                        : 'var(--bg-surface-elevated)',
                  border: isToday
                    ? '2px solid var(--color-accent)'
                    : isSelected
                      ? '1.5px solid var(--color-primary)'
                      : '1px solid var(--border-subtle)',
                  opacity: cell.isCurrentMonth ? 1 : 0.42,
                }}
              >
                <div className="flex items-start justify-between gap-1">
                  <span
                    className="tabular-nums text-xs font-bold sm:text-sm"
                    style={{
                      color: isToday
                        ? 'var(--color-warning)'
                        : cell.isShabat
                          ? 'var(--color-primary)'
                          : 'var(--text-primary)',
                    }}
                  >
                    {cell.gregorianDay}
                  </span>
                  <span
                    className="font-hebrew-sans text-[11px] font-medium sm:text-xs"
                    style={{ color: 'var(--color-primary)' }}
                  >
                    {cell.hebrewDayGematriaHe}
                  </span>
                </div>

                <div className="mt-1 space-y-0.5 overflow-hidden">
                  {cell.hebrewDay === 1 && (
                    <div
                      className="truncate text-[10px] font-semibold"
                      style={{ color: 'var(--color-success)' }}
                    >
                      {cell.hebrewMonthPt}
                    </div>
                  )}
                  {cell.parashaPt && (
                    <div
                      className="truncate text-[10px] font-semibold"
                      style={{ color: 'var(--color-primary)' }}
                    >
                      {cell.parashaPt}
                    </div>
                  )}
                  {cell.badges.slice(0, 1).map((badge, idx) => (
                    <div
                      key={idx}
                      className="hidden truncate text-[10px] sm:block"
                      style={{
                        color:
                          badge.category === 'chabad'
                            ? 'var(--color-warning)'
                            : badge.category === 'roshChodesh'
                              ? 'var(--color-success)'
                              : 'var(--text-secondary)',
                      }}
                    >
                      {badge.labelPt}
                    </div>
                  ))}
                  {/* Marcadores compactos para telas pequenas */}
                  <div className="flex items-center gap-1 pt-0.5 sm:hidden">
                    {cell.hasChabadEvent && (
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: 'var(--color-accent)' }}
                      />
                    )}
                    {cell.isRoshChodesh && (
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: 'var(--color-success)' }}
                      />
                    )}
                    {(cell.isYomTov || cell.isFast) && (
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: 'var(--color-primary)' }}
                      />
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <p className="mt-3 text-center text-xs" style={{ color: 'var(--text-muted)' }}>
          Toque em qualquer dia para abrir o Luach completo daquela data.
        </p>
      </section>
    </div>
  );
}
