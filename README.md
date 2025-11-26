# Controle de Próteses

Aplicativo web responsivo em React para acompanhar próteses odontológicas, unindo visão clínica, financeira e operacional em um painel único.

## Principais recursos
- **Dashboard semântico** com métricas instantâneas de próteses pendentes, concluídas e total de casos.
- **Fila e processos**: lista de próteses recentes e cards de andamento do laboratório.
- **Cadastro rápido**: formulário acessível para registrar novo caso com valores, etapa e prazo.
- **UI coerente** com cores e componentes reutilizáveis (cards, badges, campos) definidos em `src/components` e `src/theme.ts`.

## Estrutura
- `src/App.tsx`: composição das telas principais.
- `src/components/`: componentes semânticos e reutilizáveis (cards, listas, badges, inputs).
- `src/data/mockData.ts`: dados de exemplo para navegação estática.
- `src/styles.css`: estilos globais e tipografia.

## Execução
1. Instale as dependências (`npm install`).
2. Inicie o servidor de desenvolvimento: `npm run dev` (porta padrão 5173).
3. Gere build de produção: `npm run build` e `npm run preview` para testar.

> O projeto usa Vite + React com TypeScript. Ajuste ou integre a um backend de sua preferência para persistência real.
