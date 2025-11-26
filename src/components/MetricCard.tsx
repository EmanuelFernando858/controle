import { colors, radii, shadows } from '../theme';

interface MetricCardProps {
  label: string;
  value: number;
  tone?: 'primary' | 'muted';
}

export function MetricCard({ label, value, tone = 'primary' }: MetricCardProps) {
  const background = tone === 'primary' ? colors.primary : colors.surface;
  const foreground = tone === 'primary' ? '#ffffff' : colors.textPrimary;

  return (
    <div
      style={{
        flex: 1,
        padding: '18px 20px',
        borderRadius: radii.md,
        background,
        color: foreground,
        boxShadow: tone === 'primary' ? shadows.soft : 'none',
        border: tone === 'muted' ? `1px solid ${colors.border}` : 'none',
      }}
    >
      <p style={{ margin: 0, fontSize: 13, opacity: tone === 'primary' ? 0.9 : 0.7 }}>{label}</p>
      <strong style={{ fontSize: 26 }}>{value}</strong>
    </div>
  );
}
