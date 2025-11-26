import { colors, radii } from '../theme';
import { ProcessUpdate } from '../types';
import { StatusBadge } from './StatusBadge';

interface ProcessCardProps {
  update: ProcessUpdate;
}

export function ProcessCard({ update }: ProcessCardProps) {
  return (
    <article
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        padding: '16px 18px',
        borderRadius: radii.md,
        border: `1px solid ${colors.border}`,
        background: colors.surfaceAlt,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <strong style={{ color: colors.textPrimary }}>{update.description}</strong>
        <StatusBadge status={update.status} />
      </div>
      <span style={{ color: colors.textSecondary, fontSize: 13 }}>Atualizado em {update.date}</span>
    </article>
  );
}
