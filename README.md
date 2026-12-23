# Luach Chabad (`luach-chabad`)

Aplicativo de calendário judaico (**PWA offline-first**) construído com rigor haláchico segundo o **Minhag Chabad**, **Sidur Tehilat Hashem (Nusach Ari)** e os cálculos do **Alter Rebbe (Baal HaTanya)**, estruturado em monorepo para evoluir para aplicativos nativos (iOS/Android) e dispositivos embarcados (ESP32).

## Recursos da v1

- **Luach do Dia ("Hoje"):** data civil e hebraica (Português + Hebraico RTL), aviso contextual pós-*Shkiá*, *Parashat HaShavua*, horários de Shabat/Yom Tov e contagem regressiva para o próximo *Zman*.
- **Zmanim:** **Alter Rebbe (Baal HaTanya)** ao nível do mar (`0 m`) como padrão, com opção de alternar ou comparar lado a lado com **GRA** e **MGA**, acendimento de velas configurável (18 min padrão, 40 min em Jerusalém) e saída de Shabat/Yom Tov (8,5° + Rabbeinu Tam 72 min opcional).
- **Notas Litúrgicas (*Sidur Tehilat Hashem*):** *Tachanun* (manhã, Minchá da véspera e *Yomei dePagra*), *Hallel*, *Yaalê VeYavô*, *Al HaNissim*, *Mashiv HaRuach / Morid HaTal*, *Veten Tal UMatar*, janela de *Birkat HaLevaná* (7 dias pós-*Molad* com exceções de Tishrei e Av), *Sefirat HaOmer*, *Molad* (*Shabat Mevarechim*) e datas chassídicas Chabad.
- **Estudos Diários:** Chitas (Chumash com 7 *aliyot*, Tehillim mensal, Tanya anual), Hayom Yom e Rambam Diário (3 capítulos, 1 capítulo e *Sefer HaMitzvot*), com links diretos para Beit Chabad (PT), Chabad.org e Sefaria.
- **Calendário Mensal Híbrido** e **Conversor de Datas** (Gregoriano ↔ Hebraico com opção *"Após o pôr do sol"*).
- **100% Offline-First e Sem Login:** preferências salvas localmente no dispositivo, suporte a busca offline de cidades + GPS com fusos horários IANA e modo Claro/Escuro.

## Estrutura do Monorepo

- `packages/calendar-core`: Motor haláchico e astronômico em TypeScript puro (sem dependências de browser/DOM, saídas serializáveis em JSON).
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

## Deploy Estático (Hostinger)

O build estático é gerado em `apps/web/dist/`, já incluindo `.htaccess` para roteamento SPA e políticas de cache corretas para o Service Worker do PWA. Veja `scripts/deploy-hostinger.sh` e `.env.example` para publicação via `rsync`/SSH (recomendado usar chave SSH configurada no hPanel).

---

## Licença, Uso Livre e Atribuição

Copyright © 2026 **maayan.rio**

Este projeto é software livre distribuído sob a licença **[GNU General Public License v3.0 (GPL-3.0)](./LICENSE)**.

**Você pode usar, estudar, adaptar e redistribuir este código livremente**, inclusive em projetos comunitários ou comerciais, **desde que**:
1. **Cite a fonte e mantenha os créditos de autoria:** `maayan.rio` — [github.com/mnisenbaum/calendario-judaico](https://github.com/mnisenbaum/calendario-judaico).
2. Mantenha o aviso de licença e disponibilize eventuais modificações sob a mesma licença **GPL v3.0**.

### Créditos a Bibliotecas Open Source

Este projeto apoia-se em bibliotecas judaicas e astronômicas consolidadas:
- [`@hebcal/core`](https://github.com/hebcal/hebcal-es6) (`GPL-2.0-or-later`), [`@hebcal/learning`](https://github.com/hebcal/hebcal-learning) e [`@hebcal/leyning`](https://github.com/hebcal/hebcal-leyning) (`BSD-2-Clause`)
- [`kosher-zmanim`](https://github.com/BehindTheMath/KosherZmanim) / KosherJava (`LGPL-2.1`)
- [`luxon`](https://moment.github.io/luxon/) (`MIT`)
