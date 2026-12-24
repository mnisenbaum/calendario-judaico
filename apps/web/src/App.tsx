import { useEffect, useMemo, useState } from 'react';
import {
  buildGpsLocation,
  getDailyLuach,
  getTodayIsoDate,
} from '@luach/calendar-core';
import {
  ArrowLeftRight,
  CalendarDays,
  LocateFixed,
  MapPin,
  Moon,
  Sliders,
  Star,
  Sun,
} from 'lucide-react';
import { usePreferences } from './hooks/usePreferences';
import { useNow } from './hooks/useNow';
import { LocationModal } from './components/LocationModal';
import { TodayView } from './features/today/TodayView';
import { CalendarView } from './features/calendar/CalendarView';
import { HolidaysView } from './features/holidays/HolidaysView';
import { ConverterView } from './features/converter/ConverterView';
import { SettingsView } from './features/settings/SettingsView';

type TabId = 'today' | 'calendar' | 'holidays' | 'converter' | 'settings';

const TAB_ROUTES: Record<TabId, string> = {
  today: '/',
  calendar: '/calendario',
  holidays: '/feriados',
  converter: '/conversor',
  settings: '/configuracoes',
};

function tabFromPath(pathname: string): TabId {
  if (pathname.startsWith('/calendario')) return 'calendar';
  if (pathname.startsWith('/feriados')) return 'holidays';
  if (pathname.startsWith('/conversor')) return 'converter';
  if (pathname.startsWith('/configuracoes')) return 'settings';
  return 'today';
}

export function App() {
  const { settings, updateSettings, theme, setTheme } = usePreferences();
  const nowMs = useNow(30_000);

  const todayIso = useMemo(
    () => getTodayIsoDate(settings.location.timezone, new Date(nowMs)),
    [settings.location.timezone, nowMs],
  );

  const [activeTab, setActiveTab] = useState<TabId>(() => tabFromPath(window.location.pathname));
  const [selectedDateIso, setSelectedDateIso] = useState<string>(todayIso);
  const [locationModalOpen, setLocationModalOpen] = useState(false);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsToast, setGpsToast] = useState<{ text: string; isError?: boolean } | null>(null);

  // Sincronizar botão voltar/avançar do navegador
  useEffect(() => {
    const onPopState = () => setActiveTab(tabFromPath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Auto-ocultar toast de GPS após 4 segundos
  useEffect(() => {
    if (!gpsToast) return;
    const id = window.setTimeout(() => setGpsToast(null), 4000);
    return () => window.clearTimeout(id);
  }, [gpsToast]);

  const navigateTab = (tab: TabId) => {
    setActiveTab(tab);
    const targetPath = TAB_ROUTES[tab];
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDateInToday = (isoDate: string) => {
    setSelectedDateIso(isoDate);
    navigateTab('today');
  };

  const handleQuickDetectGps = () => {
    if (!('geolocation' in navigator)) {
      setGpsToast({
        text: 'GPS indisponível neste navegador. Selecione sua cidade manualmente.',
        isError: true,
      });
      return;
    }

    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || settings.location.timezone;
        const loc = buildGpsLocation(pos.coords.latitude, pos.coords.longitude, tz);
        updateSettings({ location: loc });
        setGpsLoading(false);
        setGpsToast({ text: `Localização atualizada: ${loc.name}` });
      },
      () => {
        setGpsLoading(false);
        setGpsToast({
          text: 'Permissão de localização negada. Toque na cidade para escolher manualmente.',
          isError: true,
        });
      },
      { enableHighAccuracy: false, timeout: 8000 },
    );
  };

  const dailyLuach = useMemo(
    () => getDailyLuach(selectedDateIso, settings),
    [selectedDateIso, settings],
  );

  const todayLuach = useMemo(
    () => (selectedDateIso === todayIso ? dailyLuach : getDailyLuach(todayIso, settings)),
    [selectedDateIso, todayIso, dailyLuach, settings],
  );

  const isDarkActive =
    theme === 'dark' ||
    (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

  const navItems: Array<{ id: TabId; label: string; icon: typeof Sun }> = [
    { id: 'today', label: 'Hoje', icon: Sun },
    { id: 'calendar', label: 'Calendário', icon: CalendarDays },
    { id: 'holidays', label: 'Feriados', icon: Star },
    { id: 'converter', label: 'Conversor', icon: ArrowLeftRight },
    { id: 'settings', label: 'Ajustes', icon: Sliders },
  ];

  return (
    <div className="flex min-h-dvh flex-col pb-20 sm:pb-8">
      {/* Cabeçalho Principal */}
      <header
        className="sticky top-0 z-30 border-b backdrop-blur-md"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--bg-primary) 92%, transparent)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3 py-3 sm:gap-3 sm:px-4">
          <button
            type="button"
            onClick={() => {
              setSelectedDateIso(todayIso);
              navigateTab('today');
            }}
            className="flex shrink-0 items-center gap-2 text-left sm:gap-2.5"
          >
            <img src="/favicon.svg" alt="" className="h-8 w-8 rounded-lg" />
            <div>
              <span className="font-serif-editorial block text-sm font-bold leading-none sm:text-base" style={{ color: 'var(--color-primary)' }}>
                Luach Chabad
              </span>
              <span className="font-hebrew-sans block text-[11px] leading-tight" style={{ color: 'var(--text-muted)' }}>
                לוח חב״ד
              </span>
            </div>
          </button>

          {/* Navegação Desktop */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Navegação principal">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTab(item.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--color-primary-soft)' : 'transparent',
                    color: active ? 'var(--color-primary)' : 'var(--text-secondary)',
                  }}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Ações rápidas: Cidade + GPS direto + Tema */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setLocationModalOpen(true)}
              className="inline-flex max-w-[132px] items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-opacity hover:opacity-85 sm:max-w-[165px]"
              style={{
                backgroundColor: 'var(--bg-surface-elevated)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
              title="Trocar cidade"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--color-accent)' }} />
              <span className="truncate">{settings.location.name}</span>
            </button>

            <button
              type="button"
              onClick={handleQuickDetectGps}
              disabled={gpsLoading}
              className="rounded-xl p-2 transition-opacity hover:opacity-80 disabled:opacity-50"
              style={{
                backgroundColor: settings.location.isGps
                  ? 'var(--color-primary-soft)'
                  : 'var(--bg-surface-elevated)',
                border: `1px solid ${settings.location.isGps ? 'var(--color-primary)' : 'var(--border-subtle)'}`,
                color: 'var(--color-primary)',
              }}
              aria-label="Detectar minha localização atual (GPS)"
              title="Detectar minha localização atual (GPS)"
            >
              <LocateFixed className={`h-4 w-4 ${gpsLoading ? 'animate-spin' : ''}`} />
            </button>

            <button
              type="button"
              onClick={() => setTheme(isDarkActive ? 'light' : 'dark')}
              className="rounded-xl p-2 transition-opacity hover:opacity-80"
              style={{
                backgroundColor: 'var(--bg-surface-elevated)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--color-primary)',
              }}
              aria-label={isDarkActive ? 'Ativar tema claro' : 'Ativar tema escuro'}
              title={isDarkActive ? 'Ativar tema claro' : 'Ativar tema escuro'}
            >
              {isDarkActive ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Feedback discreto da detecção rápida de GPS */}
      {gpsToast && (
        <div className="mx-auto w-full max-w-5xl px-4 pt-3">
          <div
            className="flex items-center justify-between gap-2 rounded-xl px-3.5 py-2 text-xs font-medium"
            style={{
              backgroundColor: gpsToast.isError ? 'var(--color-accent-soft)' : 'var(--color-primary-soft)',
              border: `1px solid ${gpsToast.isError ? 'var(--color-accent)' : 'var(--border-subtle)'}`,
              color: gpsToast.isError ? 'var(--color-warning)' : 'var(--color-primary)',
            }}
          >
            <span>{gpsToast.text}</span>
            <button
              type="button"
              onClick={() => setGpsToast(null)}
              className="text-[11px] font-semibold underline"
            >
              Fechar
            </button>
          </div>
        </div>
      )}

      {/* Conteúdo */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-5">
        {activeTab === 'today' && (
          <TodayView
            luach={dailyLuach}
            todayIso={todayIso}
            nowMs={nowMs}
            onChangeDate={setSelectedDateIso}
            onGoToday={() => setSelectedDateIso(todayIso)}
            onOpenLocation={() => setLocationModalOpen(true)}
          />
        )}

        {activeTab === 'calendar' && (
          <CalendarView
            settings={settings}
            todayIso={todayIso}
            selectedIso={selectedDateIso}
            onSelectDate={handleOpenDateInToday}
          />
        )}

        {activeTab === 'holidays' && (
          <HolidaysView
            settings={settings}
            todayIso={todayIso}
            currentHebrewYear={todayLuach.hebrew.year}
            onOpenDateInLuach={handleOpenDateInToday}
          />
        )}

        {activeTab === 'converter' && (
          <ConverterView
            settings={settings}
            todayIso={todayIso}
            onOpenDateInLuach={handleOpenDateInToday}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsView
            settings={settings}
            theme={theme}
            onUpdateSettings={(partial) => updateSettings(partial)}
            onChangeTheme={setTheme}
            onOpenLocation={() => setLocationModalOpen(true)}
          />
        )}
      </main>

      {/* Barra de Navegação Inferior (Mobile / Tablet) */}
      <nav
        className="fixed inset-x-0 bottom-0 z-30 border-t md:hidden"
        style={{
          backgroundColor: 'var(--bg-surface-elevated)',
          borderColor: 'var(--border-subtle)',
          paddingBottom: 'env(safe-area-inset-bottom)',
        }}
        aria-label="Navegação inferior"
      >
        <div className="grid grid-cols-5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTab(item.id)}
                className="flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-semibold"
                style={{
                  color: active ? 'var(--color-primary)' : 'var(--text-muted)',
                }}
              >
                <Icon
                  className="h-5 w-5"
                  style={{ color: active ? 'var(--color-accent)' : 'currentColor' }}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Modal de Seleção de Cidade / GPS */}
      <LocationModal
        open={locationModalOpen}
        currentLocation={settings.location}
        onSelect={(loc) => {
          updateSettings({ location: loc });
        }}
        onClose={() => setLocationModalOpen(false)}
      />
    </div>
  );
}
