import { useEffect, useMemo, useState } from 'react';
import { getDailyLuach, getTodayIsoDate } from '@luach/calendar-core';
import {
  ArrowLeftRight,
  CalendarDays,
  MapPin,
  Moon,
  Sliders,
  Sun,
} from 'lucide-react';
import { usePreferences } from './hooks/usePreferences';
import { useNow } from './hooks/useNow';
import { LocationModal } from './components/LocationModal';
import { TodayView } from './features/today/TodayView';
import { CalendarView } from './features/calendar/CalendarView';
import { ConverterView } from './features/converter/ConverterView';
import { SettingsView } from './features/settings/SettingsView';

type TabId = 'today' | 'calendar' | 'converter' | 'settings';

const TAB_ROUTES: Record<TabId, string> = {
  today: '/',
  calendar: '/calendario',
  converter: '/conversor',
  settings: '/configuracoes',
};

function tabFromPath(pathname: string): TabId {
  if (pathname.startsWith('/calendario')) return 'calendar';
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

  // Sincronizar botão voltar/avançar do navegador
  useEffect(() => {
    const onPopState = () => setActiveTab(tabFromPath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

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

  const dailyLuach = useMemo(
    () => getDailyLuach(selectedDateIso, settings),
    [selectedDateIso, settings],
  );

  const isDarkActive =
    theme === 'dark' ||
    (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

  const navItems: Array<{ id: TabId; label: string; icon: typeof Sun }> = [
    { id: 'today', label: 'Hoje', icon: Sun },
    { id: 'calendar', label: 'Calendário', icon: CalendarDays },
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
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
          <button
            type="button"
            onClick={() => {
              setSelectedDateIso(todayIso);
              navigateTab('today');
            }}
            className="flex items-center gap-2.5 text-left"
          >
            <img src="/favicon.svg" alt="" className="h-8 w-8 rounded-lg" />
            <div>
              <span className="font-serif-editorial block text-base font-bold leading-none" style={{ color: 'var(--color-primary)' }}>
                Luach Chabad
              </span>
              <span className="font-hebrew-sans block text-[11px] leading-tight" style={{ color: 'var(--text-muted)' }}>
                לוח חב״ד
              </span>
            </div>
          </button>

          {/* Navegação Desktop */}
          <nav className="hidden items-center gap-1 sm:flex" aria-label="Navegação principal">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTab(item.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors"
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

          {/* Ações rápidas: Cidade + Tema */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLocationModalOpen(true)}
              className="inline-flex max-w-[160px] items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-opacity hover:opacity-85"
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

      {/* Barra de Navegação Inferior (Mobile) */}
      <nav
        className="fixed inset-x-0 bottom-0 z-30 border-t sm:hidden"
        style={{
          backgroundColor: 'var(--bg-surface-elevated)',
          borderColor: 'var(--border-subtle)',
          paddingBottom: 'env(safe-area-inset-bottom)',
        }}
        aria-label="Navegação inferior"
      >
        <div className="grid grid-cols-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTab(item.id)}
                className="flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-semibold"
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
