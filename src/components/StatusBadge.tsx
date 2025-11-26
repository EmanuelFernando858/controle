import { colors } from '../theme';
import { ProsthesisStatus } from '../types';

const copy: Record<ProsthesisStatus, string> = {
  pendente: 'Pendente',
  laboratorio: 'Laboratório',
  concluida: 'Concluída',
};

const background: Record<ProsthesisStatus, string> = {
  pendente: '#fff7ed',
  laboratorio: '#eef2ff',
  concluida: '#ecfdf3',
};

const foreground: Record<ProsthesisStatus, string> = {
  pendente: '#c2410c',
  laboratorio: colors.primary,
  concluida: colors.success,
};

interface StatusBadgeProps {
  status: ProsthesisStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      aria-label={`Status: ${copy[status]}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '6px 10px',
        borderRadius: 999,
        background: background[status],
        color: foreground[status],
        fontWeight: 700,
        fontSize: 12,
      }}
    >
      <span
        style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: foreground[status],
        }}
      />
      {copy[status]}
    </span>
  );
}
