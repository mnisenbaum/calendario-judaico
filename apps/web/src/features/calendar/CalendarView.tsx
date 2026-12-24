import { useMemo, useState } from 'react';
import { getMonthlyCalendar, type LuachSettings } from '@luach/calendar-core';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MoonPhaseIcon } from '../../components/MoonPhaseIcon';

interface CalendarViewProps {
  settings: LuachSettings;
  todayIso: string;
  selectedIso: string;
  onSelectDate: (isoDate: string) => void;
}

const WEEKDAY_HEADERS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Shab'];
const SHORT_CIVIL_MONTHS = [
  'jan',
  'fev',
  'mar',
  'abr',
  'mai',
  'jun',
  'jul',
  'ago',
  'set',
  'out',
  'nov',
  'dez',
];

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
      <section className="luach-card p-3.5 sm:p-5">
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
        <div className="mt-3.5 flex flex-wrap gap-3 text-[11px]" style={{ color: 'var(--text-secondary)' }}>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: 'var(--color-primary)' }} />
            Shabat / Yom Tov
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: 'var(--color-accent)' }} />
            Data Chabad / Feriado
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: 'var(--color-success)' }} />
            Rosh Chodesh
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MoonPhaseIcon phaseAngle={0.5} size={12} title="Fases da Lua" />
            Fases principais da Lua
          </span>
        </div>

        {/* Grade Mensal com data judaica explícita em destaque */}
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

          {calendar.days.map((cell) => {
            const isToday = cell.isoDate === todayIso;
            const isSelected = cell.isoDate === selectedIso;
            const cellCivilMonthIdx = Number(cell.isoDate.split('-')[1]) - 1;
            const shortCivilMonth = SHORT_CIVIL_MONTHS[cellCivilMonthIdx] ?? '';

            const hebrewColor = cell.isYomTov || cell.isFast
              ? 'var(--color-warning)'
              : cell.isRoshChodesh
                ? 'var(--color-success)'
                : cell.isShabat
                  ? 'var(--color-primary)'
                  : 'var(--text-primary)';

            return (
              <button
                key={cell.isoDate}
                type="button"
                onClick={() => onSelectDate(cell.isoDate)}
                className="flex min-h-[86px] flex-col justify-between rounded-xl p-1.5 text-left transition-all hover:opacity-95 sm:min-h-[108px] sm:p-2"
                style={{
                  backgroundColor: isSelected
                    ? 'var(--color-primary-soft)'
                    : isToday
                      ? 'var(--color-accent-soft)'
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
                {/* Topo: data civil discreta + fase principal da lua (quando ocorre) + gematria */}
                <div className="flex w-full items-center justify-between gap-0.5">
                  <span
                    className="tabular-nums text-[11px] font-medium leading-none"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {cell.gregorianDay}
                    <span className="ml-0.5 hidden text-[10px] sm:inline" style={{ color: 'var(--text-muted)' }}>
                      {shortCivilMonth}
                    </span>
                  </span>
                  <div className="flex items-center gap-1">
                    {cell.moon.isMajorPhase && (
                      <MoonPhaseIcon
                        phaseAngle={
                          cell.moon.majorPhaseId === 'new'
                            ? 0
                            : cell.moon.majorPhaseId === 'firstQuarter'
                              ? 0.25
                              : cell.moon.majorPhaseId === 'full'
                                ? 0.5
                                : 0.75
                        }
                        size={13}
                        title={`${cell.moon.majorPhaseLabelPt} (${cell.moon.illuminationPct}%)`}
                      />
                    )}
                    <span
                      className="font-hebrew-sans text-[10px] leading-none"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {cell.hebrewDayGematriaHe}
                    </span>
                  </div>
                </div>

                {/* Centro em destaque: dia + mês hebraico explícitos */}
                <div className="my-1 flex flex-col items-center text-center leading-tight">
                  <span
                    className="tabular-nums text-base font-bold leading-none sm:text-lg"
                    style={{ color: hebrewColor }}
                  >
                    {cell.hebrewDay}
                  </span>
                  <span
                    className="mt-0.5 max-w-full truncate text-[10px] font-semibold sm:text-[11px]"
                    style={{
                      color: cell.isRoshChodesh
                        ? 'var(--color-success)'
                        : cell.isYomTov || cell.isFast
                          ? 'var(--color-warning)'
                          : 'var(--text-secondary)',
                    }}
                  >
                    {cell.hebrewMonthPt}
                  </span>
                </div>

                {/* Rodapé: Parashá / eventos / pontos compactos */}
                <div className="w-full space-y-0.5 overflow-hidden">
                  {cell.parashaPt && (
                    <div
                      className="truncate text-center text-[9px] font-semibold sm:text-[10px]"
                      style={{ color: 'var(--color-primary)' }}
                    >
                      {cell.parashaPt}
                    </div>
                  )}
                  {cell.moon.isMajorPhase && !cell.parashaPt && cell.badges.length === 0 && (
                    <div
                      className="hidden truncate text-center text-[10px] sm:block"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {cell.moon.majorPhaseLabelPt}
                    </div>
                  )}
                  {cell.badges.slice(0, 1).map((badge, idx) => (
                    <div
                      key={idx}
                      className="hidden truncate text-center text-[10px] sm:block"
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
                  {/* Marcadores compactos no mobile */}
                  <div className="flex items-center justify-center gap-1 pt-0.5 sm:hidden">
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
