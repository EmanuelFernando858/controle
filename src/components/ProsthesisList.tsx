import { colors, radii } from '../theme';
import { Prosthesis } from '../types';
import { StatusBadge } from './StatusBadge';

interface ProsthesisListProps {
  items: Prosthesis[];
  title?: string;
}

export function ProsthesisList({ items, title }: ProsthesisListProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {title && (
        <h3 style={{ margin: '0 0 6px', color: colors.textPrimary, fontSize: 16, fontWeight: 700 }}>
          {title}
        </h3>
      )}
      {items.map((prosthesis) => (
        <article
          key={prosthesis.id}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            padding: '12px 16px',
            borderRadius: radii.md,
            background: colors.surfaceAlt,
            border: `1px solid ${colors.border}`,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <strong style={{ color: colors.textPrimary }}>{prosthesis.patient}</strong>
            <span style={{ color: colors.textSecondary, fontSize: 13 }}>{prosthesis.type}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <StatusBadge status={prosthesis.status} />
            <span style={{ color: colors.textSecondary, fontSize: 13, fontWeight: 600 }}>{prosthesis.id}</span>
          </div>
        </article>
      ))}
    </div>
  );
}
