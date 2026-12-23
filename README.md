# Luach Chabad (`luach-chabad`)

Aplicativo de calendário judaico (PWA offline-first) construído com rigor haláchico segundo o **Minhag Chabad**, **Sidur Tehilat Hashem (Nusach Ari)** e **Alter Rebbe (Baal HaTanya)**, estruturado em monorepo para evoluir para aplicativos nativos (iOS/Android) e dispositivos embarcados (ESP32).

## Estrutura do Monorepo

- `packages/calendar-core`: Motor haláchico e astronômico em TypeScript puro (sem dependências de browser/DOM), usando `kosher-zmanim`, `@hebcal/core`, `@hebcal/learning` e módulo próprio de regras Chabad (`Tachanun`, `Yomei dePagra`, `Tanya`, `Hayom Yom`, `Birkat HaLevaná`, `Veten Tal UMatar`).
- `packages/i18n`: Dicionários em Português (`pt-BR`, transliteração israelense/sefaradi) e termos/títulos em Hebraico.
- `packages/design-tokens`: Paleta editorial (claro/escuro) e tipografia compartilháveis.
- `apps/web`: PWA mobile-first em React + TypeScript + Vite + Tailwind CSS, pronto para hospedagem estática na Hostinger.

## Comandos

```bash
# Instalar dependências
npm install

# Rodar em modo desenvolvimento
npm run dev

# Executar suíte de testes haláchicos
npm test

# Verificação de tipos
npm run typecheck

# Build completo de produção (gera apps/web/dist/)
npm run build
```

## Deploy na Hostinger

O build estático é gerado em `apps/web/dist/`, já incluindo `.htaccess` para roteamento SPA e políticas de cache para o Service Worker do PWA. Veja `scripts/deploy-hostinger.sh` e `.env.example` para publicação via `rsync`/SSH ou FTPS.
