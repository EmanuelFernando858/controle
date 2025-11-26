# Sistema de Gestão de Prótese Odontológica

Projeto monorepo com foco em SaaS para clínicas e laboratórios de prótese. Inclui frontend web (React + Vite), backend API (Node + Express + JWT) e base de dados modelada em Prisma para PostgreSQL. Há também um guia de bootstrap para app mobile com Expo.

## Visão Geral
- **Frontend (Vite + React + TypeScript)**: dashboard clínico/financeiro inspirado no layout apresentado, com componentes reutilizáveis e dados de exemplo.
- **Backend (Node + Express + JWT)**: API REST com rotas protegidas, logs automáticos e estruturas de dados em memória para prototipagem rápida (Prisma schema incluso para migração futura).
- **Mobile (Expo)**: guia de inicialização para consumir a mesma API e registrar próteses rapidamente.

## Backend (API)
**Tecnologias**: Node.js, Express, JWT, bcrypt, Prisma (schema), PostgreSQL (target), CORS, Morgan.

### Rotas principais
- Autenticação: `POST /auth/register`, `POST /auth/login`, `GET /auth/me`
- Pacientes: `POST /patients`, `GET /patients`, `PUT /patients/:id`, `DELETE /patients/:id`
- Próteses: `POST /prosteses`, `GET /prosteses`, `GET /prosteses/:id`, `PUT /prosteses/:id`, `PUT /prosteses/:id/status`, `DELETE /prosteses/:id`
- Financeiro: `GET /financeiro`, `PUT /financeiro/:id`, `GET /financeiro/resumo`
- Dashboards: `GET /dashboard/status`, `GET /dashboard/atrasadas`, `GET /dashboard/faturamento`, `GET /dashboard/debitos`, `GET /dashboard/top-laboratorios`, `GET /dashboard/ticket-medio`
- Logs: `GET /logs`

> Todas as rotas (exceto `login`/`register`) exigem JWT no header `Authorization: Bearer <token>` e geram log automático em memória.

### Como rodar a API
```bash
cd backend
cp .env.example .env
npm install
npm run dev # inicia em http://localhost:4000
```

### Prisma / Banco
1. Ajuste `DATABASE_URL` no `.env` apontando para seu PostgreSQL.
2. Rode `npx prisma migrate dev` para criar tabelas a partir de `prisma/schema.prisma`.
3. Opcional: gere cliente Prisma com `npx prisma generate` e conecte-o aos handlers (hoje a API usa armazenamento em memória para prototipagem).

## Frontend (Web)
**Tecnologias**: React, Vite, TypeScript, Styled primitives (CSS-in-JS via objetos), tipografia no `styles.css`.

### Como rodar
```bash
npm install
npm run dev # http://localhost:5173
```

### Estrutura
- `src/App.tsx`: layout do dashboard clínico/financeiro.
- `src/components/`: cards, listas, badges e campos reutilizáveis.
- `src/data/mockData.ts`: dados de exemplo para navegação estática.
- `src/theme.ts` e `src/styles.css`: tokens visuais.

## Mobile (Expo)
- Inicialize um app Expo: `npx create-expo-app mobile`
- Instale dependências típicas: `expo-router` ou `@react-navigation/native`, `axios`, `expo-notifications`.
- Configure `.env` com a URL da API e use as rotas acima para login, criação de próteses rápidas (foto, laboratório, valores, data prevista) e lista/financeiro resumido.
- Habilite notificações locais para alertas de atraso usando `expo-notifications`.

## Scripts úteis
- `npm run build` (frontend): gera build de produção do Vite.
- `npm run preview` (frontend): serve o build para QA.
- `npm run dev` (backend): inicia API com logs HTTP e JWT.

## Variáveis de ambiente
- **PORT**: porta da API (padrão 4000)
- **JWT_SECRET**: chave de assinatura do token
- **DATABASE_URL**: conexão PostgreSQL (usado pelo Prisma)
