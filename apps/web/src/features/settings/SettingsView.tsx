import type { IsraelMode, LuachSettings, ZmanimOpinion } from '@luach/calendar-core';
import type { ThemeMode } from '@luach/design-tokens';
import { Flame, Globe, MapPin, Moon, Sliders, Sun } from 'lucide-react';

interface SettingsViewProps {
  settings: LuachSettings;
  theme: ThemeMode;
  onUpdateSettings: (partial: Partial<LuachSettings>) => void;
  onChangeTheme: (theme: ThemeMode) => void;
  onOpenLocation: () => void;
}

export function SettingsView({
  settings,
  theme,
  onUpdateSettings,
  onChangeTheme,
  onOpenLocation,
}: SettingsViewProps) {
  const effectiveCandleMins =
    settings.customCandleLightingMins ?? settings.location.defaultCandleLightingMins;

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <section className="luach-card p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <Sliders className="h-5 w-5" style={{ color: 'var(--color-accent)' }} />
          <h1 className="font-serif-editorial text-2xl font-semibold" style={{ color: 'var(--color-primary)' }}>
            Configurações
          </h1>
        </div>
        <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
          Preferências salvas localmente no seu dispositivo (100% offline, sem necessidade de conta).
        </p>
      </section>

      {/* Localização e Diáspora vs Israel */}
      <section className="luach-card space-y-4 p-5">
        <h2 className="font-serif-editorial flex items-center gap-2 text-base font-semibold" style={{ color: 'var(--color-primary)' }}>
          <MapPin className="h-4 w-4" style={{ color: 'var(--color-accent)' }} />
          Localização e Calendário Regional
        </h2>

        <div className="luach-card-soft flex flex-wrap items-center justify-between gap-3 p-3.5">
          <div>
            <p className="text-sm font-semibold">{settings.location.name}</p>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              Fuso IANA: {settings.location.timezone} ·{' '}
              {settings.location.inIsrael ? 'Em Israel' : 'Na Diáspora'}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenLocation}
            className="rounded-xl px-3.5 py-2 text-xs font-semibold transition-opacity hover:opacity-90"
            style={{ backgroundColor: 'var(--color-primary)', color: '#FAF8F4' }}
          >
            Trocar cidade / GPS
          </button>
        </div>

        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
            <Globe className="h-3.5 w-3.5" />
            Modo Eretz Yisrael vs. Diáspora
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { value: 'auto', label: 'Automático' },
                { value: 'diaspora', label: 'Diáspora (2 dias)' },
                { value: 'israel', label: 'Israel (1 dia)' },
              ] as Array<{ value: IsraelMode; label: string }>
            ).map((opt) => {
              const active = settings.israelMode === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onUpdateSettings({ israelMode: opt.value })}
                  className="rounded-xl px-3 py-2 text-xs font-semibold transition-all"
                  style={{
                    backgroundColor: active ? 'var(--color-primary-soft)' : 'var(--bg-primary)',
                    border: `1px solid ${active ? 'var(--color-primary)' : 'var(--border-subtle)'}`,
                    color: active ? 'var(--color-primary)' : 'var(--text-secondary)',
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Zmanim e Velas */}
      <section className="luach-card space-y-4 p-5">
        <h2 className="font-serif-editorial flex items-center gap-2 text-base font-semibold" style={{ color: 'var(--color-primary)' }}>
          <Sun className="h-4 w-4" style={{ color: 'var(--color-accent)' }} />
          Zmanim, Velas e Havdalá
        </h2>

        <div>
          <p className="mb-2 text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
            Opinião Haláchica (Shita) — Elevação padrão: nível do mar (0 m)
          </p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {(
              [
                {
                  value: 'baalHatanya',
                  label: 'Alter Rebbe',
                  sub: 'Baal HaTanya (Padrão)',
                },
                { value: 'gra', label: 'GRA', sub: 'Gaon de Vilna' },
                { value: 'mga', label: 'MGA', sub: 'Magen Avraham (72m)' },
              ] as Array<{ value: ZmanimOpinion; label: string; sub: string }>
            ).map((opt) => {
              const active = settings.zmanimOpinion === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onUpdateSettings({ zmanimOpinion: opt.value })}
                  className="rounded-xl p-3 text-left transition-all"
                  style={{
                    backgroundColor: active ? 'var(--color-primary-soft)' : 'var(--bg-primary)',
                    border: `1px solid ${active ? 'var(--color-primary)' : 'var(--border-subtle)'}`,
                  }}
                >
                  <div
                    className="text-xs font-bold"
                    style={{ color: active ? 'var(--color-primary)' : 'var(--text-primary)' }}
                  >
                    {opt.label}
                  </div>
                  <div className="mt-0.5 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {opt.sub}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <label className="luach-card-soft flex cursor-pointer items-center justify-between gap-3 p-3.5">
          <div>
            <p className="text-sm font-medium">Comparar Baal HaTanya, GRA e MGA</p>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              Exibe os horários das 3 opiniões lado a lado em Alot, Shemá, Tefilá, Minchá e Tzeit.
            </p>
          </div>
          <input
            type="checkbox"
            checked={settings.showOpinionComparison}
            onChange={(e) => onUpdateSettings({ showOpinionComparison: e.target.checked })}
            className="h-4 w-4 accent-[#4F6D7A]"
          />
        </label>

        <div className="luach-card-soft space-y-3 p-3.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Flame className="h-4 w-4" style={{ color: 'var(--color-accent)' }} />
              <span className="text-sm font-medium">Acendimento de Velas (minutos antes da Shkiá)</span>
            </div>
            <span className="tabular-nums text-sm font-bold" style={{ color: 'var(--color-primary)' }}>
              {effectiveCandleMins} min
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onUpdateSettings({ customCandleLightingMins: null })}
              className="rounded-lg px-2.5 py-1.5 text-xs font-medium"
              style={{
                backgroundColor:
                  settings.customCandleLightingMins === null
                    ? 'var(--color-primary)'
                    : 'var(--bg-primary)',
                color: settings.customCandleLightingMins === null ? '#FAF8F4' : 'var(--text-secondary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              Padrão da cidade ({settings.location.defaultCandleLightingMins}m)
            </button>
            {[18, 20, 30, 40].map((mins) => {
              const active = settings.customCandleLightingMins === mins;
              return (
                <button
                  key={mins}
                  type="button"
                  onClick={() => onUpdateSettings({ customCandleLightingMins: mins })}
                  className="tabular-nums rounded-lg px-2.5 py-1.5 text-xs font-medium"
                  style={{
                    backgroundColor: active ? 'var(--color-primary)' : 'var(--bg-primary)',
                    color: active ? '#FAF8F4' : 'var(--text-secondary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  {mins} min
                </button>
              );
            })}
          </div>
        </div>

        <label className="luach-card-soft flex cursor-pointer items-center justify-between gap-3 p-3.5">
          <div>
            <p className="text-sm font-medium">Exibir Rabbeinu Tam (72 min)</p>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              Adiciona o horário de Rabbeinu Tam como referência além da saída padrão de 8,5°.
            </p>
          </div>
          <input
            type="checkbox"
            checked={settings.showRabbeinuTam}
            onChange={(e) => onUpdateSettings({ showRabbeinuTam: e.target.checked })}
            className="h-4 w-4 accent-[#4F6D7A]"
          />
        </label>
      </section>

      {/* Aparência */}
      <section className="luach-card space-y-3 p-5">
        <h2 className="font-serif-editorial flex items-center gap-2 text-base font-semibold" style={{ color: 'var(--color-primary)' }}>
          <Moon className="h-4 w-4" style={{ color: 'var(--color-accent)' }} />
          Aparência
        </h2>
        <div className="grid grid-cols-3 gap-2">
          {(
            [
              { value: 'light', label: 'Claro (Editorial)' },
              { value: 'dark', label: 'Escuro' },
              { value: 'system', label: 'Sistema' },
            ] as Array<{ value: ThemeMode; label: string }>
          ).map((opt) => {
            const active = theme === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChangeTheme(opt.value)}
                className="rounded-xl px-3 py-2 text-xs font-semibold transition-all"
                style={{
                  backgroundColor: active ? 'var(--color-primary-soft)' : 'var(--bg-primary)',
                  border: `1px solid ${active ? 'var(--color-primary)' : 'var(--border-subtle)'}`,
                  color: active ? 'var(--color-primary)' : 'var(--text-secondary)',
                }}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Nota sobre v1 / v2 */}
      <section className="luach-card-soft p-4 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
        <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>
          Sobre o Luach Chabad (v1 PWA)
        </p>
        <p className="mt-1">
          Motor haláchico baseado em <code>kosher-zmanim</code>, <code>@hebcal/core</code> e regras
          do <em>Sidur Tehilat Hashem</em> / <em>Luach Colel Chabad</em>. Planejado para v2:
          notificações (Velas, Omer, Shemá, Chitas), Yahrzeits pessoais, exportação <code>.ics</code>,
          UI completa em Hebraico RTL, outros costumes e aplicativos nativos iOS/Android.
        </p>
      </section>
    </div>
  );
}
