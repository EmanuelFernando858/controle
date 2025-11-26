import { useMemo } from 'react';
import { colors, radii, shadows } from './theme';
import { MetricCard } from './components/MetricCard';
import { ProsthesisList } from './components/ProsthesisList';
import { ProcessCard } from './components/ProcessCard';
import { FormField } from './components/FormField';
import { PanelCard } from './components/PanelCard';
import { prostheses, processUpdates } from './data/mockData';
import { Prosthesis } from './types';

function App() {
  const metrics = useMemo(() => {
    const total = prostheses.length;
    const pending = prostheses.filter((item) => item.status === 'pendente').length;
    const done = prostheses.filter((item) => item.status === 'concluida').length;
    return { total, pending, done };
  }, []);

  const recentProstheses = useMemo(() => prostheses.slice(0, 3), []);

  return (
    <main
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        padding: '32px clamp(16px, 4vw, 48px) 48px',
        maxWidth: 1200,
        margin: '0 auto',
      }}
    >
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 20,
          alignItems: 'stretch',
        }}
      >
        <div
          style={{
            background: colors.primary,
            color: '#fff',
            padding: '26px 28px',
            borderRadius: radii.xl,
            boxShadow: shadows.soft,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          <div>
            <p style={{ margin: 0, opacity: 0.9 }}>Painel Clínico</p>
            <h1 style={{ margin: '6px 0 0', fontSize: 28 }}>Controle de Prótese</h1>
            <p style={{ margin: '8px 0 0', maxWidth: 360, opacity: 0.95 }}>
              Acompanhe pagamentos, etapas laboratoriais e entregas das próteses com uma interface clara e acionável.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <button
              style={{
                padding: '12px 18px',
                borderRadius: radii.md,
                border: 'none',
                background: '#fff',
                color: colors.primary,
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: shadows.card,
              }}
            >
              Entrar
            </button>
            <span style={{ fontSize: 14, opacity: 0.9 }}>ou visualize como convidado</span>
          </div>
        </div>

        <div
          style={{
            background: colors.surface,
            padding: '18px 20px',
            borderRadius: radii.xl,
            border: `1px solid ${colors.border}`,
            boxShadow: shadows.card,
            display: 'grid',
            gap: 12,
            gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
          }}
        >
          <MetricCard label="Próteses Pendentes" value={metrics.pending} tone="primary" />
          <MetricCard label="Próteses Concluídas" value={metrics.done} tone="muted" />
          <MetricCard label="Total de Casos" value={metrics.total} tone="muted" />
        </div>
      </section>

      <section
        aria-label="Visão geral"
        style={{
          display: 'grid',
          gridTemplateColumns: '2.2fr 1.2fr',
          gap: 20,
        }}
      >
        <PanelCard
          title="Próteses Recentes"
          action={
            <button
              style={{
                padding: '10px 14px',
                borderRadius: radii.md,
                border: 'none',
                background: colors.primary,
                color: '#fff',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Nova Prótese
            </button>
          }
        >
          <ProsthesisList items={recentProstheses} />
        </PanelCard>

        <PanelCard title="Processos em Andamento">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {processUpdates.map((update) => (
              <ProcessCard key={update.id} update={update} />
            ))}
          </div>
        </PanelCard>
      </section>

      <section
        aria-label="Cadastro de prótese"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 20,
        }}
      >
        <PanelCard title="Nova Prótese">
          <form style={{ display: 'grid', gap: 16 }}>
            <FormField label="Nome do Paciente" placeholder="Maria Souza" />
            <FormField label="Tipo de Prótese" placeholder="Ponte fixa, protocolo, PPR..." />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12 }}>
              <FormField label="Valor Pago" type="number" placeholder="R$ 0,00" />
              <FormField label="Valor Total" type="number" placeholder="R$ 0,00" />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12 }}>
              <FormField label="Etapa Atual" placeholder="Enceramento, prova estética..." />
              <FormField label="Prazo de entrega" placeholder="2024-12-10" />
            </div>
            <button
              type="button"
              style={{
                padding: '12px 16px',
                borderRadius: radii.md,
                border: 'none',
                background: colors.primary,
                color: '#fff',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Salvar
            </button>
          </form>
        </PanelCard>

        <PanelCard title="Fila de Próteses">
          <ProsthesisList items={prostheses as Prosthesis[]} />
        </PanelCard>
      </section>
    </main>
  );
}

export default App;
