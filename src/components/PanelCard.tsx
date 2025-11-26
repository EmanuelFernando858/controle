import { colors, radii, shadows } from '../theme';

interface PanelCardProps {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}

export function PanelCard({ title, action, children }: PanelCardProps) {
  return (
    <section
      aria-label={title}
      style={{
        background: colors.surface,
        padding: 24,
        borderRadius: radii.lg,
        boxShadow: shadows.card,
        border: `1px solid ${colors.border}`,
      }}
    >
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          marginBottom: 20,
        }}
      >
        <div>
          <p style={{ margin: 0, color: colors.textSecondary, fontSize: 13 }}>Dashboard</p>
          <h2 style={{ margin: '4px 0 0', color: colors.textPrimary }}>{title}</h2>
        </div>
        {action}
      </header>
      {children}
    </section>
  );
}
