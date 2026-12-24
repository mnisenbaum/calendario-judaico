import { useMemo } from 'react';
import type { DailyLuach, DailyStudyItem, SpecialEventItem, ZmanItem } from '@luach/calendar-core';
import {
  BookOpen,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Flame,
  Moon,
  Sparkles,
  Sun,
} from 'lucide-react';
import { MoonPhaseIcon } from '../../components/MoonPhaseIcon';

interface TodayViewProps {
  luach: DailyLuach;
  todayIso: string;
  nowMs: number;
  onChangeDate: (nextIso: string) => void;
  onGoToday: () => void;
  onOpenLocation: () => void;
}

function addDays(iso: string, delta: number): string {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + delta));
  return dt.toISOString().slice(0, 10);
}

function formatCountdown(diffMs: number): string {
  const totalMins = Math.max(0, Math.floor(diffMs / 60_000));
  const hours = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  if (hours === 0) return `em ${mins} min`;
  if (mins === 0) return `em ${hours}h`;
  return `em ${hours}h ${mins}m`;
}

function getOpinionLabel(opinion: DailyLuach['opinionUsed']): string {
  if (opinion === 'baalHatanya') return 'Alter Rebbe (Baal HaTanya)';
  if (opinion === 'gra') return 'GRA';
  return 'Magen Avraham (MGA)';
}

function EventBadge({ event }: { event: SpecialEventItem }) {
  const isChabad = event.category === 'chabad';
  const isYomTov = event.category === 'yomTov';
  const isFast = event.category === 'fast';

  return (
    <div
      className="rounded-xl p-3.5"
      style={{
        backgroundColor: isChabad
          ? 'var(--color-accent-soft)'
          : isYomTov
            ? 'var(--color-primary-soft)'
            : 'var(--bg-surface)',
        border: `1px solid ${isChabad ? 'var(--color-accent)' : 'var(--border-subtle)'}`,
      }}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex items-center gap-2">
          {isChabad && <Sparkles className="h-4 w-4 shrink-0" style={{ color: 'var(--color-warning)' }} />}
          <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
            {event.titlePt}
          </span>
        </div>
        <span className="font-hebrew-sans text-xs font-medium" style={{ color: 'var(--color-primary)' }}>
          {event.titleHe}
        </span>
      </div>
      {event.descriptionPt && (
        <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          {event.descriptionPt}
        </p>
      )}
      {isFast && (
        <p className="mt-1 text-xs font-medium" style={{ color: 'var(--color-warning)' }}>
          Dia de jejum — consulte os horários de início e término acima.
        </p>
      )}
    </div>
  );
}

function StudyCard({ item }: { item: DailyStudyItem }) {
  return (
    <div
      className="rounded-xl p-3.5 transition-colors"
      style={{
        backgroundColor: 'var(--bg-surface)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      <div className="flex items-baseline justify-between gap-2">
        <h4 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
          {item.titlePt}
        </h4>
        <span className="font-hebrew-sans text-xs font-medium" style={{ color: 'var(--color-primary)' }}>
          {item.titleHe}
        </span>
      </div>
      <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
        {item.portionPt}
      </p>
      {item.portionHe && (
        <p className="font-hebrew-sans mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
          {item.portionHe}
        </p>
      )}
      <div className="mt-2.5 flex flex-wrap gap-2">
        {item.links.map((link) => (
          <a
            key={link.label}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition-opacity hover:opacity-80"
            style={{
              backgroundColor: 'var(--bg-surface-elevated)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--color-primary)',
            }}
          >
            {link.label}
            <ExternalLink className="h-3 w-3" />
          </a>
        ))}
      </div>
    </div>
  );
}

export function TodayView({
  luach,
  todayIso,
  nowMs,
  onChangeDate,
  onGoToday,
  onOpenLocation,
}: TodayViewProps) {
  const isViewingToday = luach.gregorian.isoDate === todayIso;
  const isAfterSunsetNow =
    isViewingToday && luach.sunsetEpochMs !== null && nowMs >= luach.sunsetEpochMs;

  const nextZman = useMemo<ZmanItem | null>(() => {
    if (!isViewingToday) return null;
    for (const z of luach.zmanim) {
      if (z.epochMs !== null && z.epochMs > nowMs) {
        return z;
      }
    }
    return null;
  }, [isViewingToday, luach.zmanim, nowMs]);

  const chitasStudies = luach.studies.filter((s) => s.group === 'chitas');
  const hayomYomStudies = luach.studies.filter((s) => s.group === 'hayomYom');
  const rambamStudies = luach.studies.filter((s) => s.group === 'rambam');

  const { liturgical, shabat } = luach;

  return (
    <div className="space-y-5">
      {/* Navegação rápida de data */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onChangeDate(addDays(luach.gregorian.isoDate, -1))}
          className="inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-medium transition-colors"
          style={{
            backgroundColor: 'var(--bg-surface-elevated)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-primary)',
          }}
        >
          <ChevronLeft className="h-4 w-4" />
          Anterior
        </button>

        <div className="flex items-center gap-2">
          {!isViewingToday && (
            <button
              type="button"
              onClick={onGoToday}
              className="rounded-xl px-3 py-1.5 text-xs font-semibold transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: '#2E3335',
              }}
            >
              Voltar para Hoje
            </button>
          )}
          <label
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium"
            style={{
              backgroundColor: 'var(--bg-surface-elevated)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            <CalendarIcon className="h-3.5 w-3.5" style={{ color: 'var(--color-primary)' }} />
            <input
              type="date"
              value={luach.gregorian.isoDate}
              onChange={(e) => {
                if (e.target.value) onChangeDate(e.target.value);
              }}
              className="cursor-pointer bg-transparent text-xs outline-none"
              aria-label="Escolher data"
            />
          </label>
        </div>

        <button
          type="button"
          onClick={() => onChangeDate(addDays(luach.gregorian.isoDate, 1))}
          className="inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-medium transition-colors"
          style={{
            backgroundColor: 'var(--bg-surface-elevated)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-primary)',
          }}
        >
          Próximo
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Banner Pós-Shkiá (quando o relógio atual já passou do pôr do sol) */}
      {isAfterSunsetNow && (
        <div
          className="flex flex-col justify-between gap-3 rounded-2xl p-4 sm:flex-row sm:items-center"
          style={{
            backgroundColor: 'var(--color-accent-soft)',
            border: '1px solid var(--color-accent)',
          }}
        >
          <div className="flex items-start gap-3">
            <Moon className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--color-warning)' }} />
            <div>
              <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                Após o pôr do sol (Shkiá) — já começou a noite de {luach.nextHebrewDate.formattedPt}
              </p>
              <p className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                <span className="font-hebrew-sans font-medium">{luach.nextHebrewDate.formattedHe}</span>
                {liturgical.omer?.nightCount
                  ? ` · Hoje à noite conta-se o ${liturgical.omer.nightCount}º dia do Omer.`
                  : ' · No calendário judaico, o novo dia inicia ao pôr do sol.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onChangeDate(addDays(luach.gregorian.isoDate, 1))}
            className="shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold transition-opacity hover:opacity-90"
            style={{
              backgroundColor: 'var(--color-primary)',
              color: '#FAF8F4',
            }}
          >
            Ver dia seguinte →
          </button>
        </div>
      )}

      {/* Hero Editorial: Data Hebraica + Data Civil + Parashá */}
      <section className="luach-card overflow-hidden">
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <button
              type="button"
              onClick={onOpenLocation}
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-medium transition-opacity hover:opacity-80"
              style={{
                backgroundColor: 'var(--color-primary-soft)',
                color: 'var(--color-primary)',
              }}
            >
              <span>{luach.location.name}</span>
              <span aria-hidden="true">·</span>
              <span>{luach.effectiveInIsrael ? 'Eretz Yisrael' : 'Diáspora'}</span>
            </button>
            <div className="flex items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium"
                style={{
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
                title={`${luach.moon.labelPt} (${luach.moon.illuminationPct}% iluminada · dia lunar ${luach.moon.lunarAgeDays})`}
              >
                <MoonPhaseIcon phaseAngle={luach.moon.phaseAngle} size={15} title={luach.moon.labelPt} />
                <span>
                  {luach.moon.labelPt} · <strong className="tabular-nums">{luach.moon.illuminationPct}%</strong>
                </span>
              </span>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium capitalize" style={{ color: 'var(--text-secondary)' }}>
                {luach.gregorian.formattedPt}
              </p>
              <h1
                className="font-serif-editorial mt-1 text-2xl font-semibold tracking-tight sm:text-3xl"
                style={{ color: 'var(--color-primary)' }}
              >
                {luach.hebrew.formattedPt}
              </h1>
            </div>

            <div className="sm:text-right">
              <p
                className="font-hebrew-serif text-2xl font-bold leading-tight sm:text-3xl"
                style={{ color: 'var(--text-primary)' }}
              >
                {luach.hebrew.formattedHe}
              </p>
              <p className="font-hebrew-sans mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                {luach.gregorian.weekdayHe}
              </p>
            </div>
          </div>

          {/* Barra de Shabat / Parashá */}
          <div
            className="mt-5 grid grid-cols-1 gap-3 rounded-xl p-3.5 sm:grid-cols-3"
            style={{
              backgroundColor: 'var(--bg-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                Parashá da Semana
              </span>
              <div className="mt-0.5 flex items-baseline gap-2">
                <span className="font-serif-editorial text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {shabat.parashaPt ?? 'Semana de Yom Tov'}
                </span>
                {shabat.parashaHe && (
                  <span className="font-hebrew-sans text-sm" style={{ color: 'var(--color-primary)' }}>
                    {shabat.parashaHe}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                style={{ backgroundColor: 'var(--color-accent-soft)', color: 'var(--color-warning)' }}
              >
                <Flame className="h-4 w-4" />
              </div>
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                  Velas ({shabat.candleLightingLabelPt ?? 'Shabat'})
                </span>
                <p className="tabular-nums text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                  {shabat.candleLightingTime ?? '—'}
                  <span className="ml-1.5 text-xs font-normal" style={{ color: 'var(--text-muted)' }}>
                    ({luach.candleLightingMinsUsed}m)
                  </span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                style={{ backgroundColor: 'var(--color-primary-soft)', color: 'var(--color-primary)' }}
              >
                <Moon className="h-4 w-4" />
              </div>
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                  Saída (Havdalá 8,5°)
                </span>
                <p className="tabular-nums text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                  {shabat.havdalahTime ?? '—'}
                  {shabat.havdalahRabbeinuTamTime && (
                    <span className="ml-1.5 text-xs font-normal" style={{ color: 'var(--text-muted)' }}>
                      · RT {shabat.havdalahRabbeinuTamTime}
                    </span>
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Datas Especiais e Yomei dePagra */}
      {luach.events.length > 0 && (
        <section className="space-y-2.5">
          <h2 className="font-serif-editorial text-lg font-semibold" style={{ color: 'var(--color-primary)' }}>
            Datas Especiais e Chabad
          </h2>
          <div className="space-y-2.5">
            {luach.events.map((ev) => (
              <EventBadge key={ev.id} event={ev} />
            ))}
          </div>
        </section>
      )}

      {/* Grid Principal: Zmanim + Notas Litúrgicas */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Coluna Zmanim */}
        <section className="luach-card p-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5" style={{ borderColor: 'var(--border-subtle)' }}>
            <div>
              <h2 className="font-serif-editorial flex items-center gap-2 text-lg font-semibold" style={{ color: 'var(--color-primary)' }}>
                <Sun className="h-5 w-5" style={{ color: 'var(--color-accent)' }} />
                Zmanim do Dia
              </h2>
              <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                {getOpinionLabel(luach.opinionUsed)} · Nível do mar (0 m) · Fuso {luach.location.timezone}
              </p>
            </div>
            {nextZman && nextZman.epochMs && (
              <div
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
                style={{
                  backgroundColor: 'var(--color-accent-soft)',
                  color: 'var(--color-warning)',
                }}
              >
                <Clock className="h-3.5 w-3.5" />
                Próximo: {nextZman.labelPt} ({formatCountdown(nextZman.epochMs - nowMs)})
              </div>
            )}
          </div>

          <div className="mt-2 divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
            {luach.zmanim.map((z) => {
              const isNext = nextZman?.id === z.id;
              const isPast = isViewingToday && z.epochMs !== null && z.epochMs < nowMs;

              return (
                <div
                  key={z.id}
                  className="flex flex-col gap-1.5 py-3 transition-colors first:pt-2 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: isNext ? 'var(--color-accent-soft)' : 'transparent',
                    marginLeft: isNext ? '-0.75rem' : undefined,
                    marginRight: isNext ? '-0.75rem' : undefined,
                    paddingLeft: isNext ? '0.75rem' : undefined,
                    paddingRight: isNext ? '0.75rem' : undefined,
                    borderRadius: isNext ? '0.75rem' : undefined,
                    opacity: isPast ? 0.65 : 1,
                  }}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span
                        className="text-sm font-semibold"
                        style={{ color: isNext ? 'var(--text-primary)' : 'var(--text-primary)' }}
                      >
                        {z.labelPt}
                      </span>
                      <span className="font-hebrew-sans text-xs" style={{ color: 'var(--color-primary)' }}>
                        {z.labelHe}
                      </span>
                      {isNext && (
                        <span
                          className="rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide"
                          style={{ backgroundColor: 'var(--color-accent)', color: '#2E3335' }}
                        >
                          Próximo
                        </span>
                      )}
                    </div>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {z.descriptionPt}
                    </p>
                    {z.comparison && (
                      <div className="mt-1 flex flex-wrap gap-2 text-[11px] tabular-nums" style={{ color: 'var(--text-secondary)' }}>
                        <span>Baal HaTanya: <strong>{z.comparison.baalHatanya ?? '—'}</strong></span>
                        <span>·</span>
                        <span>GRA: <strong>{z.comparison.gra ?? '—'}</strong></span>
                        <span>·</span>
                        <span>MGA: <strong>{z.comparison.mga ?? '—'}</strong></span>
                      </div>
                    )}
                  </div>

                  <div className="shrink-0 sm:text-right">
                    <span
                      className="tabular-nums text-base font-bold"
                      style={{
                        color: z.isHighlight || isNext ? 'var(--color-primary)' : 'var(--text-primary)',
                      }}
                    >
                      {z.formattedTime ?? '—'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Coluna Notas Litúrgicas (Sidur Tehilat Hashem) */}
        <section className="space-y-4 lg:col-span-5">
          <div className="luach-card p-5">
            <h2 className="font-serif-editorial text-lg font-semibold" style={{ color: 'var(--color-primary)' }}>
              Notas Litúrgicas
            </h2>
            <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
              Conforme o Sidur Tehilat Hashem (Nusach Ari / Minhag Chabad)
            </p>

            <div className="mt-4 space-y-2.5 text-sm">
              {/* Tachanun */}
              <div className="luach-card-soft p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold">Tachanun</span>
                  <span
                    className="rounded-full px-2.5 py-0.5 text-xs font-semibold"
                    style={{
                      backgroundColor:
                        liturgical.tachanun.morning === 'omit'
                          ? 'var(--color-accent-soft)'
                          : 'var(--color-primary-soft)',
                      color:
                        liturgical.tachanun.morning === 'omit'
                          ? 'var(--color-warning)'
                          : 'var(--color-primary)',
                    }}
                  >
                    {liturgical.tachanun.morning === 'omit' ? 'Não se diz' : 'Diz-se'}
                  </span>
                </div>
                {liturgical.tachanun.reasonPt && (
                  <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                    Manhã: omitido ({liturgical.tachanun.reasonPt}).
                  </p>
                )}
                {liturgical.tachanun.morning === 'say' && liturgical.tachanun.mincha === 'omit' && (
                  <p className="mt-1 text-xs font-medium" style={{ color: 'var(--color-warning)' }}>
                    Minchá: não se diz Tachanun ({liturgical.tachanun.minchaReasonPt}).
                  </p>
                )}
              </div>

              {/* Hallel / Yaalê VeYavô / Al HaNissim */}
              {(liturgical.hallel !== 'none' ||
                liturgical.yaaleVeYavo ||
                liturgical.alHaNissim !== 'none') && (
                <div className="luach-card-soft space-y-1.5 p-3">
                  {liturgical.hallel !== 'none' && (
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">Hallel</span>
                      <span className="text-xs font-semibold" style={{ color: 'var(--color-primary)' }}>
                        {liturgical.hallel === 'full'
                          ? 'Hallel Completo (com bênção)'
                          : 'Meio Hallel'}
                      </span>
                    </div>
                  )}
                  {liturgical.yaaleVeYavo && (
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">Yaalê VeYavô</span>
                      <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                        Amidá e Birkat HaMazon ({liturgical.yaaleVeYavoReasonPt})
                      </span>
                    </div>
                  )}
                  {liturgical.alHaNissim !== 'none' && (
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">Al HaNissim</span>
                      <span className="text-xs font-semibold" style={{ color: 'var(--color-warning)' }}>
                        {liturgical.alHaNissim === 'chanuka' ? 'Chanucá' : 'Purim'}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* Sefirat HaOmer */}
              {liturgical.omer && (
                <div
                  className="rounded-xl p-3"
                  style={{
                    backgroundColor: 'var(--color-accent-soft)',
                    border: '1px solid var(--color-accent)',
                  }}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold">Sefirat HaOmer</span>
                    <span className="font-hebrew-sans text-xs font-semibold" style={{ color: 'var(--color-primary)' }}>
                      {liturgical.omer.labelHe}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium" style={{ color: 'var(--text-primary)' }}>
                    {liturgical.omer.weeksAndDaysPt}
                  </p>
                </div>
              )}

              {/* Amidá Sazonal: Mashiv HaRuach / Morid HaTal & Veten Tal UMatar */}
              <div className="luach-card-soft space-y-2 p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    2ª Bênção da Amidá
                  </span>
                  <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {liturgical.geshemOrTal === 'mashivHaRuach'
                      ? 'Mashiv HaRuach UMorid HaGeshem'
                      : 'Morid HaTal'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    9ª Bênção (dias úteis)
                  </span>
                  <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {liturgical.talUMatar === 'vetenTalUMatar'
                      ? 'Veten Tal UMatar LiVrachá'
                      : 'Veten Berachá'}
                  </span>
                </div>
              </div>

              {/* Birkat HaLevaná */}
              <div className="luach-card-soft p-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <MoonPhaseIcon
                      phaseAngle={luach.moon.phaseAngle}
                      size={18}
                      title={luach.moon.labelPt}
                    />
                    <span className="font-semibold">Birkat HaLevaná</span>
                  </div>
                  <span
                    className="rounded-full px-2 py-0.5 text-[11px] font-semibold"
                    style={{
                      backgroundColor: liturgical.birkatHaLevana.isActive
                        ? 'var(--color-accent-soft)'
                        : 'var(--bg-secondary)',
                      color: liturgical.birkatHaLevana.isActive
                        ? 'var(--color-warning)'
                        : 'var(--text-secondary)',
                    }}
                  >
                    {liturgical.birkatHaLevana.isActive ? 'Período ativo' : 'Fora do período'}
                  </span>
                </div>
                <p className="mt-1.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                  Fase lunar: <strong>{luach.moon.labelPt}</strong> ({luach.moon.illuminationPct}%
                  iluminada ·{' '}
                  <span className="font-hebrew-sans">{luach.moon.labelHe}</span>)
                </p>
                {liturgical.birkatHaLevana.windowStartFormattedPt &&
                  liturgical.birkatHaLevana.windowEndFormattedPt && (
                    <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                      Janela Chabad (7 dias após o Molad):{' '}
                      <strong>{liturgical.birkatHaLevana.windowStartFormattedPt}</strong> até{' '}
                      <strong>{liturgical.birkatHaLevana.windowEndFormattedPt}</strong>.
                    </p>
                  )}
                {liturgical.birkatHaLevana.notePt && (
                  <p className="mt-1 text-xs font-medium" style={{ color: 'var(--color-warning)' }}>
                    {liturgical.birkatHaLevana.notePt}
                  </p>
                )}
              </div>

              {/* Molad (Shabat Mevarechim) */}
              {liturgical.molad && (
                <div
                  className="rounded-xl p-3"
                  style={{
                    backgroundColor: 'var(--color-primary-soft)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold" style={{ color: 'var(--color-primary)' }}>
                      Molad de {liturgical.molad.upcomingMonthPt}
                    </span>
                    <span className="font-hebrew-sans text-xs" style={{ color: 'var(--color-primary)' }}>
                      מוֹלַד {liturgical.molad.upcomingMonthHe}
                    </span>
                  </div>
                  <p className="mt-1 text-xs" style={{ color: 'var(--text-primary)' }}>
                    {liturgical.molad.formattedTimePt}
                  </p>
                </div>
              )}

              {/* Notas extras */}
              {liturgical.specialNotesPt.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  {liturgical.specialNotesPt.map((note, idx) => (
                    <p
                      key={idx}
                      className="rounded-lg px-3 py-2 text-xs leading-relaxed"
                      style={{
                        backgroundColor: 'var(--bg-secondary)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {note}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Estudos Diários: Chitas, Hayom Yom e Rambam */}
      <section className="luach-card p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b pb-3.5" style={{ borderColor: 'var(--border-subtle)' }}>
          <div>
            <h2 className="font-serif-editorial flex items-center gap-2 text-lg font-semibold" style={{ color: 'var(--color-primary)' }}>
              <BookOpen className="h-5 w-5" style={{ color: 'var(--color-accent)' }} />
              Estudos Diários (Shiurim)
            </h2>
            <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
              Ciclos Chabad — Chitas (חת״ת), Hayom Yom e Rambam Diário
            </p>
          </div>
          <span className="font-hebrew-sans text-sm font-medium" style={{ color: 'var(--color-primary)' }}>
            שיעורים יומיים
          </span>
        </div>

        <div className="mt-4 space-y-5">
          <div>
            <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Chitas (Chumash · Tehillim · Tanya)
            </h3>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {chitasStudies.map((item) => (
                <StudyCard key={item.id} item={item} />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                Hayom Yom
              </h3>
              <div className="space-y-3">
                {hayomYomStudies.map((item) => (
                  <StudyCard key={item.id} item={item} />
                ))}
              </div>
            </div>

            <div className="lg:col-span-8">
              <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                Rambam Diário (Mishnê Torá e Sefer HaMitzvot)
              </h3>
              {rambamStudies.length > 0 ? (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {rambamStudies.map((item) => (
                    <StudyCard key={item.id} item={item} />
                  ))}
                </div>
              ) : (
                <div
                  className="rounded-xl p-4 text-xs leading-relaxed"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  O ciclo do <strong>Rambam Diário</strong> (3 capítulos, 1 capítulo e Sefer
                  HaMitzvot) foi instituído pelo Rebe em <strong>29 de abril de 1984</strong> (27 de
                  Nissan de 5744) e, portanto, não possui porção para datas anteriores.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
