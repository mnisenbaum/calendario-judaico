import { useMemo, useState } from 'react';
import {
  convertGregorianToHebrew,
  convertHebrewToGregorian,
  getEffectiveInIsrael,
  getHebrewMonthsForYear,
  type LuachSettings,
} from '@luach/calendar-core';
import { ArrowLeftRight, CalendarCheck, Moon } from 'lucide-react';

interface ConverterViewProps {
  settings: LuachSettings;
  todayIso: string;
  onOpenDateInLuach: (isoDate: string) => void;
}

export function ConverterView({
  settings,
  todayIso,
  onOpenDateInLuach,
}: ConverterViewProps) {
  const effectiveInIsrael = getEffectiveInIsrael(settings);
  const initialConversion = useMemo(
    () => convertGregorianToHebrew(todayIso, false, effectiveInIsrael, settings.location.timezone),
    [todayIso, effectiveInIsrael, settings.location.timezone],
  );

  const [mode, setMode] = useState<'g2h' | 'h2g'>('g2h');
  const [gregInput, setGregInput] = useState(todayIso);
  const [afterSunset, setAfterSunset] = useState(false);

  const [hebYear, setHebYear] = useState(initialConversion.hebrew.year);
  const [hebMonth, setHebMonth] = useState(initialConversion.hebrew.month);
  const [hebDay, setHebDay] = useState(initialConversion.hebrew.day);

  const hebrewMonths = useMemo(() => getHebrewMonthsForYear(hebYear), [hebYear]);
  const selectedMonthMeta =
    hebrewMonths.find((m) => m.month === hebMonth) ?? hebrewMonths[0];

  const result = useMemo(() => {
    if (mode === 'g2h') {
      const safeIso = /^\d{4}-\d{2}-\d{2}$/.test(gregInput) ? gregInput : todayIso;
      return convertGregorianToHebrew(
        safeIso,
        afterSunset,
        effectiveInIsrael,
        settings.location.timezone,
      );
    }
    return convertHebrewToGregorian(
      hebYear,
      selectedMonthMeta.month,
      Math.min(hebDay, selectedMonthMeta.daysInMonth),
      effectiveInIsrael,
      settings.location.timezone,
    );
  }, [
    mode,
    gregInput,
    todayIso,
    afterSunset,
    hebYear,
    selectedMonthMeta,
    hebDay,
    effectiveInIsrael,
    settings.location.timezone,
  ]);

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <section className="luach-card p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <ArrowLeftRight className="h-5 w-5" style={{ color: 'var(--color-accent)' }} />
          <h1 className="font-serif-editorial text-2xl font-semibold" style={{ color: 'var(--color-primary)' }}>
            Conversor de Datas
          </h1>
        </div>
        <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
          Converta entre o calendário civil (gregoriano) e o calendário hebraico com precisão haláchica.
        </p>

        {/* Seletor de direção */}
        <div
          className="mt-5 grid grid-cols-2 gap-1.5 rounded-xl p-1"
          style={{ backgroundColor: 'var(--bg-secondary)' }}
        >
          <button
            type="button"
            onClick={() => setMode('g2h')}
            className="rounded-lg px-3 py-2 text-xs font-semibold transition-all sm:text-sm"
            style={{
              backgroundColor: mode === 'g2h' ? 'var(--bg-surface-elevated)' : 'transparent',
              color: mode === 'g2h' ? 'var(--color-primary)' : 'var(--text-secondary)',
            }}
          >
            Gregoriano → Hebraico
          </button>
          <button
            type="button"
            onClick={() => setMode('h2g')}
            className="rounded-lg px-3 py-2 text-xs font-semibold transition-all sm:text-sm"
            style={{
              backgroundColor: mode === 'h2g' ? 'var(--bg-surface-elevated)' : 'transparent',
              color: mode === 'h2g' ? 'var(--color-primary)' : 'var(--text-secondary)',
            }}
          >
            Hebraico → Gregoriano
          </button>
        </div>

        {/* Inputs */}
        {mode === 'g2h' ? (
          <div className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="greg-date"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider"
                style={{ color: 'var(--text-muted)' }}
              >
                Data Civil (Gregoriana)
              </label>
              <input
                id="greg-date"
                type="date"
                value={gregInput}
                onChange={(e) => setGregInput(e.target.value)}
                className="w-full rounded-xl px-3.5 py-2.5 text-sm outline-none"
                style={{
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              />
            </div>

            <label
              className="flex cursor-pointer items-start gap-3 rounded-xl p-3.5"
              style={{
                backgroundColor: afterSunset ? 'var(--color-accent-soft)' : 'var(--bg-surface)',
                border: `1px solid ${afterSunset ? 'var(--color-accent)' : 'var(--border-subtle)'}`,
              }}
            >
              <input
                type="checkbox"
                checked={afterSunset}
                onChange={(e) => setAfterSunset(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#4F6D7A]"
              />
              <div className="text-xs">
                <div className="flex items-center gap-1.5 font-semibold" style={{ color: 'var(--text-primary)' }}>
                  <Moon className="h-3.5 w-3.5" style={{ color: 'var(--color-warning)' }} />
                  Após o pôr do sol (Shkiá)?
                </div>
                <p className="mt-0.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  No calendário judaico, o novo dia começa ao pôr do sol. Marque esta opção se o evento
                  (ex.: nascimento ou falecimento) ocorreu à noite, após a Shkiá.
                </p>
              </div>
            </label>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label
                htmlFor="heb-day"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider"
                style={{ color: 'var(--text-muted)' }}
              >
                Dia
              </label>
              <select
                id="heb-day"
                value={Math.min(hebDay, selectedMonthMeta.daysInMonth)}
                onChange={(e) => setHebDay(Number(e.target.value))}
                className="w-full rounded-xl px-3 py-2.5 text-sm outline-none"
                style={{
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                {Array.from({ length: selectedMonthMeta.daysInMonth }, (_, i) => i + 1).map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="heb-month"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider"
                style={{ color: 'var(--text-muted)' }}
              >
                Mês Hebraico
              </label>
              <select
                id="heb-month"
                value={selectedMonthMeta.month}
                onChange={(e) => setHebMonth(Number(e.target.value))}
                className="w-full rounded-xl px-3 py-2.5 text-sm outline-none"
                style={{
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                {hebrewMonths.map((m) => (
                  <option key={m.month} value={m.month}>
                    {m.namePt} ({m.nameHe})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="heb-year"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider"
                style={{ color: 'var(--text-muted)' }}
              >
                Ano Hebraico
              </label>
              <input
                id="heb-year"
                type="number"
                min={3762}
                max={6500}
                value={hebYear}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (val >= 3762 && val <= 6500) setHebYear(val);
                }}
                className="tabular-nums w-full rounded-xl px-3 py-2.5 text-sm outline-none"
                style={{
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              />
            </div>
          </div>
        )}
      </section>

      {/* Resultado */}
      <section className="luach-card p-5 sm:p-6">
        <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
          Resultado da Conversão
        </span>

        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-serif-editorial text-2xl font-semibold" style={{ color: 'var(--color-primary)' }}>
              {result.hebrew.formattedPt}
            </h2>
            <p className="mt-1 text-sm capitalize" style={{ color: 'var(--text-secondary)' }}>
              {result.gregorian.formattedPt}
              {result.afterSunsetApplied ? ' (após o pôr do sol)' : ''}
            </p>
          </div>
          <div className="sm:text-right">
            <p className="font-hebrew-serif text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
              {result.hebrew.formattedHe}
            </p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {result.hebrew.isLeapYear ? 'Ano bissexto (Shaná Meuberet)' : 'Ano comum'}
            </p>
          </div>
        </div>

        {result.parashaPt && (
          <p className="mt-3 text-xs" style={{ color: 'var(--text-secondary)' }}>
            Parashá da semana: <strong>{result.parashaPt}</strong>{' '}
            {result.parashaHe && <span className="font-hebrew-sans">({result.parashaHe})</span>}
          </p>
        )}

        {result.events.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {result.events.map((ev) => (
              <span
                key={ev.id}
                className="rounded-lg px-2.5 py-1 text-xs font-medium"
                style={{
                  backgroundColor:
                    ev.category === 'chabad' ? 'var(--color-accent-soft)' : 'var(--color-primary-soft)',
                  color: ev.category === 'chabad' ? 'var(--color-warning)' : 'var(--color-primary)',
                }}
              >
                {ev.titlePt}
              </span>
            ))}
          </div>
        )}

        <div className="mt-5">
          <button
            type="button"
            onClick={() => onOpenDateInLuach(result.gregorian.isoDate)}
            className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90"
            style={{
              backgroundColor: 'var(--color-primary)',
              color: '#FAF8F4',
            }}
          >
            <CalendarCheck className="h-4 w-4" />
            Abrir Luach completo deste dia
          </button>
        </div>
      </section>
    </div>
  );
}
